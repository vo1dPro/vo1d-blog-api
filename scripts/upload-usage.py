"""On the Windows PC, publish only the current Codex lifetime counter."""
import json
import os
import subprocess
import sys
import threading
import time
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener


def lifetime_tokens():
    folder = Path(os.environ['LOCALAPPDATA']) / 'OpenAI/Codex/bin'
    exe = max(folder.glob('*/codex.exe'), key=lambda f: f.stat().st_mtime)
    proc = subprocess.Popen([exe, 'app-server', '--listen', 'stdio://'],
                            stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                            stderr=subprocess.DEVNULL,
                            env={k:v for k,v in os.environ.items() if not k.startswith('ACTIVITY_')}, creationflags=subprocess.CREATE_NO_WINDOW)
    timer = threading.Timer(22, proc.kill)
    timer.start()

    def send(**message):
        proc.stdin.write(json.dumps(message).encode() + b'\n')
        proc.stdin.flush()
        if 'id' in message:
            for line in proc.stdout:
                response = json.loads(line)
                if response.get('id') == message['id']:
                    return response['result']
            raise RuntimeError('Usage unavailable')

    try:
        send(id=1, method='initialize', params={'clientInfo': {'name': 'activity_preview', 'version': '1.0.0'}})
        send(method='initialized')
        total = send(id=2, method='account/usage/read')['summary']['lifetimeTokens']
        if type(total) is int and total >= 0:
            return total
    finally:
        timer.cancel()
        proc.stdin.close()
        try:
            proc.wait(2)
        except subprocess.TimeoutExpired:
            proc.kill()
            proc.wait()



class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def upload():
    endpoint = os.environ['ACTIVITY_UPLOAD_URL']
    parsed = urlsplit(endpoint)
    if not (parsed.scheme == 'https' or
            (parsed.scheme == 'http' and parsed.hostname == '127.0.0.1')):
        raise ValueError('Unsafe upload endpoint')
    total = lifetime_tokens()
    if total is None:
        raise ValueError('No lifetime counter')
    request = Request(endpoint, data=json.dumps({'total': total}).encode(), headers={
        'User-Agent': 'xvo1d-usage/1.0',
        'Authorization': 'Bearer ' + os.environ['ACTIVITY_UPLOAD_SECRET'],
        'Origin': os.environ['ACTIVITY_ORIGIN'],
        'Content-Type': 'application/json',
    })
    with build_opener(NoRedirect).open(request, timeout=15) as response:
        if response.status != 204:
            raise ValueError('Unexpected response')


if __name__ == '__main__':
    while True:
        try:
            upload()
            print('Usage synchronized', flush=True)
        except Exception as error:
            print('Usage unavailable:', type(error).__name__, getattr(error, 'code', ''), flush=True)
            if '--watch' not in sys.argv:
                sys.exit(1)
        if '--watch' not in sys.argv:
            break
        time.sleep(300)

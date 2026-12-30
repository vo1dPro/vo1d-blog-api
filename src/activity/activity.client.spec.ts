import { afterEach, describe, expect, it, vi } from 'vitest';
import { ActivityClient, mergeActivity, type Snapshot } from './activity.client.js';

const one = '1'.repeat(40),
  two = '2'.repeat(40);
const item = { sha: one, at: '2026-12-28T00:00:00+08:00', title: 'fix: example' };
const account = { user: 'owner', token: 'test-only' };
const repo = {
  id: 1,
  full_name: 'owner/name',
  owner: { login: 'owner' },
  pushed_at: '2026-12-28',
  private: false,
};
function snapshot(publicPath: string | null): Snapshot {
  return {
    user: 'owner',
    authenticated: true,
    partial: false,
    repos: [{ id: 1, publicPath, pushed: null, checked: 0, items: [item] }],
  };
}
function row(sha: string, login: string) {
  return {
    sha,
    author: { login },
    commit: { author: { date: '2026-12-27T16:00:00Z' }, message: 'fix: example\n\nprivate body' },
  };
}

describe('activity', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });
  it('combines public mirrors and keeps restricted fields out of both merge orders', () => {
    const publicRepo = snapshot('owner/name'),
      hidden = snapshot(null);
    const merged = mergeActivity({ github: publicRepo, gitee: publicRepo });
    expect(merged).toHaveLength(1);
    expect(merged[0]).toMatchObject({
      links: {
        github: 'https://github.com/owner/name/commit/' + one,
        gitee: 'https://gitee.com/owner/name/commit/' + one,
      },
    });
    for (const pair of [
      { github: hidden, gitee: publicRepo },
      { github: publicRepo, gitee: hidden },
    ]) {
      expect(mergeActivity(pair)).toEqual([{ date: '2026-12-28', title: item.title }]);
    }
  });
  it('rejects a token for another account before fetching repositories', async () => {
    const request = vi.fn(() => Response.json({ login: 'other' }));
    vi.stubGlobal('fetch', request);
    await expect(new ActivityClient('github', account).sync()).rejects.toThrow('401');
    expect(request).toHaveBeenCalledTimes(1);
  });
  it('reads all pages and branches, checks the author and suppresses collaborator links', async () => {
    const requests: string[] = [];
    vi.stubGlobal('fetch', (url: string, opts: RequestInit) => {
      expect(opts.redirect).toBe('error');
      const u = new URL(url);
      requests.push(u.pathname);
      if (u.pathname.endsWith('/user')) return Response.json({ login: 'Owner' });
      if (u.pathname.endsWith('/user/repos'))
        return Response.json([{ ...repo, owner: { login: 'partner' }, full_name: 'partner/name' }]);
      if (u.pathname.endsWith('/branches'))
        return Response.json([{ commit: { sha: one } }, { commit: { sha: two } }]);
      if (u.searchParams.get('sha') === two)
        return Response.json([row(two, 'OWNER'), row(one, 'owner')]);
      if (u.searchParams.get('page') === '1')
        return Response.json([row('3'.repeat(40), 'teammate')], { headers: { total_page: '2' } });
      return Response.json([row(one, 'owner')]);
    });
    const client = new ActivityClient('gitee', account);
    const data = await client.sync();
    expect(data.repos[0]?.items).toEqual([item, { ...item, sha: two }]);
    expect(mergeActivity({ gitee: data })).toEqual(
      Array(2).fill({ date: '2026-12-28', title: item.title }),
    );
    requests.length = 0;
    await client.sync(data);
    expect(requests).toEqual(['/api/v5/user', '/api/v5/user/repos']);
  });
  it('removes links when a repository becomes private even without a new push', async () => {
    const old = snapshot('owner/name');
    old.repos[0]!.checked = Date.now();
    old.repos[0]!.pushed = repo.pushed_at;
    vi.stubGlobal('fetch', (url: string) =>
      Response.json(url.endsWith('/user') ? { login: 'owner' } : [{ ...repo, private: true }]),
    );
    const result = await new ActivityClient('github', account).sync(old);
    expect(mergeActivity({ github: result })).toEqual([{ date: '2026-12-28', title: item.title }]);
  });
});

#!/usr/bin/env bash
set -euo pipefail
export GIT_TERMINAL_PROMPT=0
github=https://github.com/vo1dPro/vo1d-blog-api.git
gitee=https://gitee.com/Y1yesh1san/vo1d-blog-api.git
push_url=git@gitee.com:Y1yesh1san/vo1d-blog-api.git
cd /var/lib/vo1d-sync-api/github.git
head_of() {
  git ls-remote --exit-code "$1" refs/heads/main | cut -f1
}
target=$(head_of "$github")
mirror=$(head_of "$gitee")
[[ "$target" =~ ^[a-f0-9]{40}$ && "$mirror" =~ ^[a-f0-9]{40}$ ]]
if [[ "$target" == "$mirror" && "${1:-}" != --check ]]; then exit 0; fi

git fetch --no-tags "$github" refs/heads/main:refs/heads/main
[[ "$(git rev-parse refs/heads/main)" == "$target" ]]
git merge-base --is-ancestor "$mirror" "$target" || {
  echo "Gitee is ahead or divergent. Refusing to overwrite main." >&2
  exit 1
}
export GIT_SSH_COMMAND="ssh -F /dev/null -i $CREDENTIALS_DIRECTORY/gitee -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile=/usr/local/lib/vo1d-api/known_hosts -o ConnectTimeout=12"
if [[ "${1:-}" == --check ]]; then
  git push --dry-run "$push_url" "$target:refs/heads/main"
  exit 0
fi
git push "$push_url" "$target:refs/heads/main"
[[ "$(head_of "$gitee")" == "$target" ]]
echo "Mirrored $target"

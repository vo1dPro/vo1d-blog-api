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
export GIT_SSH_COMMAND="ssh -F /dev/null -i $CREDENTIALS_DIRECTORY/gitee -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile=/usr/local/lib/vo1d-api/known_hosts -o ConnectTimeout=12"
if [[ "$target" != "$mirror" ]]; then
  git fetch --no-tags "$github" refs/heads/main:refs/heads/main
  [[ "$(git rev-parse refs/heads/main)" == "$target" ]]
  git merge-base --is-ancestor "$mirror" "$target"
  git push "$push_url" "$target:refs/heads/main"
  [[ "$(head_of "$gitee")" == "$target" ]]
  echo "Mirrored $target"
fi

# Mirror only completed builds of the current main, without resetting history.
ref=refs/heads/deploy-build
artifact=$(git ls-remote "$github" "$ref" | cut -f1)
[[ -n "$artifact" ]] || exit 0
[[ "$(git ls-remote "$gitee" "$ref" | cut -f1)" != "$artifact" ]] || exit 0
git fetch --no-tags "$github" "$ref:$ref"
[[ "$(git rev-parse "$ref")" == "$artifact" ]]
[[ "$(git show "$artifact:SOURCE_REVISION")" == "$target" ]] || exit 0
git push "$push_url" "$artifact:$ref"
echo "Mirrored build $artifact for $target"

#!/usr/bin/env bash
set -Eeuo pipefail
umask 022
export GIT_TERMINAL_PROMPT=0

state=/var/lib/vo1d-api

remote=https://gitee.com/Y1yesh1san/vo1d-blog-api.git
repo="$state/source.git"
cd "$state"
exec 9>publish.lock
flock -n 9 || exit 0

head_of() {
  git ls-remote --exit-code "$1" refs/heads/main | cut -f1
}
target=$(head_of "$remote")
[[ "$target" =~ ^[a-f0-9]{40}$ ]]
previous=$(cat /var/lib/vo1d-release/deployed)
[[ "$previous" =~ ^[a-f0-9]{40}$ ]]
[[ "$previous" != "$target" ]] || exit 0

# Only publish the same commit as GitHub main, using source fetched from Gitee.
upstream=https://github.com/vo1dPro/vo1d-blog-api.git
[[ "$(head_of "$upstream")" == "$target" ]] || { echo 'Branch heads differ' >&2; exit 1; }
[[ -d "$repo" ]] || git init --bare "$repo"
git --git-dir="$repo" fetch --no-tags "$remote" refs/heads/main:refs/heads/main
[[ "$(git --git-dir="$repo" rev-parse refs/heads/main)" == "$target" ]]
if [[ -n "$previous" ]]; then
  git --git-dir="$repo" merge-base --is-ancestor "$previous" "$target"
fi

if ! git --git-dir="$repo" diff --quiet "$previous" "$target" -- \
    prisma.config.ts Dockerfile docker-compose.yml deploy/compose.production.yml \
    package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc .node-version; then
  echo 'Runtime or dependencies changed: refresh the pinned production base before release.' >&2
  exit 1
fi
ref=refs/heads/deploy-build
artifact=$(git ls-remote "$remote" "$ref" | cut -f1)
if [[ -z "$artifact" || "$artifact" != "$(git ls-remote "$upstream" "$ref" | cut -f1)" ]]; then
  echo "Waiting for build of $target"
  exit 0
fi
git --git-dir="$repo" fetch --no-tags "$remote" "$ref:$ref"
[[ "$(git --git-dir="$repo" rev-parse "$ref")" == "$artifact" ]]
[[ "$(git --git-dir="$repo" show "$artifact:SOURCE_REVISION")" == "$target" ]] || exit 0
exec 8</usr/local/lib/vo1d-visitor
flock -w 600 8
work=$(mktemp -d "$state/build.XXXXXXXX")
trap 'rm -rf -- "$work"' EXIT
git --git-dir="$repo" archive "$artifact" dist | tar -x -C "$work"
echo "Fetched build $artifact for $target from Gitee"
test -s "$work/dist/main.js"
test -z "$(find "$work/dist" ! -type f ! -type d -print -quit)"
[[ "$(head_of "$remote")" == "$target" && "$(head_of "$upstream")" == "$target" ]] || exit 0
tar -cf "$work/dist.tar" -C "$work" dist
mv -f "$work/dist.tar" bundle.tar
printf '%s\n' "$target" > ready.next
mv -f ready.next ready
echo "Built $target"

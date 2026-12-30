#!/usr/bin/env bash
set -Eeuo pipefail
umask 077
state=/var/lib/vo1d-release
build=/var/lib/vo1d-api
as_builder() { runuser -u vo1d-api -- "$@"; }
target=$(as_builder cat "$build/ready")
[[ "$target" =~ ^[a-f0-9]{40}$ ]]
[[ "$(cat "$state/deployed")" != "$target" ]] || exit 0
for url in https://github.com/vo1dPro/vo1d-blog-api.git https://gitee.com/Y1yesh1san/vo1d-blog-api.git; do
  [[ "$(as_builder git ls-remote --exit-code "$url" refs/heads/main | cut -f1)" == "$target" ]]
done

exec 8</usr/local/lib/vo1d-visitor
flock -w 480 8
cd /home/ubuntu/projects/vo1d-blog-api
dc() { docker compose -f docker-compose.yml -f deploy/compose.production.yml --profile app "$@"; }
dc config -q
container=vo1d-blog-api-api-1
active=vo1d-blog-api:production
candidate=vo1d-blog-api:auto-candidate
previous=$(docker inspect -f '{{.Image}}' "$container")
revision() { docker image inspect -f '{{ index .Config.Labels "org.opencontainers.image.revision" }}' "$1"; }
[[ "$(revision "$previous")" == "$(cat "$state/deployed")" ]]
[[ "$(revision vo1d-blog-api:auto-base)" == "$(cat "$state/base")" ]]
# Create a stopped container from the fixed runtime. No Docker socket in the build job.
temp=$(docker create --workdir /app/release vo1d-blog-api:auto-base)
trap 'docker rm "$temp" >/dev/null' EXIT
as_builder cat "$build/bundle.tar" | docker cp - "$temp:/app/release/"
docker commit --change "LABEL org.opencontainers.image.revision=$target" "$temp" "$candidate"
[[ "$(revision "$candidate")" == "$target" ]]
docker run --rm --network none --memory 128m "$candidate" node --check dist/main.js

healthy() {
  for attempt in {1..30}; do
    if [[ "$(docker inspect -f '{{.State.Health.Status}}' "$container")" == healthy ]]; then
      curl -fsS --max-time 10 http://127.0.0.1:3100/health |
        python3 -c 'import json,sys; h=json.load(sys.stdin); sys.exit(0 if h.get("status")=="ok" and h.get("database")=="up" else 1)' && return 0
    fi
    sleep 2
  done
  return 1
}
rollback() {
  trap - ERR TERM INT
  echo 'Restoring previous API image' >&2
  docker tag "$previous" "$active"
  dc up -d --no-deps --no-build api
  healthy
  exit 1
}
(cd / && /bin/bash /usr/local/lib/vo1d-api/migrate.sh "$target")
docker tag "$previous" vo1d-blog-api:auto-previous
trap rollback ERR TERM INT
docker tag "$candidate" "$active"
dc up -d --no-deps --no-build api
healthy
[[ "$(docker inspect -f '{{.Image}}' "$container")" == "$(docker image inspect -f '{{.Id}}' "$candidate")" ]]
printf '%s\n' "$target" > "$state/deployed.next"
chmod 644 "$state/deployed.next"
mv -f "$state/deployed.next" "$state/deployed"
trap - ERR TERM INT
as_builder rm -f "$build/ready" "$build/bundle.tar"
echo "Published $target; API and database healthy"

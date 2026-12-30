#!/usr/bin/env bash
set -Eeuo pipefail
umask 077
state=/var/lib/vo1d-release
db=vo1d-blog-api-postgres-1
backup() {
  local out="$state/backups/$(date -u +%Y%m%dT%H%M%SZ)-$1.dump"
  test "$(df -Pm "$state" | awk 'NR==2 {print $4}')" -gt 800
  docker exec "$db" sh -ec 'pg_dump -Fc -U "$POSTGRES_USER" -d "$POSTGRES_DB"' > "$out.partial"
  test -s "$out.partial"
  docker exec -i "$db" pg_restore --file=/dev/null < "$out.partial"
  mv "$out.partial" "$out"
  echo "Validated backup $out"
}
if [[ "${1:-}" == --backup-only ]]; then backup check; exit 0; fi
target=$1
previous=$(cat "$state/deployed")
[[ "$target" =~ ^[a-f0-9]{40}$ && "$previous" =~ ^[a-f0-9]{40}$ ]]
if [[ -e "$state/migration-blocked" ]]; then
  echo 'Migration interrupted or failed. Inspect the database before clearing migration-blocked.' >&2
  exit 1
fi
src() { runuser -u vo1d-api -- git --git-dir=/var/lib/vo1d-api/source.git "$@"; }
changes=$(src diff --no-renames --name-status "$previous" "$target" -- prisma)
[[ -n "$changes" ]] || exit 0
new=0
while IFS=$'\t' read -r kind path; do
  if [[ "$kind" == M && "$path" == prisma/schema.prisma ]]; then continue; fi
  if [[ "$kind" != A || ! "$path" =~ ^prisma/migrations/[0-9]+_[a-zA-Z0-9_]+/migration.sql$ ]]; then
    echo "Refusing migration history modification: $path" >&2
    exit 1
  fi
  new=$((new+1))
done <<< "$changes"
(( new > 0 )) || { echo 'Schema changed without a migration' >&2; exit 1; }

# Run the installed Prisma CLI and trusted config, never a repository deploy hook.
repo=/home/ubuntu/projects/vo1d-blog-api
work=$(runuser -u ubuntu -- mktemp -d /var/lib/vo1d-migrate/job.XXXXXXXX)
trap 'runuser -u ubuntu -- rm -rf -- "$work"' EXIT
test -z "$(src ls-tree -r "$target" -- prisma | awk '$1 != "100644" {print $1}')"
src archive "$target" prisma | runuser -u ubuntu -- tar -xf - -C "$work"
# Prisma resolves its schema relative to the real config path, not a symlink.
runuser -u ubuntu -- cp "$repo/prisma.config.ts" "$work/prisma.config.ts"
for item in .env node_modules package.json; do
  runuser -u ubuntu -- ln -s "$repo/$item" "$work/$item"
done
prisma() {
  runuser -u ubuntu -- bash -ec 'cd "$1"; exec node_modules/.bin/prisma migrate "$2"' _ "$work" "$1"
}
if [[ -f "$state/migrated" && "$(cat "$state/migrated")" == "$target" ]]; then
  prisma status
  exit 0
fi
backup "$target"
printf '%s\n' "$target" > "$state/migration-blocked"
prisma deploy
prisma status
mv "$state/migration-blocked" "$state/migrated"
echo "Applied and verified migrations for $target"

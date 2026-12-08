#!/bin/sh
set -eu
case "$S3_BUCKET" in
  ''|*[!a-z0-9.-]*) echo 'Invalid S3_BUCKET' >&2; exit 1 ;;
esac
mc alias set local http://minio:9000 "$MINIO_ROOT_USER" "$MINIO_ROOT_PASSWORD" >/dev/null
mc mb --ignore-existing "local/$S3_BUCKET"
# Public object reads only: never grant anonymous s3:ListBucket or writes.
cat > /tmp/anonymous-read-policy.json <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {"AWS": ["*"]},
      "Action": ["s3:GetObject"],
      "Resource": ["arn:aws:s3:::$S3_BUCKET/*"]
    }
  ]
}
EOF
mc anonymous set-json /tmp/anonymous-read-policy.json "local/$S3_BUCKET"
rm -f /tmp/anonymous-read-policy.json

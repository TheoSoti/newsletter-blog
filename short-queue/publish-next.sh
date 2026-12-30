#!/usr/bin/env bash
# Moves the first queued short into the site and dates it today (Paris time).
# Does nothing if the queue is empty or if a short is already dated today.
set -euo pipefail
shopt -s nullglob
cd "$(dirname "$0")/.."

queue=(short-queue/[0-9]*.mdx)
if [ ${#queue[@]} -eq 0 ]; then
	echo "Queue is empty."
	exit 0
fi

export TZ=Europe/Paris LC_ALL=C
today=$(date '+%b %d %Y')
month=$(date '+%m-%Y')

if [ -z "${FORCE:-}" ] && grep -rqiF "pubDate: '$today'" src/content/short; then
	echo "A short is already dated $today."
	exit 0
fi

mdx=${queue[0]}
gif=${mdx%.mdx}.gif
svg=${mdx%.mdx}.svg
slug=$(basename "$mdx" .mdx | sed -E 's/^[0-9]+-//')

[ -f "$gif" ] || { echo "Missing visual: $gif" >&2; exit 1; }
[ -f "$svg" ] || { echo "Missing thumbnail: $svg" >&2; exit 1; }
existing=(src/content/short/*/"$slug".mdx)
[ ${#existing[@]} -eq 0 ] || { echo "Slug already used: ${existing[0]}" >&2; exit 1; }

mkdir -p "src/content/short/$month" "public/short/$month" public/short/thumbnails
sed -e "s/__PUB_DATE__/$today/g" -e "s/__MONTH__/$month/g" "$mdx" > "src/content/short/$month/$slug.mdx"
mv "$gif" "public/short/$month/$slug.gif"
mv "$svg" "public/short/thumbnails/$slug.svg"
rm "$mdx"
echo "Published $slug ($((${#queue[@]} - 1)) left)."
if [ -n "${GITHUB_OUTPUT:-}" ]; then echo "slug=$slug" >> "$GITHUB_OUTPUT"; fi

#!/usr/bin/env bash

set -euo pipefail

usage() {
	cat <<'EOF'
Generate small, medium, and large WebP variants for every SVG under
public/images/teams/.

Usage:
  bash scripts/generate-team-crests.sh

Each variant is written beside its source SVG as <source>-small.webp,
<source>-medium.webp, or <source>-large.webp. Existing generated files are
replaced. Source SVGs and team records are not changed.

Requires Inkscape and ImageMagick (the magick command, or convert on older
ImageMagick releases).
EOF
}

if [[ "${1:-}" == "--help" || "${1:-}" == "-h" ]]; then
	usage
	exit 0
fi

if [[ $# -gt 0 ]]; then
	usage >&2
	exit 2
fi

if ! command -v inkscape >/dev/null 2>&1; then
	printf 'Error: Inkscape is required. Install it with: sudo apt install inkscape\n' >&2
	exit 1
fi

if command -v magick >/dev/null 2>&1; then
	image_magick=(magick)
elif command -v convert >/dev/null 2>&1; then
	image_magick=(convert)
else
	printf 'Error: ImageMagick is required. Install it with: sudo apt install imagemagick\n' >&2
	exit 1
fi

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd -- "$script_dir/.." && pwd)"
teams_dir="$repo_root/public/images/teams"

if [[ ! -d "$teams_dir" ]]; then
	printf 'Error: team crest directory not found: %s\n' "$teams_dir" >&2
	exit 1
fi

mapfile -d '' svg_files < <(find "$teams_dir" -type f -iname '*.svg' -print0)
if [[ ${#svg_files[@]} -eq 0 ]]; then
	printf 'No SVG crests found under %s. Nothing to do.\n' "$teams_dir"
	exit 0
fi

temporary_dir="$(mktemp -d)"
trap 'rm -rf -- "$temporary_dir"' EXIT
mkdir -p "$temporary_dir/config" "$temporary_dir/cache"
export XDG_CONFIG_HOME="$temporary_dir/config"
export XDG_CACHE_HOME="$temporary_dir/cache"

generated_count=0
for svg_file in "${svg_files[@]}"; do
	base_path="${svg_file%.*}"
	png_file="$temporary_dir/crest-${generated_count}.png"

	inkscape "$svg_file" --export-type=png --export-filename="$png_file" --export-width=1024 >/dev/null

	for variant in small:64 medium:128 large:256; do
		name="${variant%%:*}"
		pixels="${variant##*:}"
		output_file="${base_path}-${name}.webp"

		"${image_magick[@]}" "$png_file" \
			-resize "${pixels}x${pixels}" \
			-gravity center \
			-background none \
			-extent "${pixels}x${pixels}" \
			-quality 82 \
			"$output_file"
		printf 'Created %s\n' "${output_file#"$repo_root"/}"
	done

	((generated_count += 1))
done

printf 'Generated three WebP sizes for %d SVG crest(s).\n' "$generated_count"

#!/usr/bin/env bash
set -euo pipefail

usage() {
	cat <<'HELP'
Usage: npm run images:editorial -- FILE_OR_DIRECTORY (--year YYYY | --preview)
       [--position top|center|bottom | --focus X,Y] [--overwrite]
Read JPEG, PNG or WebP files (non-recursive). Focus uses integer percentages
from the top left. Default: center. Preview writes to a new temporary directory.
HELP
}

fail() { echo "Error: $*" >&2; exit 1; }
[[ $# -gt 0 ]] || { usage; exit 1; }
if [[ $1 == --help || $1 == -h ]]; then usage; exit; fi
input=$1
shift
year='' framing='' preview=false overwrite=false
fx=50 fy=50
while (( $# )); do
	case $1 in
		--year) year=${2:-}; [[ $year =~ ^[0-9]{4}$ ]] || fail 'Expected YYYY'; shift ;;
		--position|--focus)
			[[ -z $framing ]] || fail 'Choose one framing option'
			framing=$1
			if [[ $1 == --position ]]; then
				case ${2:-} in
					top) fy=0 ;;
					center) ;;
					bottom) fy=100 ;;
					*) fail 'Expected top, center or bottom' ;;
				esac
			else
				[[ ${2:-} =~ ^(100|[0-9]{1,2}),(100|[0-9]{1,2})$ ]] || fail 'Expected X,Y from 0 to 100'
				fx=$((10#${BASH_REMATCH[1]}))
				fy=$((10#${BASH_REMATCH[2]}))
			fi
			shift ;;
		--preview) preview=true ;;
		--overwrite) overwrite=true ;;
		*) fail "Unknown option: $1" ;;
	esac
	shift
done

if command -v magick >/dev/null; then im=magick
elif command -v convert >/dev/null; then im=convert
else fail 'Install ImageMagick with WebP support'; fi

root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
if $preview; then
	out=$(mktemp -d /tmp/editorial.XXXXXXXX)
else
	[[ -n $year ]] || fail 'Provide --year YYYY or --preview'
	out="$root/public/images/editorial/posts/$year"
fi

shopt -s nullglob nocaseglob
if [[ -d $input ]]; then
	files=("$input"/*.{jpg,jpeg,png,webp})
else
	files=("$input")
fi
(( ${#files[@]} )) || fail 'No supported images found'
declare -A seen
for file in "${files[@]}"; do
	[[ -f $file && ${file,,} =~ \.(jpe?g|png|webp)$ ]] || fail "Invalid input: $file"
	name=${file##*/}
	base=${name%.*}
	[[ -n $base && $base != .* && ! $base =~ -(16x9|4x3)$ ]] || fail "Reserved output name: $name"
	[[ ! ${seen[$base]+exists} ]] || fail "Duplicate basename: $base"
	seen[$base]=1
	for suffix in 16x9 4x3; do
		target="$out/$base-$suffix.webp"
		[[ ! -L $target && ! -d $target ]] || fail "Unsafe destination: $target"
		$overwrite || [[ ! -e $target ]] || fail "Already exists: $target"
	done
done

# Clamp the requested center to keep the crop entirely inside the original.
offset() {
	local start=$(( ($1 * $3 + 50) / 100 - $2 / 2 ))
	if (( start < 0 )); then start=0; fi
	if (( start > $1 - $2 )); then start=$(( $1 - $2 )); fi
	echo "$start"
}

stage=$(mktemp -d)
trap 'rm -rf -- "$stage"' EXIT
for file in "${files[@]}"; do
	name=${file##*/}
	base=${name%.*}
	source=$(realpath -- "$file")
	read -r width height < <("$im" "$source[0]" -auto-orient -format '%w %h\n' info:)
	for spec in '16 9 1600x900' '4 3 960x720'; do
		read -r a b limit <<< "$spec"
		w=$width h=$height
		if (( width * b > height * a )); then
			w=$(( (height * a + b / 2) / b ))
		else
			h=$(( (width * b + a / 2) / a ))
		fi
		x=$(offset "$width" "$w" "$fx")
		y=$(offset "$height" "$h" "$fy")
		target="$stage/$base-${a}x$b.webp"
		"$im" "$source[0]" -auto-orient +repage -crop "${w}x$h+$x+$y" +repage \
			-resize "$limit>" -colorspace sRGB -strip -quality 85 "$target"
	done
done
mkdir -p "$out"
for target in "$stage"/*.webp; do
	mv -- "$target" "$out/"
	printf "%s " "$out/${target##*/}"
	"$im" "$out/${target##*/}" -format '%wx%h %b\n' info:
done

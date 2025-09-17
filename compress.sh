#!/bin/bash

# Check if input is provided
if [ -z "$1" ]; then
    echo "Usage: $0 <input-file>"
    exit 1
fi

input="$1"
tmpfile="${input%.*}_compressed.${input##*.}"

# Compress to 70% quality
magick "$input" -quality 70 "$tmpfile"

# Replace original with compressed
mv "$tmpfile" "$input"


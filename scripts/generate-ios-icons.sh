#!/bin/bash
# Generate iOS app icons from a source 1024x1024 PNG image
# Usage: ./scripts/generate-ios-icons.sh <path-to-1024x1024-icon.png>

set -e

SOURCE_IMAGE="$1"
OUTPUT_DIR="ios/expoEas/Images.xcassets/AppIcon.appiconset"

if [ -z "$SOURCE_IMAGE" ]; then
  echo "Usage: $0 <path-to-1024x1024-source-icon.png>"
  echo "Example: $0 ./assets/app-icon.png"
  exit 1
fi

if [ ! -f "$SOURCE_IMAGE" ]; then
  echo "Error: Source image not found at $SOURCE_IMAGE"
  exit 1
fi

echo "Generating iOS app icons from $SOURCE_IMAGE..."

# Required sizes: 40, 58, 60, 80, 87, 120 (x2), 180, 1024
declare -a SIZES=("40" "58" "60" "80" "87" "120" "180" "1024")
declare -a NAMES=("icon-40.png" "icon-58.png" "icon-60.png" "icon-80.png" "icon-87.png" "icon-120.png" "icon-180.png" "icon-1024.png")

for i in "${!SIZES[@]}"; do
  SIZE="${SIZES[$i]}"
  NAME="${NAMES[$i]}"
  echo "  Creating ${NAME} (${SIZE}x${SIZE})..."
  cp "$SOURCE_IMAGE" "${OUTPUT_DIR}/${NAME}"
  sips -z "$SIZE" "$SIZE" "${OUTPUT_DIR}/${NAME}" --out "${OUTPUT_DIR}/${NAME}" > /dev/null 2>&1
done

# The 120x120 icon is needed twice (for 40x40@3x and 60x60@2x)
echo "  Creating icon-120-60.png (120x120) for 60x60@2x..."
cp "${OUTPUT_DIR}/icon-120.png" "${OUTPUT_DIR}/icon-120-60.png"

echo ""
echo "Done! All iOS app icons generated in ${OUTPUT_DIR}/"
echo ""
echo "Generated icons:"
ls -la "${OUTPUT_DIR}/"*.png

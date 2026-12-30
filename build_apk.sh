#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
SDK="${ANDROID_HOME:-/opt/android-sdk}"
BUILD_TOOLS="$SDK/build-tools/35.0.0"
PLATFORM_JAR="$SDK/platforms/android-35/android.jar"

WORK="$PROJECT_DIR/build/apk-work"
DIST="$PROJECT_DIR/dist"
rm -rf "$WORK"
mkdir -p "$WORK/res_flat" "$WORK/gen" "$WORK/classes" "$WORK/dex" "$DIST"

echo "[1/6] Generating pixel-art launcher icons..."
python3 - "$PROJECT_DIR/app/src/main/res" <<'PY'
import os, struct, zlib, sys

res_dir = sys.argv[1]
PAL = {
    '.': (9, 11, 18, 255),
    'g': (15, 23, 42, 255),
    'K': (5, 7, 12, 255),
    'd': (30, 41, 59, 255),
    'D': (51, 65, 85, 255),
    'b': (14, 165, 233, 255),
    'B': (56, 189, 248, 255),
    'C': (165, 243, 252, 255),
    'W': (255, 255, 255, 255),
}
ICON = [
    "................",
    ".gggggggggggggg.",
    ".g..KBB.......g.",
    ".g.KBCBK..KK..g.",
    ".g.KBBKddDDdK.g.",
    ".gKBCKddWDDdK.g.",
    ".g.KBKddDDDDdKg.",
    ".gKBCKdddKCBKKg.",
    ".g.KBKdddDDK..g.",
    ".gKBBKddddDDK.g.",
    ".g.KBKddDdddDKg.",
    ".g.KddKddDdddKg.",
    ".gKdddKddddddKg.",
    ".g.KK.KddK.Kddg.",
    ".gggggggggggggg.",
    "................",
]

def write_png(path, size):
    scale = size // 16
    w = h = size
    rows = []
    for y in range(h):
        sy = min(15, y // scale)
        row = bytearray([0])
        for x in range(w):
            sx = min(15, x // scale)
            row.extend(PAL[ICON[sy][sx]])
        rows.append(bytes(row))
    raw = b"".join(rows)
    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xffffffff)
    ihdr = struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(png)

for density, px in [("mdpi", 48), ("hdpi", 72), ("xhdpi", 96), ("xxhdpi", 144), ("xxxhdpi", 192)]:
    write_png(os.path.join(res_dir, f"mipmap-{density}", "ic_launcher.png"), px)
PY

echo "[2/6] Compiling Android resources with aapt2..."
"$BUILD_TOOLS/aapt2" compile --dir "$PROJECT_DIR/app/src/main/res" -o "$WORK/res.zip"
"$BUILD_TOOLS/aapt2" link \
  -I "$PLATFORM_JAR" \
  --manifest "$PROJECT_DIR/app/src/main/AndroidManifest.xml" \
  -A "$PROJECT_DIR/app/src/main/assets" \
  --java "$WORK/gen" \
  -o "$WORK/unsigned.apk" \
  "$WORK/res.zip"

echo "[3/6] Compiling Java sources..."
javac -source 17 -target 17 \
  -classpath "$PLATFORM_JAR" \
  -d "$WORK/classes" \
  "$WORK/gen/com/monarch/kaijudefense/R.java" \
  "$PROJECT_DIR/app/src/main/java/com/monarch/kaijudefense/MainActivity.java"

echo "[4/6] Converting bytecode to DEX with d8..."
"$BUILD_TOOLS/d8" --min-api 24 --lib "$PLATFORM_JAR" --output "$WORK/dex" $(find "$WORK/classes" -name "*.class")

echo "[5/6] Packaging & zipaligning APK..."
python3 - "$WORK/unsigned.apk" "$WORK/dex/classes.dex" <<'PY'
import sys, zipfile
apk_path, dex_path = sys.argv[1], sys.argv[2]
with zipfile.ZipFile(apk_path, "a", compression=zipfile.ZIP_DEFLATED) as zf:
    zf.write(dex_path, "classes.dex")
PY

"$BUILD_TOOLS/zipalign" -f -p 4 "$WORK/unsigned.apk" "$WORK/aligned.apk"

echo "[6/6] Signing APK with debug keystore..."
KEYSTORE="$PROJECT_DIR/build/debug.keystore"
if [ ! -f "$KEYSTORE" ]; then
  keytool -genkeypair -v \
    -keystore "$KEYSTORE" \
    -storepass android \
    -alias monarchdebug \
    -keypass android \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -dname "CN=Monarch Kaiju Defense,O=Monarch,C=BR" >/dev/null 2>&1
fi

OUT_APK="$DIST/monarch-kaiju-defense.apk"
"$BUILD_TOOLS/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-pass pass:android \
  --key-pass pass:android \
  --ks-key-alias monarchdebug \
  --out "$OUT_APK" \
  "$WORK/aligned.apk"

"$BUILD_TOOLS/apksigner" verify --print-certs "$OUT_APK"
ls -lh "$OUT_APK"
echo "APK successfully built at: $OUT_APK"

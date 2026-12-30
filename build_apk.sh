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
"$BUILD_TOOLS/d8" --min-api 21 --lib "$PLATFORM_JAR" --output "$WORK/dex" $(find "$WORK/classes" -name "*.class")

echo "[5/6] Packaging & zipaligning APK..."
python3 - "$WORK/unsigned.apk" "$WORK/dex/classes.dex" <<'PY'
import sys, zipfile
apk_path, dex_path = sys.argv[1], sys.argv[2]
with zipfile.ZipFile(apk_path, "a", compression=zipfile.ZIP_DEFLATED) as zf:
    zf.write(dex_path, "classes.dex")
PY

"$BUILD_TOOLS/zipalign" -f -p 4 "$WORK/unsigned.apk" "$WORK/aligned.apk"

echo "[6/6] Signing APK (v1 + v2 + v3, SHA256withRSA, valid 2024-2051)..."
KEYSTORE="$PROJECT_DIR/build/monarch-release.jks"
if [ ! -f "$KEYSTORE" ]; then
  keytool -genkeypair -v \
    -keystore "$KEYSTORE" \
    -storetype PKCS12 \
    -storepass monarch2024 \
    -alias monarchrelease \
    -keypass monarch2024 \
    -keyalg RSA \
    -sigalg SHA256withRSA \
    -keysize 2048 \
    -startdate "2024/01/01 00:00:00" \
    -validity 10000 \
    -dname "CN=Monarch Kaiju Defense,OU=Games,O=Monarch Studio,L=Sao Paulo,ST=SP,C=BR" >/dev/null 2>&1
fi

OUT_APK="$DIST/monarch-kaiju-defense.apk"
rm -f "$OUT_APK" "$OUT_APK.idsig"
"$BUILD_TOOLS/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-pass pass:monarch2024 \
  --key-pass pass:monarch2024 \
  --ks-key-alias monarchrelease \
  --min-sdk-version 21 \
  --v1-signing-enabled true \
  --v2-signing-enabled true \
  --v3-signing-enabled true \
  --v4-signing-enabled false \
  --out "$OUT_APK" \
  "$WORK/aligned.apk"

"$BUILD_TOOLS/apksigner" verify --verbose --min-sdk-version 21 --print-certs "$OUT_APK"
ls -lh "$OUT_APK"
echo "APK successfully built and signed (v1+v2+v3) at: $OUT_APK"

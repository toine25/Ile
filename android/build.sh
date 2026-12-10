#!/bin/bash
# Builds the Android app (android/build/ile.apk) from the game in dist/ (run `npm run build` first).
# Needs Ubuntu's android-sdk-platform-23, aapt, dalvik-exchange, zipalign and apksigner, and a JDK.
# The signing key is android/ile.keystore (kept out of git): an update installs over the app only
# when it is signed with the same key, so keep that file; without it a new one is made.
set -euo pipefail
cd "$(dirname "$0")"
SDK=/usr/lib/android-sdk/platforms/android-23/android.jar
OUT=build
KS=ile.keystore
PASS="${ILE_KS_PASS:-ile-jeu-android}"
[ -f ../dist/index.html ] || { echo "dist/ is missing: run npm run build" >&2; exit 1; }
rm -rf "$OUT"
mkdir -p "$OUT/gen" "$OUT/classes" "$OUT/assets/www"
cp -r ../dist/. "$OUT/assets/www/"
rm -f "$OUT/assets/www/"*.apk
aapt package -f -m -J "$OUT/gen" -M AndroidManifest.xml -S res -I "$SDK"
javac -nowarn -Xlint:-options -source 8 -target 8 -bootclasspath "$SDK" -d "$OUT/classes" \
  src/fr/ile/jeu/*.java "$OUT/gen/fr/ile/jeu/R.java"
dalvik-exchange --dex --output="$OUT/classes.dex" "$OUT/classes"
aapt package -f -M AndroidManifest.xml -S res -A "$OUT/assets" -I "$SDK" -F "$OUT/ile.unsigned.apk"
(cd "$OUT" && aapt add ile.unsigned.apk classes.dex >/dev/null)
zipalign -f -p 4 "$OUT/ile.unsigned.apk" "$OUT/ile.aligned.apk"
if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -alias ile -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "$PASS" -keypass "$PASS" -dname "CN=Ile, O=Ile" >/dev/null 2>&1
fi
apksigner sign --ks "$KS" --ks-key-alias ile --ks-pass "pass:$PASS" --key-pass "pass:$PASS" \
  --out "$OUT/ile.apk" "$OUT/ile.aligned.apk"
apksigner verify "$OUT/ile.apk"
ls -l "$OUT/ile.apk"

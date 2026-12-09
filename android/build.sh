#!/bin/bash
set -e
ADIR=$(cd "$(dirname "$0")" && pwd)
SDK=${SDK:-/home/sandbox/sdk}
[ -d "$SDK/platforms" ] || SDK=/home/sandbox/sdk/android
BT=$SDK/build-tools/34.0.0
AJAR=$SDK/platforms/android-34/android.jar
export JAVA_HOME=/home/sandbox/sdk/jdk-17.0.21.1+2
export PATH=$JAVA_HOME/bin:$PATH
WWW=${1:-/home/sandbox/saqr/www}
OUT=${2:-/home/sandbox/apk/out}
cd /home/sandbox/apk
rm -rf build "$OUT"; mkdir -p build/classes build/dex "$OUT"
javac -encoding UTF-8 --release 8 -nowarn -cp "$AJAR" -d build/classes $(find "$ADIR/java" -name '*.java')
"$BT/d8" --min-api 24 --lib "$AJAR" --output build/dex $(find build/classes -name '*.class')
"$BT/aapt2" compile --dir "$ADIR/res" -o build/res.zip
"$BT/aapt2" link -o build/base.apk -I "$AJAR" --manifest "$ADIR/AndroidManifest.xml" -R build/res.zip -A "$WWW" --auto-add-overlay
cp build/base.apk build/unsigned.apk
cd build/dex && zip -q ../unsigned.apk classes.dex && cd ../..
"$BT/zipalign" -f -p 4 build/unsigned.apk build/aligned.apk
KS=${KS:-$ADIR/keystore/saqr-maydan.keystore}
KSPASS=${KSPASS:-/home/sandbox/apk/.saqr-maydan.pass}
KEYPASS=${KEYPASS:-/home/sandbox/apk/.saqr-maydan.key.pass}
[ -f "$KS" ] || { echo "missing release keystore: $KS" >&2; exit 1; }
[ -f "$KEYPASS" ] || { echo "missing key password file: $KEYPASS" >&2; exit 1; }
[ -f "$KSPASS" ] || { echo "missing keystore password file: $KSPASS" >&2; exit 1; }
"$BT/apksigner" sign --ks "$KS" --ks-pass "file:$KSPASS" --key-pass "file:$KEYPASS" --out "$OUT/harb-saqr.apk" build/aligned.apk
"$BT/apksigner" verify --print-certs "$OUT/harb-saqr.apk" | head -4
ls -la "$OUT"

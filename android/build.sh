#!/bin/bash
set -e
SDK=${SDK:-/home/sandbox/sdk/android}
BT=$SDK/build-tools/34.0.0
AJAR=$SDK/platforms/android-34/android.jar
export JAVA_HOME=/home/sandbox/sdk/jdk-17.0.21.1+2
export PATH=$JAVA_HOME/bin:$PATH
WWW=${1:-/home/sandbox/saqr/www}
OUT=${2:-/home/sandbox/apk/out}
cd /home/sandbox/apk
rm -rf build "$OUT"; mkdir -p build/classes build/dex "$OUT"
javac -encoding UTF-8 --release 8 -nowarn -cp "$AJAR" -d build/classes $(find java -name '*.java')
"$BT/d8" --min-api 24 --lib "$AJAR" --output build/dex $(find build/classes -name '*.class')
"$BT/aapt2" compile --dir res -o build/res.zip
"$BT/aapt2" link -o build/base.apk -I "$AJAR" --manifest AndroidManifest.xml -R build/res.zip -A "$WWW" --auto-add-overlay
cp build/base.apk build/unsigned.apk
cd build/dex && zip -q ../unsigned.apk classes.dex && cd ../..
"$BT/zipalign" -f -p 4 build/unsigned.apk build/aligned.apk
if [ ! -f debug.keystore ]; then
  keytool -genkeypair -keystore debug.keystore -alias androiddebugkey -storepass android -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US" >/dev/null 2>&1
fi
"$BT/apksigner" sign --ks debug.keystore --ks-pass pass:android --key-pass pass:android --out "$OUT/maydan-saqr.apk" build/aligned.apk
"$BT/apksigner" verify --print-certs "$OUT/maydan-saqr.apk" | head -4
ls -la "$OUT"

# Android build (no gradle)

Toolchain (installed at /home/sandbox/sdk on the build box; re-download if wiped):
- Temurin JDK 17: https://api.adoptium.net/v3/binary/latest/17/ga/linux/x64/jdk/hotspot/normal/eclipse
- Android cmdline-tools: https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip
- sdkmanager --install "platforms;android-34" "build-tools;34.0.0"

Build: `bash android/build.sh <www-dir> <out-dir>` (defaults to ../www and ./out)
Produces out/maydan-saqr.apk signed with the local debug keystore.

Wrapper: plain WebView (MainActivity.java), assets served from www/ through a
virtual https://appassets.local/ origin via shouldInterceptRequest, so fetch()
and GLTFLoader work offline (file:// breaks fetch/CORS).

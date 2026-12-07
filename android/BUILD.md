# بناء الـAPK — الوصفة الكاملة والمصائد

> اقرا ده قبل أي بناء. المصيدتين اللي تحت كلفوا بناءً فاشل ومحاولة تصحيح غلط.

## المصيدة ١ — الجافا نسختين، والبناء بيقرا النسخة التانية

`android/build.sh` بيعمل `cd /home/sandbox/apk` وبعدين:

```
javac ... $(find java -name '*.java')
```

يعني بيجمع الجافا من **`/home/sandbox/apk/java`**، مش من `android/java` اللي في الريبو.
الملفين متطابقين في الأصل، بس **أي تعديل جافا في الريبو مش بيوصل للـAPK** لحد ما يتنسخ:

```
cp -r android/java/* /home/sandbox/apk/java/
cp -r android/res/*  /home/sandbox/apk/res/
cp    android/AndroidManifest.xml /home/sandbox/apk/AndroidManifest.xml
```

**علامة إنك وقعت فيها:** الـAPK بيتبني بنجاح، و`classes.dex` صغير، والدالة الجديدة مش موجودة في الفحص تحت.

## المصيدة ٢ — جذر الـSDK

السكربت بيفترض `SDK=/home/sandbox/sdk/android`. لو المسار ده مش موجود، `javac` بيرمي
**١٦٥ خطأ مضلّل** شكله إن الكود غلط:

```
package android.app does not exist
cannot find symbol: class MatrixCursor
```

وده مش عيب في الكود — ده `android.jar` مش على الـclasspath. الجذر الصحيح:

```
SDK=/home/sandbox/sdk
```

## البناء من الصفر

```bash
# ١) باندل الويب من src (إلزامي — الـAPK بياخد www/ زي ما هو)
cd /home/sandbox/saqr && sh build.sh

# ٢) انسخ الجافا (المصيدة ١)
cp -r android/java/* /home/sandbox/apk/java/
cp -r android/res/*  /home/sandbox/apk/res/
cp    android/AndroidManifest.xml /home/sandbox/apk/AndroidManifest.xml

# ٣) ابنِ (المصيدة ٢)
SDK=/home/sandbox/sdk bash android/build.sh

# الناتج
# /home/sandbox/apk/out/maydan-saqr.apk
```

## الفحص — لازم بعد كل بناء

**١) الجافا جوّه الـdex** (الشبكة والميكروفون). لو `NetPump` مش هنا، الـAPK فاشل حتى لو بنى:

```bash
cd /tmp && rm -rf dexchk && mkdir dexchk && cd dexchk
unzip -o -q /home/sandbox/apk/out/maydan-saqr.apk "classes*.dex"
for s in NetPump netHost netJoin netSend netRecv netStop netIp micGranted micAsk onPermissionRequest Bridge RECORD_AUDIO; do
  printf "%-20s %s\n" "$s" "$(cat classes*.dex | strings | grep -c "$s")"
done
```

النتيجة المتوقعة بعد `net-lan` (ديبج، `classes.dex` ≈ ٢١ كيلو):

```
NetPump 6 · netHost 1 · netJoin 1 · netSend 2 · netRecv 1 · netStop 1
netIp 1 · micGranted 1 · micAsk 1 · onPermissionRequest 1 · Bridge 5 · RECORD_AUDIO 1
```

**٢) الباندل جوّه الـAPK مطابق للشجرة:**

```bash
unzip -p /home/sandbox/apk/out/maydan-saqr.apk assets/game.bundle.js | sha256sum
sha256sum www/game.bundle.js
```
الرقمين لازم يكونوا نفس الرقم. لو مختلفين، الـAPK شايل باندل قديم.

**٣) الأذونات في المانيفست:**

```bash
grep uses-permission android/AndroidManifest.xml
# INTERNET · ACCESS_NETWORK_STATE · RECORD_AUDIO · VIBRATE
```

## التوقيع

`build.sh` بيوقّع بمفتاح ديبج (`/home/sandbox/apk/debug.keystore`، MD5 `b12e2352a40b803ae80179664d4e5f50`).
ده **مش** مفتاح إصدار. أي نشر في متجر محتاج مفتاح إصدار خاص، وأي تحديث لازم يتوقّع بنفس المفتاح.

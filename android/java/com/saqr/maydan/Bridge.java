package com.saqr.maydan;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;

// الجسر بين صفحة اللعبة والتطبيق: المشاركة وزراير التواصل.
// مفيش رقم تليفون ولا اسم ولا يوزر في الملف ده ولا في أي ملف تاني في التطبيق.
public class Bridge {
  private final Activity act;
  private android.os.Vibrator vib;

  Bridge(Activity a) { this.act = a; }

  private android.os.Vibrator vib() {
    if (vib == null) { try { vib = (android.os.Vibrator) act.getSystemService(Activity.VIBRATOR_SERVICE); } catch (Throwable t) {} }
    return vib;
  }

  @android.webkit.JavascriptInterface public boolean ready() { return true; }

  // ---------- الشبكة المحلية (لعب جماعي على هوت سبوت، من غير نت) ----------
  private NetPump pump() {
    try { return ((MainActivity) act).pump(); } catch (Throwable t) { return null; }
  }

  /** فتح غرفة. بيرجّع البورت اللي اشتغل فعلاً، أو -1. */
  @android.webkit.JavascriptInterface public int netHost(int port) {
    NetPump p = pump();
    int r = p == null ? -1 : p.host(port);
    if (r > 0) setRoom(true);
    return r;
  }

  /* خدمة أمامية وقت الغرفة: من غيرها أندرويد بيجمّد التطبيق والصوت بيقف */
  private void setRoom(boolean on) {
    try { ((MainActivity) act).setRoomActive(on); } catch (Throwable t) { }
  }

  /** الدخول على غرفة بعنوان IP محلي. */
  @android.webkit.JavascriptInterface public boolean netJoin(String ip, int port) {
    boolean jok = netJoin0(ip, port);
    if (jok) setRoom(true);
    return jok;
  }

  private boolean netJoin0(String ip, int port) {
    NetPump p = pump();
    return p != null && p.join(ip, port);
  }

  @android.webkit.JavascriptInterface public void netSend(String line) {
    NetPump p = pump();
    if (p != null) p.sendAll(line);
  }

  @android.webkit.JavascriptInterface public void netSendTo(int id, String line) {
    NetPump p = pump();
    if (p != null) p.sendTo(id, line);
  }

  /** الأحداث المتراكمة (JSON array) — الصفحة بتناديها كل فريم. */
  @android.webkit.JavascriptInterface public String netRecv() {
    NetPump p = pump();
    return p == null ? "" : p.recv();
  }

  @android.webkit.JavascriptInterface public void netStop() {
    setRoom(false);
    NetPump p = pump();
    if (p != null) p.stop();
  }

  /** المضيف: بيعلن الغرفة على الشبكة المحلية (UDP) عشان الباقي يلاقوها لوحدهم. */
  @android.webkit.JavascriptInterface public void netAnnounce(int port) {
    NetPump p = pump();
    if (p != null) p.announce(port | 0);
  }

  @android.webkit.JavascriptInterface public void netStopAnnounce() {
    NetPump p = pump();
    if (p != null) p.stopAnnounce();
  }

  /** العميل: بيدوّر على غرفة على الشبكة. النتيجة بتتقرأ من netFound(). */
  @android.webkit.JavascriptInterface public void netDiscover() {
    NetPump p = pump();
    if (p != null) p.discover();
  }

  /** آخر غرفة اتلقت: "ip|port" أو "". */
  @android.webkit.JavascriptInterface public String netFound() {
    NetPump p = pump();
    return p == null ? "" : p.found();
  }

  /** عنوان الجهاز على الهوت سبوت / الواي فاي. */
  @android.webkit.JavascriptInterface public String netIp() {
    NetPump p = pump();
    return p == null ? "" : p.localIp();
  }

  /** هل إذن الميكروفون متاح؟ الصفحة بتسأل قبل ما تفتح المايك. */
  @android.webkit.JavascriptInterface public boolean micGranted() {
    try {
      return act.checkSelfPermission(android.Manifest.permission.RECORD_AUDIO)
          == PackageManager.PERMISSION_GRANTED;
    } catch (Throwable t) { return false; }
  }

  /** طلب إذن الميكروفون (شاشة أندرويد). */
  @android.webkit.JavascriptInterface public void micAsk() {
    try { ((MainActivity) act).askMic(); } catch (Throwable t) { }
  }

  // ---------- مشاركة ملف اللعبة ----------
  @android.webkit.JavascriptInterface public void share() {
    act.runOnUiThread(new Runnable() { public void run() {
      try {
        Uri u = Uri.parse("content://" + ApkProvider.AUTHORITY + "/" + ApkProvider.APK_NAME);
        Intent i = new Intent(Intent.ACTION_SEND);
        i.setType("application/vnd.android.package-archive");
        i.putExtra(Intent.EXTRA_STREAM, u);
        i.putExtra(Intent.EXTRA_SUBJECT, "\u0645\u064a\u062f\u0627\u0646 \u0635\u0642\u0631");
        i.putExtra(Intent.EXTRA_TEXT, "\u0644\u0639\u0628\u0629 \u0645\u064a\u062f\u0627\u0646 \u0635\u0642\u0631");
        i.setClipData(ClipData.newUri(act.getContentResolver(), "apk", u));
        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        PackageManager pm = act.getPackageManager();
        if (pm.resolveActivity(i, 0) == null) i.setType("*/*");
        Intent c = Intent.createChooser(i, "\u0634\u0627\u0631\u0643 \u0627\u0644\u0644\u0639\u0628\u0629");
        c.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        act.startActivity(c);
      } catch (Throwable t) {}
    }});
  }

  // ---------- زراير التواصل: بتفتح التطبيق نفسه، من غير أي تفاصيل ----------
  @android.webkit.JavascriptInterface public void contact(final String kind) {
    act.runOnUiThread(new Runnable() { public void run() {
      String pkg = "whatsapp".equals(kind) ? "com.whatsapp" : "com.google.android.gm";
      String store = "whatsapp".equals(kind) ? "com.whatsapp" : "com.google.android.gm";
      try {
        Intent i = act.getPackageManager().getLaunchIntentForPackage(pkg);
        if (i == null) {
          i = new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + store));
        }
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        act.startActivity(i);
      } catch (Throwable t) {
        try {
          Intent w = new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=" + store));
          w.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
          act.startActivity(w);
        } catch (Throwable t2) {}
      }
    }});
  }

  // ---------- الاهتزاز ----------
  @android.webkit.JavascriptInterface public void vibrate(final int ms) {
    act.runOnUiThread(new Runnable() { public void run() {
      try { android.os.Vibrator v = vib(); if (v != null && v.hasVibrator()) v.vibrate(Math.max(8, Math.min(400, ms))); } catch (Throwable t) {}
    }});
  }
}

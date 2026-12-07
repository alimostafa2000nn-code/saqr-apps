package com.saqr.maydan;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.IBinder;
import android.os.PowerManager;

/**
 * خدمة أمامية بتفضل شغالة طول ما فيه غرفة لعب جماعي.
 *
 * ليه؟ من غيرها أندرويد بيجمّد التطبيق (والويب فيو معاه) أول ما الشاشة تقفل أو
 * تيجي مكالمة، والصوت بيقف. الخدمة دي + PARTIAL_WAKE_LOCK + إننا منعملش
 * wv.onPause() وقت الغرفة = الصوت بيفضل ماشي والتطبيق في الخلفية.
 *
 * النوع microphone لازم يتعلن في المانيفست مع إذن FOREGROUND_SERVICE_MICROPHONE
 * (أندرويد ١٤+). الإشعار ثابت ومش بيتشال غير لما الغرفة تقفل.
 */
public class RoomService extends Service {
  private static final String CH = "maydan_room";
  private static final int NOTE_ID = 4711;
  private PowerManager.WakeLock lock;

  /** true طول ما الخدمة شغالة — MainActivity بيقراها عشان يعرف يعمل pause للويب فيو ولا لأ. */
  public static volatile boolean running = false;

  public static void start(Context c) {
    try {
      Intent i = new Intent(c, RoomService.class);
      if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i);
      else c.startService(i);
    } catch (Throwable t) { }
  }

  public static void stop(Context c) {
    try { c.stopService(new Intent(c, RoomService.class)); } catch (Throwable t) { }
  }

  @Override public void onCreate() {
    super.onCreate();
    running = true;
    try {
      PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
      if (pm != null) {
        lock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "maydan:room");
        lock.setReferenceCounted(false);
        lock.acquire();
      }
    } catch (Throwable t) { }
  }

  @Override public int onStartCommand(Intent intent, int flags, int startId) {
    Notification n = buildNotification();
    try {
      if (Build.VERSION.SDK_INT >= 29) {
        startForeground(NOTE_ID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE);
      } else {
        startForeground(NOTE_ID, n);
      }
    } catch (Throwable t) {
      try { startForeground(NOTE_ID, n); } catch (Throwable t2) { }
    }
    return START_NOT_STICKY;
  }

  private Notification buildNotification() {
    NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
    if (Build.VERSION.SDK_INT >= 26 && nm != null) {
      try {
        NotificationChannel ch = new NotificationChannel(CH, "اللعب الجماعي", NotificationManager.IMPORTANCE_LOW);
        ch.setShowBadge(false);
        nm.createNotificationChannel(ch);
      } catch (Throwable t) { }
    }
    Notification.Builder b = (Build.VERSION.SDK_INT >= 26)
        ? new Notification.Builder(this, CH)
        : new Notification.Builder(this);
    b.setContentTitle("حرب صقر — غرفة شغالة")
        .setContentText("الصوت شغال مع اللي في الغرفة")
        .setSmallIcon(android.R.drawable.ic_btn_speak_now)
        .setOngoing(true)
        .setShowWhen(false);
    try {
      Intent open = new Intent(this, MainActivity.class);
      open.setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_NEW_TASK);
      int fl = (Build.VERSION.SDK_INT >= 23) ? PendingIntent.FLAG_IMMUTABLE : 0;
      b.setContentIntent(PendingIntent.getActivity(this, 0, open, fl));
    } catch (Throwable t) { }
    return b.build();
  }

  @Override public void onDestroy() {
    running = false;
    try { if (lock != null && lock.isHeld()) lock.release(); } catch (Throwable t) { }
    try { stopForeground(true); } catch (Throwable t) { }
    super.onDestroy();
  }

  @Override public IBinder onBind(Intent i) { return null; }
}

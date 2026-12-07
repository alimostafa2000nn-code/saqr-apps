package com.saqr.maydan;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebView;
import android.webkit.WebChromeClient;
import android.webkit.PermissionRequest;
import android.Manifest;
import android.content.pm.PackageManager;
import android.webkit.WebViewClient;
import android.webkit.WebSettings;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.view.View;
import android.view.WindowManager;
import android.graphics.Color;
import android.content.res.AssetManager;
import android.net.Uri;
import java.io.IOException;
import java.io.InputStream;

public class MainActivity extends Activity {
  private WebView wv;
  private NetPump pump = new NetPump();
  private PermissionRequest pendingAudio;
  private boolean roomActive = false;   // فيه غرفة لعب جماعي شغالة؟

  public NetPump pump() { return pump; }

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    wv = new WebView(this);
    WebSettings s = wv.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setDatabaseEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(true);
    s.setAllowContentAccess(true);
    s.setCacheMode(WebSettings.LOAD_NO_CACHE);
    s.setTextZoom(100);
    wv.addJavascriptInterface(new Bridge(this), "Android");
    // الميكروفون جوّه الصفحة: WebView بيرفض getUserMedia افتراضيًا لحد ما
    // التطبيق يسمح بنفسه. من غير البلوك ده، زرار «تكلم» بيفضل ساكت.
    wv.setWebChromeClient(new WebChromeClient() {
      @Override public void onPermissionRequest(final PermissionRequest req) {
        runOnUiThread(new Runnable() { public void run() {
          try {
            boolean audio = false;
            for (String r : req.getResources()) if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r)) audio = true;
            if (!audio) { req.deny(); return; }
            if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
              req.grant(new String[]{ PermissionRequest.RESOURCE_AUDIO_CAPTURE });
            } else {
              pendingAudio = req;
              requestPermissions(new String[]{ Manifest.permission.RECORD_AUDIO }, 71);
            }
          } catch (Throwable t) { try { req.deny(); } catch (Throwable t2) {} }
        }});
      }
    });
    wv.setBackgroundColor(Color.BLACK);
    wv.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
        return serve(req.getUrl());
      }
      @Override public WebResourceResponse shouldInterceptRequest(WebView view, String url) {
        return serve(Uri.parse(url));
      }
    });
    setContentView(wv);
    wv.loadUrl("https://appassets.local/index.html");
    immersive();
    askMic();
  }

  private WebResourceResponse serve(Uri u) {
    if (u == null) return null;
    String host = u.getHost();
    if (host == null || !"appassets.local".equals(host)) return null;
    String path = u.getPath();
    if (path == null || path.length() == 0 || "/".equals(path)) path = "/index.html";
    if (path.startsWith("/")) path = path.substring(1);
    if (path.contains("..")) return null;
    try {
      AssetManager am = getAssets();
      InputStream in = am.open(path);
      return new WebResourceResponse(mime(path), "UTF-8", in);
    } catch (IOException e) {
      return new WebResourceResponse("text/plain", "UTF-8",
          new java.io.ByteArrayInputStream("not found".getBytes()));
    }
  }

  private String mime(String p) {
    if (p.endsWith(".html")) return "text/html";
    if (p.endsWith(".js")) return "application/javascript";
    if (p.endsWith(".json")) return "application/json";
    if (p.endsWith(".glb")) return "model/gltf-binary";
    if (p.endsWith(".gltf")) return "model/gltf+json";
    if (p.endsWith(".png")) return "image/png";
    if (p.endsWith(".jpg") || p.endsWith(".jpeg")) return "image/jpeg";
    if (p.endsWith(".webp")) return "image/webp";
    if (p.endsWith(".ogg")) return "audio/ogg";
    if (p.endsWith(".mp3")) return "audio/mpeg";
    if (p.endsWith(".wav")) return "audio/wav";
    if (p.endsWith(".css")) return "text/css";
    if (p.endsWith(".svg")) return "image/svg+xml";
    return "application/octet-stream";
  }

  private void immersive() {
    View d = getWindow().getDecorView();
    d.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE
        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
        | View.SYSTEM_UI_FLAG_FULLSCREEN
        | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
  }

  /** طلب إذن الميكروفون — مرة واحدة، وبعدها النظام بيفضل فاكره. */
  public void askMic() {
    try {
      if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
        requestPermissions(new String[]{ Manifest.permission.RECORD_AUDIO }, 71);
      }
    } catch (Throwable t) { }
  }

  @Override public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
    super.onRequestPermissionsResult(code, perms, res);
    if (code != 71) return;
    boolean ok = res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED;
    if (pendingAudio != null) {
      try {
        if (ok) pendingAudio.grant(new String[]{ PermissionRequest.RESOURCE_AUDIO_CAPTURE });
        else pendingAudio.deny();
      } catch (Throwable t) { }
      pendingAudio = null;
    }
  }

  @Override protected void onDestroy() {
    try { pump.stop(); } catch (Throwable t) { }
    try { RoomService.stop(this); } catch (Throwable t) { }
    super.onDestroy();
  }

  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) immersive(); }
  @Override public void onBackPressed() { }
  /** وقت الغرفة: الخدمة الأمامية بتشتغل، والويب فيو مبيتعملوش pause عشان الصوت ما يقفش. */
  public void setRoomActive(final boolean on) {
    roomActive = on;
    runOnUiThread(new Runnable() { public void run() {
      try {
        if (on) {
          RoomService.start(MainActivity.this);
          if (android.os.Build.VERSION.SDK_INT >= 33 &&
              checkSelfPermission("android.permission.POST_NOTIFICATIONS") != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{ "android.permission.POST_NOTIFICATIONS" }, 72);
          }
        } else {
          RoomService.stop(MainActivity.this);
        }
      } catch (Throwable t) { }
    }});
  }

  @Override protected void onPause() {
    super.onPause();
    // لو فيه غرفة بنسيب الويب فيو شغال — من غيره الصوت بيتقطع أول ما الشاشة تقفل.
    if (!roomActive && wv != null) wv.onPause();
  }

  @Override protected void onResume() {
    super.onResume();
    if (wv != null) {
      try { wv.onResume(); } catch (Throwable t) { }
      try { wv.evaluateJavascript("try{window.dispatchEvent(new Event('maydan_resume'))}catch(e){}", null); } catch (Throwable t) { }
    }
  }
}

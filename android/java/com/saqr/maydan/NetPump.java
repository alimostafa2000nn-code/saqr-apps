package com.saqr.maydan;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.NetworkInterface;
import java.net.ServerSocket;
import java.net.Socket;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Enumeration;
import java.util.List;
import java.util.Map;
import java.util.Queue;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedQueue;

/**
 * NetPump — مواسير الشبكة المحلية للعبة «ميدان صقر».
 *
 * ليه الملف ده موجود: صفحة اللعبة جوّه WebView مش بتقدر تفتح بورت (مفيش سيرفر
 * في الجافاسكريبت). الجهاز اللي بيعمل «استضافة» لازم يفتح بورت TCP — وده اللي
 * بيعمله الملف ده. البروتوكول نفسه (الغرفة، اللاعبين، الصوت) كله في JS
 * (src/net/room.js)، والملف ده مجرد نقل: سطر JSON لكل رسالة.
 *
 * مستقل عن أندرويد (java.net بس) عشان يتجمّع ويتختبر لوحده على JVM عادي.
 *
 * للجافاسكريبت (من Bridge):
 *   host(port) -> البورت اللي فتح فعلاً، أو -1
 *   join(ip, port) -> true/false
 *   sendAll(line) / sendTo(id, line) / recv() / stop() / localIp()
 */
public class NetPump {

  private static final int MAX_LINE = 16384;
  private static final int MAX_EVENTS_PER_RECV = 200;

  private final Queue<String> events = new ConcurrentLinkedQueue<String>();
  private final Map<Integer, Conn> conns = new ConcurrentHashMap<Integer, Conn>();
  private ServerSocket server;
  private Socket solo;               // وضع العميل: سوكت واحدة للسيرفر
  private volatile boolean running = false;
  private int nextId = 1;

  /* ------------------------------------------------------------------ */
  private final class Conn {
    final int id;
    final Socket sock;
    final OutputStream out;
    volatile boolean open = true;

    Conn(int id, Socket s) throws IOException {
      this.id = id;
      this.sock = s;
      try { s.setTcpNoDelay(true); } catch (Throwable t) { }
      this.out = s.getOutputStream();
    }

    void send(String line) {
      if (!open) return;
      try {
        synchronized (this) { out.write(line.getBytes("UTF-8")); out.flush(); }
      } catch (Throwable t) { close(); }
    }

    void close() {
      if (!open) return;
      open = false;
      try { sock.close(); } catch (Throwable t) { }
      conns.remove(id);
      push("{\"ev\":\"close\",\"id\":" + id + "}");
    }

    void readLoop() {
      try {
        BufferedReader r = new BufferedReader(new InputStreamReader(sock.getInputStream(), "UTF-8"));
        StringBuilder sb = new StringBuilder();
        int c;
        while (open && (c = r.read()) != -1) {
          if (c == '\n') {
            String line = sb.toString();
            sb.setLength(0);
            if (line.length() > 0) push("{\"ev\":\"msg\",\"id\":" + id + ",\"data\":\"" + esc(line) + "\"}");
          } else if (c != '\r') {
            if (sb.length() < MAX_LINE) sb.append((char) c);
            else sb.setLength(0);       // سطر تالف أطول من الحد: يتجاهل
          }
        }
      } catch (Throwable t) {
        // الاتصال اتقطع
      } finally {
        close();
      }
    }
  }

  /* ------------------------------------------------------------------ */
  private void push(String json) {
    if (events.size() > 4000) events.poll();   // الصفحة مش بتقرأ؟ منكدّسش للانفجار
    events.add(json);
  }

  private static String esc(String s) {
    StringBuilder b = new StringBuilder(s.length() + 16);
    for (int i = 0; i < s.length(); i++) {
      char c = s.charAt(i);
      switch (c) {
        case '"': b.append("\\\""); break;
        case '\\': b.append("\\\\"); break;
        case '\n': b.append("\\n"); break;
        case '\r': b.append("\\r"); break;
        case '\t': b.append("\\t"); break;
        default:
          if (c < 0x20) b.append(String.format("\\u%04x", (int) c));
          else b.append(c);
      }
    }
    return b.toString();
  }

  /* ------------------------------------------------------------------ */
  /** فتح غرفة على الشبكة المحلية. بيرجّع البورت اللي اشتغل، أو -1. */
  public synchronized int host(int port) {
    stop();
    int want = port > 0 ? port : 7777;
    for (int i = 0; i < 12; i++) {
      int p = want + i;
      try {
        ServerSocket ss = new ServerSocket();
        ss.setReuseAddress(true);
        ss.bind(new java.net.InetSocketAddress(p), 8);
        server = ss;
        running = true;
        Thread t = new Thread(new Runnable() {
          public void run() {
            while (running && server != null && !server.isClosed()) {
              try {
                Socket s = server.accept();
                final Conn c = new Conn(nextId++, s);
                conns.put(c.id, c);
                push("{\"ev\":\"open\",\"id\":" + c.id + "}");
                Thread rt = new Thread(new Runnable() { public void run() { c.readLoop(); } });
                rt.setDaemon(true);
                rt.start();
              } catch (Throwable e) {
                if (running) push("{\"ev\":\"err\",\"m\":\"accept\"}");
                break;
              }
            }
          }
        });
        t.setDaemon(true);
        t.start();
        return p;
      } catch (Throwable e) {
        // البورت مشغول: نجرب اللي بعده
      }
    }
    return -1;
  }

  /** الاتصال بغرفة. بيرجّع true لو الاتصال نجح. */
  public synchronized boolean join(String ip, int port) {
    stop();
    try {
      Socket s = new Socket();
      s.setTcpNoDelay(true);
      s.connect(new java.net.InetSocketAddress(ip, port > 0 ? port : 7777), 4000);
      solo = s;
      running = true;
      final Conn c = new Conn(0, s);
      conns.put(0, c);
      push("{\"ev\":\"open\",\"id\":0}");
      Thread rt = new Thread(new Runnable() { public void run() { c.readLoop(); } });
      rt.setDaemon(true);
      rt.start();
      return true;
    } catch (Throwable e) {
      push("{\"ev\":\"err\",\"m\":\"connect\"}");
      return false;
    }
  }

  /** الهوست بيبعت للكل، والعميل بيبعت للسيرفر. */
  public void sendAll(String line) {
    if (line == null) return;
    String msg = line.endsWith("\n") ? line : line + "\n";
    if (solo != null) {
      Conn c = conns.get(0);
      if (c != null) c.send(msg);
      return;
    }
    for (Conn c : conns.values()) c.send(msg);
  }

  public void sendTo(int id, String line) {
    if (line == null) return;
    String msg = line.endsWith("\n") ? line : line + "\n";
    Conn c = conns.get(id);
    if (c != null) c.send(msg);
  }

  /** الأحداث المتراكمة كـJSON array. الصفحة بتناديها كل فريم. */
  public String recv() {
    if (events.isEmpty()) return "";
    List<String> batch = new ArrayList<String>();
    String e;
    while (batch.size() < MAX_EVENTS_PER_RECV && (e = events.poll()) != null) batch.add(e);
    StringBuilder b = new StringBuilder(batch.size() * 96 + 2);
    b.append('[');
    for (int i = 0; i < batch.size(); i++) {
      if (i > 0) b.append(',');
      b.append(batch.get(i));
    }
    b.append(']');
    return b.toString();
  }

  public synchronized void stop() {
    running = false;
    for (Conn c : new ArrayList<Conn>(conns.values())) c.close();
    conns.clear();
    try { if (server != null) server.close(); } catch (Throwable t) { }
    server = null;
    try { if (solo != null) solo.close(); } catch (Throwable t) { }
    solo = null;
  }

  public boolean isRunning() { return running; }
  public int connCount() { return conns.size(); }

  /** عنوان الجهاز على الشبكة المحلية (هوت سبوت / واي فاي). */
  public String localIp() {
    try {
      Enumeration<NetworkInterface> ifs = NetworkInterface.getNetworkInterfaces();
      String best = "";
      while (ifs.hasMoreElements()) {
        NetworkInterface ni = ifs.nextElement();
        if (!ni.isUp() || ni.isLoopback()) continue;
        String n = ni.getName() == null ? "" : ni.getName();
        if (n.startsWith("rmnet") || n.startsWith("ccmni") || n.startsWith("pdp")) continue;  // داتا الموبايل
        Enumeration<InetAddress> as = ni.getInetAddresses();
        while (as.hasMoreElements()) {
          InetAddress a = as.nextElement();
          if (!(a instanceof Inet4Address)) continue;
          if (a.isLoopbackAddress()) continue;
          String ip = a.getHostAddress();
          if (ip.startsWith("192.168.43.")) return ip;    // هوت سبوت أندرويد الافتراضي
          if (best.length() == 0) best = ip;
        }
      }
      return best;
    } catch (Throwable t) {
      return "";
    }
  }
}

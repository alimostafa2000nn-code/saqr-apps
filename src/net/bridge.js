/* =============================================================================
   bridge.js — ناقل الاتصال (transport) للغرفة

   الغرفة نفسها (room.js) مبتعرفش إحنا شغالين على إيه. كل ناقل لازم يوفّر:
     startHost(port) -> Promise<{port}|{err}>     (host بس)
     join(ip, port)  -> Promise<{ok}|{err}>       (client بس)
     send(str)          host: للكل · client: للسيرفر
     sendTo(id, str)    host بس
     close()
     onEvent(fn)        fn({ev:'open'|'msg'|'close'|'err', id, data})
     ip() -> string     عنوان الجهاز على الشبكة المحلية
     kind -> 'native' | 'loop' | 'none'

   الموجود هنا:
   • nativeBridge — جسر التطبيق (Java NetPump). السيرفر جوّه الـAPK.
   • loopBridge   — نفس البروتوكول على BroadcastChannel بين تابات/صفحات نفس المتصفح.
                    مش للّعب الحقيقي: للتجربة والاختبار الآلي بلاعبين اتنين.
   ============================================================================= */

export function hasNative() {
  try {
    return typeof window !== 'undefined' && !!window.Android &&
      typeof window.Android.netHost === 'function';
  } catch (e) { return false; }
}

/* ------------------------------------------------------------------ */
/* native: Java بيعمل السيرفر/السوكت، والصفحة بتسأله كل فريم           */
/* ------------------------------------------------------------------ */
export function nativeBridge() {
  const A = window.Android;
  let handler = () => {};
  let closed = false;

  function poll() {
    if (closed) return;
    let raw = '';
    try { raw = A.netRecv() || ''; } catch (e) { raw = ''; }
    if (raw) {
      let list = null;
      try { list = JSON.parse(raw); } catch (e) { list = null; }
      if (Array.isArray(list)) for (const ev of list) handler(ev);
    }
    setTimeout(poll, 16);
  }

  return {
    kind: 'native',
    onEvent(fn) { handler = fn || (() => {}); if (!closed) setTimeout(poll, 16); },
    ip() { try { return String(A.netIp() || ''); } catch (e) { return ''; } },
    startHost(port) {
      return new Promise(resolve => {
        let r = -1;
        try { r = A.netHost(port | 0) | 0; } catch (e) { r = -1; }
        resolve(r > 0 ? { port: r } : { err: 'listen' });
      });
    },
    join(ip, port) {
      return new Promise(resolve => {
        let ok = false;
        try { ok = !!A.netJoin(String(ip), port | 0); } catch (e) { ok = false; }
        resolve(ok ? { ok: true } : { err: 'connect' });
      });
    },
    send(str) { try { A.netSend(String(str)); } catch (e) {} },
    sendTo(id, str) { try { A.netSendTo(id | 0, String(str)); } catch (e) {} },
    close() { closed = true; try { A.netStop(); } catch (e) {} },
    /* الاكتشاف التلقائي (UDP) — على الموبايل بس */
    announce(port) { try { A.netAnnounce(port | 0); } catch (e) {} },
    stopAnnounce() { try { A.netStopAnnounce(); } catch (e) {} },
    discover() { try { A.netDiscover(); } catch (e) {} },
    found() { try { return String(A.netFound() || ''); } catch (e) { return ''; } },
  };
}

/* ------------------------------------------------------------------ */
/* loop: BroadcastChannel — بيت، للتجربة بلاعبين على نفس المتصفح       */
/* ------------------------------------------------------------------ */
export function loopBridge(role, roomName) {
  const CH = 'maydan-lan-' + (roomName || 'room');
  const ch = new BroadcastChannel(CH);
  let handler = () => {};
  let closed = false;
  const cid = 'c' + Math.random().toString(36).slice(2, 8);

  if (role === 'host') {
    let next = 1;
    const ids = new Map();          // cid -> id
    ch.onmessage = e => {
      const m = e.data || {};
      if (m.k === 'join' && !ids.has(m.cid)) {
        const id = next++;
        ids.set(m.cid, id);
        handler({ ev: 'open', id });
      } else if (m.k === 'c2h' && ids.has(m.cid)) {
        handler({ ev: 'msg', id: ids.get(m.cid), data: m.d });
      } else if (m.k === 'bye' && ids.has(m.cid)) {
        const id = ids.get(m.cid);
        ids.delete(m.cid);
        handler({ ev: 'close', id });
      }
    };
    return {
      kind: 'loop',
      onEvent(fn) { handler = fn || (() => {}); },
      ip() { return '127.0.0.1'; },
      startHost(port) { return Promise.resolve({ port: port | 0 || 7777 }); },
      join() { return Promise.resolve({ err: 'host-only' }); },
      send(str) { if (!closed) ch.postMessage({ k: 'h2a', d: str }); },
      sendTo(id, str) {
        for (const [c, i] of ids) if (i === id) ch.postMessage({ k: 'h2c', cid: c, d: str });
      },
      close() { closed = true; try { ch.close(); } catch (e) {} },
      announce() {}, stopAnnounce() {}, discover() {}, found() { return ''; },
    };
  }

  // client
  let opened = false;
  ch.onmessage = e => {
    const m = e.data || {};
    if (m.k === 'h2c' && m.cid === cid) { if (!opened) { opened = true; handler({ ev: 'open', id: 0 }); } handler({ ev: 'msg', id: 0, data: m.d }); }
    else if (m.k === 'h2a') { if (!opened) { opened = true; handler({ ev: 'open', id: 0 }); } handler({ ev: 'msg', id: 0, data: m.d }); }
  };
  return {
    kind: 'loop',
    onEvent(fn) { handler = fn || (() => {}); },
    ip() { return '127.0.0.1'; },
    startHost() { return Promise.resolve({ err: 'client-only' }); },
    join() {
      return new Promise(resolve => {
        ch.postMessage({ k: 'join', cid });
        setTimeout(() => resolve({ ok: true }), 30);
      });
    },
    send(str) { if (!closed) ch.postMessage({ k: 'c2h', cid, d: str }); },
    sendTo() {},
    close() { closed = true; try { ch.postMessage({ k: 'bye', cid }); ch.close(); } catch (e) {} },
    announce() {}, stopAnnounce() {}, discover() {}, found() { return ''; },
  };
}

/* ------------------------------------------------------------------ */
export function autoBridge(role, opts) {
  if (hasNative()) return nativeBridge();
  if (typeof BroadcastChannel !== 'undefined') return loopBridge(role, (opts && opts.room) || 'room');
  return null;
}

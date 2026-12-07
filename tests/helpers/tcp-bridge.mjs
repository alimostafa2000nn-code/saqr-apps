/* tcp-bridge.mjs — نفس ناقل الجسر اللي في التطبيق (NetPump.java) بس على Node.
   بيستخدم سوكت TCP حقيقي عشان الغرفة تتختبر من غير متصفح ومن غير أندرويد.
   نفس الواجهة اللي src/net/room.js بيتوقعها. */
import net from 'node:net';

function makeHandler() {
  let fn = () => {};
  return { set: f => { fn = f || (() => {}); }, call: ev => { try { fn(ev); } catch (e) { if (process.env.NET_DEBUG) console.error('[bridge] handler error:', e && e.message); } } };
}

/* ---------------- HOST ---------------- */
export function tcpHost(port = 0) {
  const h = makeHandler();
  const conns = new Map();
  const ids = new Map();        // socket -> id
  let nextId = 1;
  let bound = 0;

  const srv = net.createServer(sock => {
    const id = nextId++;
    conns.set(id, sock);
    ids.set(sock, id);
    sock.setNoDelay(true);
    h.call({ ev: 'open', id });
    let buf = '';
    sock.setEncoding('utf8');
    sock.on('data', chunk => {
      if (process.env.NET_DEBUG) console.error('[bridge] host data', JSON.stringify(String(chunk).slice(0, 60)));
      buf += chunk;
      let i;
      while ((i = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, i);
        buf = buf.slice(i + 1);
        if (line) h.call({ ev: 'msg', id, data: line });
      }
      if (buf.length > 65536) buf = '';
    });
    const bye = () => {
      if (!conns.has(id)) return;
      conns.delete(id);
      ids.delete(sock);
      h.call({ ev: 'close', id });
    };
    sock.on('close', bye);
    sock.on('error', () => {});
  });

  return {
    kind: 'tcp',
    onEvent(fn) { h.set(fn); },
    ip() { return '127.0.0.1'; },
    listen(p) {
      return new Promise((res, rej) => {
        srv.once('error', rej);
        srv.listen(p || 0, '127.0.0.1', () => { bound = srv.address().port; res(bound); });
      });
    },
    startHost(p) { return this.listen(p).then(port => ({ port })); },
    join() { return Promise.resolve({ err: 'host-only' }); },
    send(line) {
      const msg = line.endsWith('\n') ? line : line + '\n';
      for (const s of conns.values()) { try { s.write(msg); } catch (e) {} }
    },
    sendTo(id, line) {
      const s = conns.get(id);
      if (s) { try { s.write(line.endsWith('\n') ? line : line + '\n'); } catch (e) {} }
    },
    /* للاختبار: قطع اتصال لاعب من ناحية السيرفر */
    kill(id) { const s = conns.get(id); if (s) s.destroy(); },
    connCount() { return conns.size; },
    close() { for (const s of conns.values()) { try { s.destroy(); } catch (e) {} } conns.clear(); try { srv.close(); } catch (e) {} },
  };
}

/* ---------------- CLIENT ---------------- */
export function tcpClient() {
  const h = makeHandler();
  let sock = null;
  let open = false;

  return {
    kind: 'tcp',
    onEvent(fn) { h.set(fn); },
    ip() { return ''; },
    startHost() { return Promise.resolve({ err: 'client-only' }); },
    join(ip, port) {
      return new Promise(resolve => {
        sock = net.connect({ host: ip, port: port | 0 }, () => {
          open = true;
          h.call({ ev: 'open', id: 0 });
          resolve({ ok: true });
        });
        sock.setNoDelay(true);
        sock.setEncoding('utf8');
        let buf = '';
        sock.on('data', chunk => {
          if (process.env.NET_DEBUG) console.error('[bridge] client data', JSON.stringify(String(chunk).slice(0, 60)));
          buf += chunk;
          let i;
          while ((i = buf.indexOf('\n')) >= 0) {
            const line = buf.slice(0, i);
            buf = buf.slice(i + 1);
            if (line) h.call({ ev: 'msg', id: 0, data: line });
          }
          if (buf.length > 65536) buf = '';
        });
        sock.on('error', () => { if (!open) resolve({ err: 'connect' }); });
        sock.on('close', () => { if (open) { open = false; h.call({ ev: 'close', id: 0 }); } });
        setTimeout(() => { if (!open) resolve({ err: 'connect' }); }, 3000);
      });
    },
    send(line) { if (sock && open) { try { sock.write(line.endsWith('\n') ? line : line + '\n'); } catch (e) {} } },
    sendTo() {},
    /* قطع الاتصال من ناحية اللاعب */
    drop() { if (sock) sock.destroy(); open = false; },
    close() { open = false; if (sock) { try { sock.destroy(); } catch (e) {} } },
  };
}

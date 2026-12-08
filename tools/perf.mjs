#!/usr/bin/env node
/* tools/perf.mjs — قياس زمن الوصول لماتش + الفريم ريت، على 4G مصطنع (Lighthouse mobile).
   السبب: علي طلب «السرعة حلوة ما يعلقش» — الهدف < ١٥ ثانية على 4G. الأرقام لازم تتقاس
   مش تتخمّن. الأداة بتطبع: البايتات المنقولة، عدد الـreload، أول رسم، جاهزية الـAPI،
   الماتش قابل للعب، وفريم ريت لمدة --fps ثانية جوّه الماتش.

   التشغيل:
     node tools/perf.mjs --map map_arena_saqr
     node tools/perf.mjs --map map_arena_saqr --nothrottle
   باراميترات:
     --map        الخريطة (افتراضي map_arena_saqr — الافتراضية في اللعبة)
     --fps        ثواني قياس الفريم ريت (افتراضي 10)
     --cap        سقف انتظار الجاهزية بالثواني (افتراضي 180)
     --nothrottle يقيس من غير تحديد شبكة (خط أساس)
     --size       WxH (افتراضي 640x360 — نفس سقف أداة التصوير)
     --json       يطبع JSON على الآخر
*/
import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'www');
const A = process.argv.slice(2);
const arg = (k, d) => { const i = A.indexOf('--' + k); return i >= 0 && A[i + 1] && !A[i + 1].startsWith('--') ? A[i + 1] : d; };
const has = (k) => A.includes('--' + k);
const MAP = arg('map', 'map_arena_saqr');
const FPS_SEC = +arg('fps', 10) || 10;
const CAP = +arg('cap', 180) || 180;
const [W, H] = arg('size', '640x360').split('x').map(n => +n || 0);
const THROTTLE = !has('nothrottle');

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream',
  '.wav': 'audio/wav', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.hdr': 'application/octet-stream', '.ktx2': 'application/octet-stream',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };
const PORT = 8131 + Math.floor(Math.random() * 200);
const srv = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  fs.readFile(path.join(root, u), (e, d) => { if (e) { r.writeHead(404); r.end('x'); return; }
    r.writeHead(200, { 'content-type': TYPES[path.extname(u)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(d); }); });
await new Promise(r => srv.listen(PORT, r));
const sleep = ms => new Promise(r => setTimeout(r, ms));

const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 300000,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
    '--window-size=' + W + ',' + H, '--js-flags=--max-old-space-size=1024', '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding', '--disable-features=CalculateNativeWinOcclusion', '--mute-audio', '--hide-scrollbars'] });
const out = { map: MAP, throttle: THROTTLE, size: W + 'x' + H };
const t0 = Date.now(); const ms = () => Date.now() - t0;
let bytes = 0, reqs = 0, navs = 0, loads = 0; const navUrls = [];
const reqLog = [], meta = {}, memSamples = [];   /* جرد الطلبات + ذاكرة الـrenderer */
try {
  const p = await b.newPage();
  await p.setViewport({ width: W, height: H, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  await p.evaluateOnNewDocument(() => { try {
    localStorage.setItem('maydan_firstrun_v1', JSON.stringify({ done: true, step: 99 }));
    localStorage.setItem('maydan_tutorial_v1', JSON.stringify({ done: true, at: 99 }));
    localStorage.setItem('maydan_view', 'tps');
  } catch (e) {} });

  const cdp = await p.createCDPSession();
  await cdp.send('Network.enable');
  if (THROTTLE) {
    /* Lighthouse mobile 4G: 9 Mbps نزول · 1.5 Mbps طلوع · 170ms RTT */
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 170,
      downloadThroughput: 9 * 1024 * 1024 / 8, uploadThroughput: 1.5 * 1024 * 1024 / 8, connectionType: 'cellular4g' });
  }
  bytes = 0; reqs = 0; navs = 0; loads = 0;
  cdp.on('Network.responseReceived', e => { try { meta[e.requestId] = { url: e.response.url, type: e.type, mime: e.response.mimeType, status: e.response.status }; } catch (x) {} });
  try { await cdp.send('Page.enable'); cdp.on('Page.loadEventFired', () => { loads++; }); } catch (e) {}
  cdp.on('Network.loadingFinished', e => { const n = e.encodedDataLength || 0; bytes += n; reqs++;
    const m = meta[e.requestId] || {}; const u = m.url || '?';
    /* ٩٩٨: blob:/data: مش طلبات شبكة — مفيش RTT. عدّهم كان بيضخّم العدد (١٨٣ طلب وهمي). */
    if (u.startsWith('blob:') || u.startsWith('data:')) { reqLog.push({ url: u.slice(0, 40), type: 'local', mime: m.mime || '', status: m.status || 0, bytes: 0, t: ms() }); return; }
    reqLog.push({ url: u, type: m.type || '?', mime: m.mime || '', status: m.status || 0, bytes: n, t: ms() }); });
  p.on('framenavigated', f => { if (f === p.mainFrame()) { navs++; navUrls.push(f.url().slice(0, 90)); } });
  p.on('pageerror', e => { out.pageerror = String(e).slice(0, 200); });


  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded', timeout: 90000 });
  out.t_domcontentloaded_ms = ms();

  /* أول رسم */
  let paint = null;
  for (let i = 0; i < 40 && !paint; i++) {
    try { paint = await p.evaluate(() => { const e = performance.getEntriesByType('paint'); return e.length ? Math.round(e[e.length - 1].startTime) : null; }); } catch (x) {}
    if (!paint) await sleep(250);
  }
  out.t_first_paint_ms = paint;

  /* جاهزية الـAPI */
  let apiOk = false, lastP = 0;
  let memOn = false; try { await cdp.send('Performance.enable'); memOn = true; } catch (e) {}
  const sampleMem = async (tag) => { if (!memOn) return; try {
    const m = await cdp.send('Performance.getMetrics');
    const g = k => { const f = m.metrics.find(x => x.name === k); return f ? f.value : null; };
    memSamples.push({ t: ms(), tag, heap: g('JSHeapUsedSize'), nodes: g('Nodes'), docs: g('Documents') });
  } catch (e) {} };
  const prog = async (ph) => { if (ms() - lastP >= 5000) { lastP = ms(); console.log('  [' + (ms() / 1000).toFixed(0) + 's] ' + ph + ' · ' + (bytes / 1048576).toFixed(1) + 'MB · ' + reqs + ' طلب · ' + navs + ' reload'); await sampleMem(ph); } };
  while (ms() < CAP * 1000 && !apiOk) {
    await prog('انتظار API');
    try { apiOk = await p.evaluate(() => typeof window.__START_MATCH === 'function'); } catch (x) {}
    if (!apiOk) await sleep(500);
  }
  out.t_api_ready_ms = apiOk ? ms() : null;
  out.bytes_at_api = bytes; await sampleMem('api');
  out.navigations_at_api = navs;
  if (!apiOk) throw new Error('__START_MATCH مش موجود بعد ' + CAP + ' ث');

  /* بدء الماتش + استقصاء لحد ما الخريطة تتحمّل والكانفس يرسم */
  await p.evaluate(async (m) => { try { await window.__START_MATCH(m, { players: 1, bots: 2 }); } catch (e) {} }, MAP);
  let playable = null;
  while (ms() < CAP * 1000 && !playable) {
    await prog('تحميل الماتش');
    try {
      playable = await p.evaluate((m) => {
        const g = window.__MAPLOADED || {};
        const c = document.querySelector('canvas');
        const ok = g.id === m && c && c.width >= 18 && c.height >= 18 && window.__PLAYER && window.__PLAYER.P;
        return ok ? { map: g.id, canvas: c.width + 'x' + c.height, x: +(window.__PLAYER.P.x).toFixed(1), z: +(window.__PLAYER.P.z).toFixed(1) } : null;
      }, MAP);
    } catch (x) {}
    if (!playable) await sleep(500);
  }
  out.t_playable_ms = playable ? ms() : null;
  out.playable = playable;
  out.bytes_total = bytes;
  out.requests = reqs;
  out.navigations = navs; out.nav_urls = navUrls; out.doc_loads = loads;
  try { out.nav_type = await p.evaluate(() => { const e = performance.getEntriesByType('navigation')[0]; return e ? e.type : null; }); } catch (x) {}

  /* فريم ريت جوّه الماتش */
  if (playable && FPS_SEC > 0) {
    await sleep(1500);
    const fpsr = await p.evaluate((sec) => new Promise(res => {
      const d = []; let last = performance.now(); const t0 = last;
      const f = () => { const n = performance.now(); d.push(n - last); last = n;
        if (n - t0 < sec * 1000) requestAnimationFrame(f);
        else { d.sort((a, b) => a - b); const q = k => d[Math.min(d.length - 1, Math.floor(d.length * k))];
          res({ frames: d.length, ms: Math.round(n - t0), fps: +(d.length / ((n - t0) / 1000)).toFixed(1),
            p50: +q(0.5).toFixed(1), p95: +q(0.95).toFixed(1), worst: +d[d.length - 1].toFixed(1) }); } };
      requestAnimationFrame(f);
    }), FPS_SEC);
    out.fps = fpsr;
    /* عدد الـdraw calls والمثلثات من renderer.info لو متاح */
    out.render_info = await p.evaluate(() => { try {
      const r = window.__T && window.__T.renderer; if (!r || !r.info) return null;
      return { calls: r.info.render.calls, tris: r.info.render.triangles, geoms: r.info.memory.geometries, texs: r.info.memory.textures };
    } catch (e) { return null; } });
  }
} catch (e) {
  out.error = String(e && e.message || e);
} finally {
  out.bytes_total = out.bytes_total || bytes; out.requests = out.requests || reqs;
  out.navigations = out.navigations || navs; out.nav_urls = out.nav_urls || navUrls; out.doc_loads = out.doc_loads == null ? loads : out.doc_loads;
  try { fs.writeFileSync('/tmp/requests.json', JSON.stringify({ map: MAP, t_api: out.t_api_ready_ms, t_playable: out.t_playable_ms, total_ms: ms(), mem: memSamples, reqs: reqLog }, null, 0)); out.req_log = reqLog.length; } catch (x) { out.req_dump_err = String(x && x.message || x); }
  await b.close().catch(() => {});
  srv.close();
}
const kb = n => (n / 1024).toFixed(0) + 'KB';
const mb = n => (n / 1048576).toFixed(1) + 'MB';
console.log('\n=== ' + MAP + (THROTTLE ? ' — 4G (9Mbps/1.5Mbps/170ms)' : ' — بدون تحديد') + ' — ' + W + 'x' + H + ' ===');
if (out.t_domcontentloaded_ms != null) console.log('DOMContentLoaded      ' + (out.t_domcontentloaded_ms / 1000).toFixed(1) + ' ث');
if (out.t_first_paint_ms != null) console.log('أول رسم               ' + (out.t_first_paint_ms / 1000).toFixed(1) + ' ث');
if (out.t_api_ready_ms != null) console.log('API جاهز              ' + (out.t_api_ready_ms / 1000).toFixed(1) + ' ث   (' + mb(out.bytes_at_api) + ' · ' + out.navigations_at_api + ' reload)');
if (out.t_playable_ms != null) console.log('الماتش قابل للعب      ' + (out.t_playable_ms / 1000).toFixed(1) + ' ث   ← الرقم اللي يهم علي');
if (out.mem_max) console.log('أقصى heap للـrenderer  ' + (out.mem_max / 1048576).toFixed(0) + 'MB · عيّنات: ' + JSON.stringify(out.mem.map(m => (m.tag || '') + '@' + (m.t / 1000).toFixed(0) + 's ' + (m.heap / 1048576).toFixed(0) + 'MB')));
console.log('تحميلات مستند حقيقية  ' + (out.doc_loads != null ? out.doc_loads : '?') + ' · نوع آخر تحميل: ' + (out.nav_type || '?') + ' · navigations: ' + (out.navigations || 0));
if (out.nav_urls) console.log('عناوين التنقل         ' + JSON.stringify(out.nav_urls));
console.log('المنقول كله           ' + mb(out.bytes_total || 0) + ' في ' + (out.requests || 0) + ' طلب · reload: ' + (out.navigations || 0));
if (out.fps) console.log('فريم ريت              ' + out.fps.fps + ' fps (' + out.fps.frames + ' فريم / ' + (out.fps.ms / 1000).toFixed(1) + ' ث) · p50 ' + out.fps.p50 + 'ms · p95 ' + out.fps.p95 + 'ms · أسوأ ' + out.fps.worst + 'ms');
if (out.render_info) console.log('الرندر                ' + out.render_info.calls + ' draw call · ' + out.render_info.tris.toLocaleString() + ' مثلث · ' + out.render_info.geoms + ' geom · ' + out.render_info.texs + ' tex');
if (out.error) console.log('خطأ                   ' + out.error);
if (out.req_dump_err) console.log('فشل كتابة الجرد       ' + out.req_dump_err);
if (out.req_log) console.log('جرد الطلبات            /tmp/requests.json (' + out.req_log + ' طلب)');
if (has('json')) console.log(JSON.stringify(out, null, 1));
process.exit(out.error ? 1 : 0);

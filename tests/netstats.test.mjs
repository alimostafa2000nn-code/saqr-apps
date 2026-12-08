// عدّادات القتل/الموت على الشبكة — node --test tests/netstats.test.mjs
// المطلوب (طلب علي): «جاب كام / مات كام» لازم يترفع للشبكة في اللعب الجماعي،
// والأرقام تطلع صح في شاشة النتيجة عند كل اللاعبين.
import test, { after } from 'node:test';
import assert from 'node:assert';
import { createHost, createClient } from '../src/net/room.js';
import { tcpHost, tcpClient } from './helpers/tcp-bridge.mjs';

after(() => setTimeout(() => process.exit(0), 200));
const wait = ms => new Promise(r => setTimeout(r, ms));

async function freePort() {
  const hb = tcpHost();
  const p = await hb.listen(0);
  hb.close();
  return p;
}

test('عدّادات لاعب ترفع من العميل للهوست وتنزل لكل اللاعبين', async () => {
  const hb = tcpHost();
  const hostEvents = [];
  const host = createHost({ bridge: hb, max: 10, name: 'المضيف', onEvent: e => hostEvents.push(e) });
  const port = (await host.start(await freePort())).port;
  assert.ok(port > 0, 'البورت اتفتح');

  const clientEvents = [];
  const cb = tcpClient();
  const client = createClient({ bridge: cb, onEvent: e => clientEvents.push(e) });
  const c = await client.connect('127.0.0.1', port, { name: 'لاعب ٢' });
  assert.ok(c.ok, 'العميل اتصل');
  await wait(250);

  /* العميل بيعلن عدّاده: ٣ قتلات / ١ موت */
  client.sendStats(3, 1, 0);
  await wait(250);
  const atHost = hostEvents.filter(e => e.type === 'stats').pop();
  assert.ok(atHost, 'الهوست استلم رسالة العدّادات');
  assert.equal(atHost.id, 1, 'رقم اللاعب صح');
  assert.equal(atHost.kills, 3, 'قتلات العميل وصلت ٣');
  assert.equal(atHost.deaths, 1, 'موت العميل وصل ١');
  assert.equal(atHost.by, 0, 'مين قتله وصل (الهوست = ٠)');

  /* الهوست بيعلن عدّاده: ٢ قتلات / ٤ موت — العميل لازم يشوفها */
  host.sendStats(2, 4, 1);
  await wait(250);
  const atClient = clientEvents.filter(e => e.type === 'stats').pop();
  assert.ok(atClient, 'العميل استلم عدّاد الهوست');
  assert.equal(atClient.id, 0, 'الهوست رقمه ٠');
  assert.equal(atClient.kills, 2, 'قتلات الهوست ٢');
  assert.equal(atClient.deaths, 4, 'موت الهوست ٤');

  /* الهوست بيحتفظ بالعدّاد جوه صف اللاعب */
  const row = host.players().find(p => p.id === 1);
  assert.ok(row && row.kills === 3 && row.deaths === 1, 'العدّاد متسجل عند الهوست');

  /* كل قتلة عند العميل بتوصل للهوست من غير ما تتلخبط */
  client.sendStats(4, 1, 0);
  await wait(200);
  const last = hostEvents.filter(e => e.type === 'stats').pop();
  assert.equal(last.kills, 4, 'العدّاد اتحدّث لـ٤');

  cb.close(); hb.close(); host.close();
});

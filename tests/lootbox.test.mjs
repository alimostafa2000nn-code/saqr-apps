// صناديق اللوت: الفتح والسحب — node tests/lootbox.test.mjs
// اتقاس في تشغيل حقيقي إن صندوق الخريطة كان بيفتح فاضي ومفيش حاجة بتتسحب منه،
// لأن عناصره في items والكود كان بيقرا bagItems/bag بس.
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
const LI = await import('../src/modules/lootinv.js');
const { openBox, takeBagItem, takeAllBag, count, addItem, INV } = LI;

let pass = 0, fail = 0;
const ok = (c, m) => { c ? (pass++, console.log('PASS', m)) : (fail++, console.log('FAIL', m)); };

const box = () => ({ kind: 'box', items: [{ id: 'bandage', n: 2 }, { id: 'energy', n: 1 }, { id: 'firstaid', n: 1 }],
  m: { position: { x: 0, y: 0, z: 0 } }, label: null });

/* ---- صندوق الخريطة (items) ---- */
LI.resetMatch();
let b = box();
ok(openBox(b) === 3, 'الصندوق بيفتح ومحتواه ٣ عناصر');
ok(takeBagItem(0) === 1, 'سحب أول عنصر من صندوق الخريطة نجح');
ok(count('bandage') === 2, 'الباندج دخل الشنطة (' + count('bandage') + ')');
ok(b.items.length === 2, 'العنصر اتشال من الصندوق (' + b.items.length + ' فاضل)');
ok(takeBagItem(0) === 1 && count('energy') === 1, 'سحب تاني عنصر (طاقة) نجح');
const got = takeAllBag();
ok(got === 1 && count('firstaid') === 1, '«خد الكل» سحب الباقي (' + got + ')');
ok(b.items.length === 0, 'الصندوق فضى');

/* ---- صندوق فاضي ---- */
LI.resetMatch();
openBox({ kind: 'box', items: [], m: { position: { x: 0, y: 0, z: 0 } } });
ok(takeBagItem(0) === 0, 'صندوق فاضي: مفيش حاجة تتسحب');

/* ---- الشنطة (bagItems) لسه شغالة زي الأول ---- */
LI.resetMatch();
const bag = { kind: 'bag', bagItems: [{ id: 'bandage', n: 3 }], m: { position: { x: 0, y: 0, z: 0 } } };
LI.openBag(bag);
ok(takeBagItem(0) === 1 && count('bandage') === 3, 'الشنطة العادية لسه بتشتغل (' + count('bandage') + ' باندج)');

/* ---- حماية: صندوق فيه عنصر مش معروف مابيكسرش ---- */
LI.resetMatch();
openBox({ kind: 'box', items: [{ id: 'nope_xyz', n: 1 }], m: { position: { x: 0, y: 0, z: 0 } } });
ok(takeBagItem(0) === 0, 'عنصر مش معروف: مفيش كراش ومفيش سحب');

console.log('# lootbox: ' + pass + ' pass, ' + fail + ' fail');
process.exit(fail ? 1 : 0);

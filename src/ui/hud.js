// src/ui/hud.js — HUD اللعب (مرجع بصري: ببجي)
// ---------------------------------------------------------------------------
// عناصر مستقلة عن index.html: الوحدة بتبني الـDOM بتاعها بنفسها.
//   • خريطة صغيرة فوق يمين (canvas) — مباني + بوتات + دايرة المنطقة + سهم اللاعب
//   • بوصلة فوق في النص (شريط درجات)
//   • شريط صحة تحت (أبيض/أسود شفاف، النحاسي في المؤشرات بس)
//   • رصاص تحت يمين + اسم السلاح
//   • سجل قتل فوق شمال
//   • عمود ١/٢/٣ لتبديل السلاح فوق عصا الحركة على الشمال (bottom 36vh)
//   • عمود انخفاض/استخدم/ارمِ على يمين زر الإطلاق (right 38.8vh، bottom 2.4/11.4/20.4vh)
// كل الألوان محايدة: أبيض/أسود شفاف، والنحاسي #d8b45a للمؤشرات.
// ---------------------------------------------------------------------------
const COPPER = '#d8b45a';
const AR = '0123456789';   // أرقام لاتينية بقرار ٥:١٢ — «١٠٠» كانت بتتقرا «1..»
const ad = n => String(n).replace(/[0-9]/g, d => AR[+d]);

let el = {};
let ctx2d = null;
let mapCanvas = null;
// قرار ٦:٣٣: مفيش زرار من غير لافتة عربية. الأيقونة تفضل، والكلمة تتحتها جوه الدايره.
let kills = [];
let hooks = {};
let lastP = null;
let viewMode = 'fps';
try { const _v = localStorage.getItem('maydan_view'); if (_v === 'tps' || _v === 'fps') viewMode = _v; } catch (_) {}

/* ===== مواقع ببجي موبايل (نسبة من عرض×ارتفاع الشاشة) — كل أرقام الـHUD في مكان واحد =====
   المصدر: جدول المرجع المبني على فريمات ببجي. تعديل هنا بس، مفيش أرقام مبثوثة تحت. */
const L = {
  stance: { d: 4.7, y: 92.7, yj: 70.5, prone: 94.7, crouch: 84.5, jump: 96.3 },   // صف أفقي: ٦٥–٩٣٪ × ٨٨–٩٤٪
  inv:    { cx: 7.1, cy: 91.2, d: 7.6 },                                // ٨–١٤٪ × ٨٦–٩٤٪
  med:    { cx: 47, cy: 91, d: 12 },                               // ٤٠–٥٤٪ × ٨٥–٩٧٪
  map:    { x: 84, y: 5.5, w: 16, h: 17.5 },                       // ٨٤–١٠٠٪ × ٥٫٥–٢٣٪
  comp:   { x: 30.55, w: 38.9, h: 4.6 },   // المرجع: مركز ٥٠٪ بالظبط · عرض ٣٨٫٩٪ = ٤٩٨px في ١٢٨٠
  slots:  { x: 37.3, y: 90.3 },   // العرض ١١vw → المركزين ٤٢٫٨ و٥٥٫٩ على ٩٢٫٦                                        // بلوك السلاح ٥٥–٧٥٪ × ٨٣–٩٦٪
  ammo:   { x: 33.5, y: 91.6, w: 11 },   // المرجع: مركز ٣٩٪ على ٩٤٫٣٪                               // تحت السلوتات، مش على صف القفز
};
const CSS = `@font-face{font-family:'Teko';src:url('assets/fonts/Teko-500.woff2') format('woff2');font-weight:400 700;font-display:swap}
@font-face{font-family:'Almarai';src:url('assets/fonts/Almarai-700.woff2') format('woff2');font-weight:700;font-display:swap}

#modehud{top:8.6vmin !important}
#ph{--txtline:0 1px 2px #000d,0 0 3px #000a;
position:fixed;inset:0;pointer-events:none;z-index:6;font-family:'Cairo',system-ui,-apple-system,'Segoe UI',sans-serif;direction:rtl}
#ph .pn{position:absolute;background:#00000066;border:1px solid #ffffff2e;border-radius:10px;backdrop-filter:blur(2px)}
#ph-map{right:2vmin;top:2vmin;width:27vmin;height:27vmin;border-radius:12px;overflow:hidden}
#ph-map canvas{display:block;width:100%;height:100%}
#ph-comp{left:50%;top:1.4vmin;transform:translateX(-50%);width:48vmin;height:6.2vmin;overflow:hidden;background:linear-gradient(90deg,#0000,#00000059 18%,#00000059 82%,#0000);border-color:#ffffff1f}
#ph-comp canvas{display:block;width:100%;height:100%}
#ph-hp{left:3vmin;bottom:34vmin;width:28vmin;height:3.2vmin;border-radius:6px;overflow:hidden;background:#00000077}
#ph-hpfill{position:absolute;inset:0;width:100%;background:#7CC24A;transition:width .12s linear}
#ph-hptx{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 2vmin/1 'Cairo',system-ui;color:#111;text-shadow:0 1px 0 #fff8}
#ph-ammo{left:${L.ammo.x}vw!important;right:auto!important;top:${L.ammo.y}vh!important;bottom:auto!important;width:${L.ammo.w}vw;max-width:${L.ammo.w}vw;overflow:hidden;padding:.7vmin 1.1vmin 1vmin;text-align:center}
#ph-mag{font:800 4.2vmin/1 'Cairo',system-ui;color:#fff;text-shadow:0 2px 4px #0009;direction:ltr;unicode-bidi:isolate;white-space:nowrap}
#ph-mag span{font-size:1.9vmin;color:#ffffffb0;font-weight:600}
#ph-wn{font:600 2.2vmin/1 'Cairo',system-ui;color:#ffffffcc;margin-top:.6vmin;display:flex;align-items:center;gap:.6vmin;justify-content:center}
#ph-wn .fm{color:${COPPER};font-weight:700;opacity:.95;font-size:1.8vmin}
#ph .hud-icon{width:3.2vmin;height:3.2vmin;stroke:currentColor;fill:none;flex:none;opacity:.92;vertical-align:-.4vmin}
#ph-ammo{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5vmin}
#ph-hpicon{position:absolute;left:.8vmin;top:50%;transform:translateY(-50%);width:2.2vmin;height:2.2vmin;stroke:#111;fill:none;opacity:.9}
#ph-kf{position:absolute;left:39%;top:68%;width:22%;min-width:34vmin;display:flex;flex-direction:column;gap:.4vmin;align-items:stretch}
#ph-kf .row{background:#000000b3;border:0;border-radius:4px;padding:.5vmin 1vmin;font:600 13px/1.2 'Cairo',system-ui;color:#fff;display:flex;align-items:center;gap:.6vmin;direction:ltr;white-space:nowrap;transition:opacity .3s linear;justify-content:center}
#ph-kf .row.old{opacity:.45}
#ph-kf .row b,#ph-kf .row .v{font-weight:800;max-width:14vmin;overflow:hidden;text-overflow:ellipsis}
#ph-kf .row .a{color:#41d97a}
#ph-kf .row .e{color:#ff4136}
#ph-kf .row .u{color:#ffffffd9}
#ph-kf .row .w{font:800 1.5vmin/1 'Cairo',system-ui;color:#101010;background:${COPPER};border-radius:3px;padding:.3vmin .5vmin;letter-spacing:.03em}
#ph-kf .row i.hs{display:inline-block;width:1.5vmin;height:1.5vmin;border-radius:50%;border:.22vmin solid #ff6a4a;
 margin-inline-start:.7vmin;vertical-align:-.25vmin;position:relative;box-shadow:0 0 6px #ff6a4a66}
#ph-kf .row i.hs::before{content:"";position:absolute;inset:.42vmin;border-radius:50%;background:#ff6a4a}
#ph-w2{margin-top:.5vmin;font:700 2.2vmin/1.15 'Cairo',system-ui;color:#ffffff8f;display:flex;align-items:center;gap:.6vmin;justify-content:center}
#ph-w2 b{color:#ffffffb0;font-weight:800}
#ph-zone{position:absolute;left:50%;top:22.4vmin;transform:translateX(-50%);width:46vmin;display:none;align-items:center;justify-content:center;gap:1vmin;background:#1b4fd8e0;border:1px solid #7fa6ff99;border-radius:9px;padding:.8vmin 1.4vmin;font:800 2.9vmin/1.3 'Cairo',system-ui;color:#fff;text-shadow:0 1px 3px #000a;box-shadow:0 2px 10px #0006}
#ph-zone.on{display:flex}
#ph-zone .zt{opacity:.95}
/* وضع النار بقى مكتوب تحت الذخيرة — الشريحة العايمة اتشالت */
#ph .ph-fl .bul{display:block;width:6.2vmin;height:6.2vmin;background:#fff;clip-path:polygon(4% 34%,58% 34%,100% 50%,58% 66%,4% 66%);transform:rotate(-38deg);filter:drop-shadow(0 1px 2px #0008)}
/* نمط النار (ببجي): زرار صغير فوق زرار النار — بيدور بين الأنماط المتاحة، وبيختفي لو السلاح مالوش غير نمط واحد */
body #wpnfm{position:fixed!important;left:80.6vw!important;right:auto!important;top:47.4vh!important;bottom:auto!important;display:none!important;align-items:center!important;justify-content:center!important;gap:.7vw!important;height:6.6vh!important;box-sizing:border-box!important;padding:0 1.1vw!important;border-radius:5px!important;background:#00000059!important;border:1px solid #ffffff33!important;color:#fff!important;font-size:0!important;line-height:0!important;direction:rtl!important;z-index:8!important;touch-action:manipulation!important;user-select:none!important;-webkit-user-select:none!important;font-family:'Teko','Almarai',system-ui!important;transition:transform .07s ease!important}
body #wpnfm.on{display:flex!important}
body #wpnfm b{font:800 3.5vh/1 'Almarai','Cairo',system-ui!important;color:#fff!important;text-shadow:0 1px 2px #000!important;white-space:nowrap!important;letter-spacing:.2px!important}
body #wpnfm::before{content:"";flex:none;width:2.3vh;height:2.3vh;background-repeat:no-repeat;background-position:center;background-size:100% 100%;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'><path d='M6 .9 8.7 3.6v7.5H3.3V3.6z' fill='%23fff'/></svg>")}
body #wpnfm:active{transform:scale(.94)!important;background:#ffffff26!important}
html.lefty body #wpnfm{left:auto!important;right:80.6vw!important}
/* ببجي: سهم أحمر نازل جوه بانير المنطقة الزرقاء — بيقولك تتحرك (كان مثلث أصفر طالع فوق) */
#ph-zone .zi{flex:0 0 auto;width:0;height:0;border-left:1.2vmin solid transparent;border-right:1.2vmin solid transparent;border-top:2vmin solid #ff4a3d;filter:drop-shadow(0 1px 2px #000a)}
#ph-time{position:absolute;right:2vmin;top:29.8vmin;white-space:nowrap;min-width:9.2vmin;justify-content:center;display:flex;align-items:center;gap:.6vmin;background:#000000a6;border:1px solid #ffffff33;border-radius:7px;padding:.4vmin 1vmin;font:700 2.3vmin/1 'Cairo',system-ui;color:#ffffffd9;direction:ltr;text-shadow:0 1px 3px #000a}
#ph-time.low{color:#ff3b3b;border-color:#ff3b3bcc;background:#3a0b0bcc}
#ph-map{pointer-events:auto}
#ph-bigmap{position:fixed;inset:0;z-index:9500;display:none;background:#05080dcc;backdrop-filter:blur(3px);
 direction:rtl;font-family:'Cairo',system-ui;color:#fff}
#ph-bigmap.on{display:block}
#ph-bigmap .bm-box{position:absolute;top:7vmin;bottom:17vmin;left:50%;transform:translateX(-50%);aspect-ratio:1/1;overflow:hidden;border-radius:12px;
 border:1px solid #ffffff33;background:#0b1018}
#ph-bigmap .bm-cv{position:absolute;left:0;top:0;display:block}
#ph-bigmap .bm-btn{position:absolute;display:flex;align-items:center;justify-content:center;
 background:#0d131bcc;border:1px solid #ffffff2e;border-radius:10px;color:#fff;
 font:700 2.3vmin/1 'Cairo',system-ui;padding:0 2vmin;min-height:12.2vmin;cursor:pointer;user-select:none}
#ph-bigmap .bm-btn:active{transform:scale(.96);background:#1a2330cc}
#ph-bigmap .bm-bar{bottom:3.2vmin;min-width:26vmin}
#ph-bigmap .bm-bar.l{left:12vmin}
#ph-bigmap .bm-bar.r{right:12vmin}
#ph-bigmap .bm-zoom{right:3.4vmin;width:12.2vmin;padding:0;font-size:4.4vmin;font-weight:800}
#ph-bigmap .bm-zin{top:16vmin}
#ph-bigmap .bm-zout{top:28vmin}
#ph-bigmap .bm-close{top:3.4vmin;right:3.4vmin;width:12.2vmin;height:12.2vmin;padding:0}
#ph-bigmap .bm-close i,#ph-bigmap .bm-close i::after{position:absolute;content:"";width:2.6vmin;height:.32vmin;
 background:#fff;border-radius:2px;transform:rotate(45deg)}
#ph-bigmap .bm-close i::after{transform:rotate(90deg);left:0;top:0}
#ph-bigmap .bm-tag{position:absolute;top:4vmin;left:3.4vmin;font:800 2.4vmin/1 'Cairo';color:#ffffffb0}
#ph-slots{position:absolute;left:54vmin;bottom:1.6vmin;display:flex;flex-direction:row;gap:1.2vmin;pointer-events:auto}
#ph-slots .sl{width:13.5vmin;height:7.4vmin;border-radius:6px;background:#00000080;border:2.5px solid #000000e6;display:flex;align-items:center;gap:.6vmin;padding:0 1vmin;font:700 2.2vmin/1 'Cairo',system-ui;color:#fff;text-shadow:0 1px 2px #0008;box-sizing:border-box;overflow:hidden}
#ph-slots .sl .snm{flex:1 1 auto;font-size:2.5vmin;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.95}
#ph-slots .sl .sam{flex:0 0 auto;font-size:2.5vmin;font-weight:800;opacity:.95;color:#ffd76a}
#ph-slots .sl.stowed{opacity:.55}
#ph-slots .sl.on{border-color:${COPPER};box-shadow:0 0 0 1px ${COPPER}55 inset;color:${COPPER}}
#ph-move{right:1.7vmin;top:36.4vmin;bottom:auto;position:absolute;pointer-events:auto}
#ph-aux{position:absolute;right:37.1vmin;top:55.4vmin;display:flex;flex-direction:column;gap:2vmin;align-items:flex-end;pointer-events:auto}
#ph-aux .ab.ab-reg{position:relative;right:auto;top:auto;width:11.6vmin;height:11.6vmin;font-size:0}
#ph .ab{position:absolute;right:0;width:9.7vmin;height:9.7vmin;border-radius:50%;background:#00000045;border:1px solid #ffffff3a;display:flex;align-items:center;justify-content:center;font:600 1.7vmin/1 'Cairo',system-ui;color:#fff;text-align:center;text-shadow:0 1px 2px #0008}
#ph .ab:active{background:#ffffff33}
#ph .ab .hud-icon{width:5vmin;height:5vmin}
#ph .ab .cap2{position:absolute;bottom:-.6vmin;left:-.6vmin;font:700 1.5vmin/1 'Cairo',system-ui;color:#fff;background:#000000b0;border-radius:6px;padding:.1vmin .6vmin}
#ph-fl{position:absolute;left:33vmin;bottom:8vmin;width:12vmin;height:12vmin;border-radius:50%;background:#d9402088;border:2px solid #ff6a4a99;display:flex;align-items:center;justify-content:center;font:700 2.6vmin/1 'Cairo',system-ui;color:#fff;text-shadow:0 1px 2px #0008;pointer-events:auto;touch-action:none;user-select:none}
#ph-fl.on{background:#ff4a2acc}
html:not(.lefty) #ph-fl{display:none!important}
#ph-eye{position:absolute;right:31vmin;top:2vmin;width:8vmin;height:8vmin;border-radius:50%;background:#00000066;border:1px solid #ffffff3a;display:flex;align-items:center;justify-content:center;color:#fff;pointer-events:auto;touch-action:none}
#ph-eye svg{width:4.6vmin;height:4.6vmin;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#ph-eye.tp{border-color:${COPPER};color:${COPPER}}
@media (orientation:portrait){
#ph-slots{left:4vmin;bottom:34vmin}
#ph-eye{right:2vmin;top:31vmin}
#ph-fl{left:33vmin}
#ph-hp{width:36vmin}
}
/* بند ٢١٩: وقت التصويب اللوحات والأزرار بتخف شوية عشان الهدف يبان. */
#ph .pn,#ph-slots,#ph-move .ab,#ph-fl,#ph-eye,#ph-kf{transition:opacity .12s linear}
#ph.ads .pn:not(#ph-comp){opacity:.32}
#ph.ads #ph-slots,#ph.ads #ph-move .ab,#ph.ads #ph-fl,#ph.ads #ph-eye{opacity:.35}
#ph.ads #ph-kf{opacity:.25}
/* بند ٢٣٢: رد فعل بصري على ضغطة زراير اللعب. */
#ph-slots .sl,#ph-move .ab{transition:opacity .12s linear,transform .07s ease}
#ph-slots .sl:active,#ph-move .ab:active,#ph-eye:active{transform:scale(.9)}
/* بند ٥٣٦: وضع بلا واجهة — يخفي الـHUD والكروس هير بس. */
#rot-lock{position:fixed;inset:0;z-index:99;background:#07080bfa;display:none;flex-direction:column;align-items:center;justify-content:center;gap:2.2vmin;color:#e8e2d2;font:600 4.4vmin/1.4 'Cairo',sans-serif;text-align:center;direction:rtl}
#rot-lock svg{width:16vmin;height:16vmin;stroke:#d8b45a;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;animation:rotw 1.8s ease-in-out infinite}
@keyframes rotw{0%,40%{transform:rotate(0)}70%,100%{transform:rotate(90deg)}}
body.nohud #ph,body.nohud #xh,body.nohud #hud{display:none}
/* وقت السكوب: كل الـHUD يختفي ما عدا الصحة والذخيرة، والعدسة تاخد 88% من أقصر بعد */
body.scoped #hud>*{opacity:0!important;pointer-events:none!important;transition:opacity .12s}
body.scoped #ph-hp,body.scoped #ph-ammo{opacity:1!important;pointer-events:none!important}
body.scoped #xh{opacity:0!important}
body.scoped #eco-chip,body.scoped #sq-root,body.scoped #vehud,body.scoped #modehud{opacity:0!important;pointer-events:none!important}
body.scoped #tc{opacity:.2}
body.scoped #sq-scope .hole{--d:88vmin!important}
/* بند ٢٢٥: اليد الشمال — لوحات اللعب بتتعكس على المحور الأفقي. */
html.lefty #ph-map{right:auto;left:2vmin}
html.lefty #ph-kf{left:41vmin;right:auto;align-items:flex-start}
html.lefty #ph-hp{left:auto;right:3vmin}
html.lefty #ph-ammo{right:auto;left:3vmin}
html.lefty #ph-slots{left:auto;right:54vmin}
html.lefty #ph-move{right:auto;left:3vmin}
html.lefty #ph-move .ab{right:auto;left:0}
html.lefty #ph-fl{left:auto;right:33vmin}
html.lefty #ph-eye{right:auto;left:31vmin}
@media (orientation:portrait){
html.lefty #ph-slots{right:4vmin;left:auto;bottom:34vmin}
html.lefty #ph-eye{left:2vmin;right:auto;top:31vmin}
html.lefty #ph-fl{right:33vmin;left:auto}
}
/* ===== تخطيط HUD ببجي v3 — ترتيب ببجي موبايل الافتراضي (أفقي، نسب من الشاشة) ===== */
/* يمين-تحت: النار كبيرة + تصويب شمالها + بدّل/تعمير فوقها. شمال-تحت: العصا.
   يمين فوق النار: قفز → انحناء → انبطاح (قوس ببجي). الشنطة على الحرف الشمال.
   الصحة والذخيرة تحت، الميني-ماب فوق يمين، البوصلة فوق نص، الكيل-فيد فوق شمال. */
#eco-chip,#sb-btn,#xh,#tip,#gren_chip,#ph-eye{display:none!important}
/* شريط النتيجة (ببجي): فوق في النص، سطر واحد */
#modehud{position:fixed!important;left:50%!important;top:1.2vh!important;transform:translateX(-50%)!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:0!important;direction:rtl!important;pointer-events:none!important;z-index:46!important}
#modehud .mh1{font:800 2.6vh/1 'Teko','Almarai',system-ui!important;color:#fff!important;background:#00000066!important;border:1px solid #ffffff26!important;border-radius:4px!important;padding:.3vh 1.4vw!important;text-shadow:0 1px 3px #000!important;white-space:nowrap!important}
#modehud .mh2,#modehud .mh3{display:none!important}
/* ميني-ماب فوق يمين */
#ph #ph-map{left:${L.map.x}%!important;right:auto!important;top:${L.map.y}vh!important;width:${L.map.w}vw!important;height:${L.map.h}vh!important;border-radius:6px!important;border:1px solid #ffffff2e!important;box-shadow:0 0 0 1px #00000055!important;overflow:hidden!important}
/* بوصلة فوق نص */
#ph #ph-comp{top:.7vh!important;left:${L.comp.x}%!important;transform:none!important;width:${L.comp.w}vw!important;height:${L.comp.h}vh!important}
#ph #ph-time{right:auto!important;left:50%!important;transform:translateX(-50%)!important;top:5vh!important;font-size:2.2vh!important}
/* ذخيرة تحت يمين */
#ph #ph-ammo{left:${L.ammo.x}vw!important;right:auto!important;top:${L.ammo.y}vh!important;bottom:auto!important;min-width:0!important;padding:0!important;text-align:right!important;align-items:flex-end!important;background:none!important;border:0!important;gap:0!important}
#ph #ph-ammo svg,#ph #ph-ammo img{display:none!important}
#ph #ph-mag{font:800 5.4vh/1 'Teko','Almarai',system-ui!important;color:#fff!important;text-shadow:0 2px 0 #000,0 0 8px #000b!important}
#ph #ph-wn{display:none!important;font:700 1.7vh/1 'Teko','Almarai',system-ui!important;color:#fff!important;text-shadow:0 1px 0 #000!important;margin-top:.3vh!important;opacity:.95!important}
#ph #ph-w2{font:700 1.5vh/1 'Teko','Almarai',system-ui!important;color:#ffffffb0!important;max-width:20vw!important;overflow:hidden!important;white-space:nowrap!important;text-overflow:ellipsis!important}
/* خانتين السلاح فوق الذخيرة على اليمين (ببجي) */
#ph #ph-slots{left:38vw!important;right:auto!important;top:80.5vh!important;bottom:auto!important;flex-direction:row!important;gap:1.4vw!important}
#ph #ph-slots .sl{width:13.5vw!important;height:5.4vh!important;border-radius:6px!important;font:800 2.4vh/1 'Cairo','Almarai',system-ui!important;background:#000000b3!important;border:2.5px solid #000000e6!important;padding:0 .9vw!important;gap:.5vw!important}
#ph #ph-slots .sl{position:relative!important;display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:center!important;gap:.4vw!important}
#ph #ph-slots .sl .sico{display:block;width:auto;height:2.4vh;line-height:0}
#ph #ph-slots .sl .sico svg{width:100%;height:100%;display:block}
#ph #ph-slots .sl .sam{font:800 2.1vh/1 'Teko','Almarai',system-ui!important;color:#fff!important;text-decoration:none!important;opacity:.98;font-style:normal!important}
#ph #ph-slots .sl .snm{font:700 1.5vh/1 'Teko','Almarai',system-ui!important;color:#ffffffd0!important;letter-spacing:.2px;max-width:7vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#ph #ph-slots .sl.on{border-color:#d8b45a!important;box-shadow:0 0 0 1px #d8b45a66 inset!important}
#ph #ph-sl2{display:none!important}
/* قوس أزرار الحركة على اليمين: قفز أعلى النار، وانحناء وانبطاح شماله لفوق */
#ph #ph-move{position:absolute!important;left:auto!important;right:0!important;top:0!important;width:0!important;height:0!important}
#ph #ph-a-jump,#ph #ph-a-throw,#ph #ph-a-use,#ph #ph-a-crouch,#ph #ph-a-prone{position:fixed!important;border-radius:50%!important;background:#00000080!important;border:2.5px solid #000000e6!important;box-shadow:0 1px 4px #0006!important;display:flex!important;align-items:center!important;justify-content:center!important}
#ph #ph-a-jump{left:${L.stance.jump}%!important;right:auto!important;top:${L.stance.yj}%!important;width:${L.stance.d}vw!important;height:${L.stance.d}vw!important;transform:translate(-50%,-50%)!important}
#ph #ph-a-crouch{left:${L.stance.crouch}%!important;right:auto!important;top:${L.stance.y}%!important;width:${L.stance.d}vw!important;height:${L.stance.d}vw!important;transform:translate(-50%,-50%)!important}
/* الأيقونة÷الدايرة من شيت المرجع: إنفنتوري ٦٤٫٩٪ */
#ph #ph-a-inventory svg{width:64.9%!important;height:64.9%!important}
#ph #ph-a-inventory{overflow:visible!important}
#ph #ph-a-inventory .cap2,#ph #ph-a-inventory .cap,#ph #ph-a-inventory #li-cap{position:absolute!important;left:50%!important;right:auto!important;bottom:5%!important;top:auto!important;transform:translateX(-50%)!important;text-align:center!important;font-size:1.9vmin!important;line-height:1!important;opacity:.95!important;border:0!important;background:transparent!important;padding:0!important;text-shadow:0 1px 2px #000}
#ph #ph-a-prone{left:${L.stance.prone}%!important;right:auto!important;top:${L.stance.y}%!important;width:${L.stance.d}vw!important;height:${L.stance.d}vw!important;transform:translate(-50%,-50%)!important}
#ph #ph-a-jump.on,#ph #ph-a-crouch.on,#ph #ph-a-prone.on,#ph-autorun.run{border-color:#d8b45a!important;background:#d8b45a30!important;color:#ffd76a!important;box-shadow:0 0 0 1px #d8b45a66 inset,0 0 8px #d8b45a44!important}
/* زرار الجري التلقائي جنب العصا (ببجي): بيدوس عليه فيشتغل/يقف، وبيتلوّن لما شغال */
#ph .ph-peek{position:fixed;right:2vw;top:24vh;display:flex;flex-direction:column;gap:.8vh;z-index:46;pointer-events:auto}
#ph .ph-peek .pb{width:6vmin;height:6vmin;border-radius:50%;background:#000000b3;border:2.5px solid #000000e6;display:flex;align-items:center;justify-content:center;touch-action:none;user-select:none;transition:transform .07s ease,background .12s linear}
#ph .ph-peek .pb.on{background:#1f6b3acc}
#ph .ph-peek .pb:active{transform:scale(.92)}
#ph .ph-peek .pb svg{width:58%;height:58%}
#ph .ph-voice{position:fixed;left:2vw;top:19vh;display:flex;flex-direction:column;gap:.8vh;z-index:46;pointer-events:auto}
#ph .ph-voice .vb{width:6vmin;height:6vmin;border-radius:50%;background:#000000b3;border:2.5px solid #000000e6;display:flex;align-items:center;justify-content:center;touch-action:manipulation;user-select:none;transition:transform .07s ease,background .12s linear}
#ph .ph-voice .vb:active{transform:scale(.92)}
#ph .ph-voice .vb svg{width:58%;height:58%}
#ph .ph-voice .vb.off{background:#7a1414cc;border-color:#000000e6}
#ph .ph-voice .vb.off svg{opacity:.55}
#ph .ph-voice .vb.na{display:none}
#ph-autorun{position:fixed;left:24.2vw;top:47.6vh;width:8.2vh;height:8.2vh;border-radius:50%;background:#000000b3;border:2.5px solid #000000e6;display:flex;align-items:center;justify-content:center;pointer-events:auto;z-index:45;touch-action:manipulation;user-select:none;-webkit-user-select:none;transition:transform .07s ease,background .12s linear}
#ph-autorun.on{display:flex}
#ph-autorun:active{transform:scale(.92)}
#ph-autorun svg{width:4.4vh;height:4.4vh;stroke:#fff;fill:none;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;opacity:.92}
#ph #ph-a-use{left:67vw!important;right:auto!important;top:47vh!important;width:9.5vh!important;height:9.5vh!important}
#ph #ph-a-throw{left:55.5vw!important;right:auto!important;top:52vh!important;width:9.5vh!important;height:9.5vh!important}
/* الشنطة على الحرف الشمال فوق العصا، والدوا/القنبلة شمال النار */
#ph #ph-aux{position:fixed!important;left:0!important;top:0!important;width:0!important;height:0!important;display:block!important;gap:0!important}
#ph #ph-a-inventory{position:fixed!important;left:${L.inv.cx}%!important;right:auto!important;top:${L.inv.cy}%!important;bottom:auto!important;width:${L.inv.d}vw!important;height:${L.inv.d}vw!important;transform:translate(-50%,-50%)!important;background:#000!important;border:2.5px solid #000000e6!important}   /* الإنفنتوري معتم ١٠٠٪ (شيت المرجع) */
/* زرار الدوا: اتقاس في ماتش — الصحة ٤٠ وبعد الدوسة ٤٠، ومفيش handler.
   الشفاء كله في الإنفنتوري (باندج/إسعاف/شنطة). زر ميت أسوأ من مفيش زر — مخفي. */
#ph #ph-a-med{display:none!important;position:fixed!important;left:${L.med.cx}%!important;right:auto!important;top:${L.med.cy}%!important;width:${L.med.d}vh!important;height:${L.med.d}vh!important;transform:translate(-50%,-50%)!important}
#ph #ph-a-grenade{position:fixed!important;left:45.5vw!important;right:auto!important;top:50vh!important;width:9vh!important;height:9vh!important}
/* الفريق فوق شمال (ببجي)، والكيل-فيد فوقه */
#sq-root #sq-squad{left:1.2vw!important;right:auto!important;top:13.4vh!important;bottom:auto!important;width:auto!important;max-height:none!important;overflow:visible!important;background:none!important;display:flex!important;flex-direction:column!important;gap:.4vh!important}
#sq-root #sq-rows{flex-direction:column!important;gap:.4vh!important;align-items:flex-start!important;max-height:none!important;overflow:visible!important}
/* قرار ٧:٤٦: عدّاد واحد بس. شيب «×0» بتاع squad.js (بيتحسب هناك عادي، مخفي هنا بس)
   وسايبين عدّادنا في صف الفريق — إرجاعه سطر واحد. */
#sq-root #sq-rows>div>span:last-child{display:none!important}
#sq-root #sq-rows>div{font-size:1.5vh!important;line-height:1.6vh!important;height:2.2vh!important;min-width:13vw!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:.4vw!important;padding:0 .5vw!important;border-radius:3px!important;white-space:nowrap!important;overflow:hidden!important;background:#00000059!important}
/* حد أسود حوالين نص الـHUD — النص أبيض زي ما هو، بس بيبان على أي خلفية (رمل/سماء/جدار) */
#ph, #ph *{-webkit-text-stroke:.32px #000000b3;text-shadow:0 1px 2px #000c,0 0 3px #0009}
/* crosshair ثابت في نص الشاشة: ٤٦×٤٥ بكسل في 720p = ٣٫٦٪ عرض × ٦٫٢٪ ارتفاع.
   أبيض بحد أسود، فوق كل حاجة، وبيبان في كل الأوضاع (مش بس الـADS). */
/* حد أسود ورا رسمة كل أيقونة (مش حوالين الزر) — الأيقونات البيضا بتضيع على الرمل.
   السُمك هنا ١px مؤقت لحد ما شيت المرجع ٦× يحدد الرقم الصح. */
#ph .ab svg, #ph #ph-slots .sl .sico svg, #tc svg{filter:drop-shadow(0 0 1px #000e) drop-shadow(0 0 1px #000a)}
#ph-xh{position:fixed;left:50%;top:50%;width:3.6vw;height:6.2vh;transform:translate(-50%,-50%);
  pointer-events:none;z-index:70;display:block}
#ph-xh svg{display:block;width:100%;height:100%;filter:drop-shadow(0 0 .6px #000) drop-shadow(0 0 1px #0009)}
/* عدد الأحياء: تحت الميني ماب على اليمين (ببجي) */
/* أتاتشمنتس السلاح: صف أيقونات صغيرة تحت الميني ماب */
#ph-att{position:fixed;left:84vw;top:28.6vh;display:flex;gap:.45vw;pointer-events:none;z-index:6;direction:ltr}
#ph-att .at{width:2.7vh;height:2.7vh;border-radius:3px;background:#00000080;border:1px solid #ffffffa6;display:flex;align-items:center;justify-content:center}
#ph-att .at svg{width:72%;height:72%;display:block}
#ph-alive{position:fixed;left:84vw;top:23.6vh;display:flex;align-items:baseline;gap:.5vw;pointer-events:none;z-index:6;direction:rtl}
#ph-alive b{font:800 3.6vh/1 'Teko','Almarai',system-ui;color:#fff;text-shadow:0 2px 0 #000,0 0 8px #000b;letter-spacing:.5px}
#ph-alive i{font:700 1.7vh/1 'Cairo',system-ui;color:#ffffffcc;font-style:normal;text-shadow:0 1px 2px #000}
#ph #ph-kf{position:fixed!important;left:1.2vw!important;top:19.5vh!important;width:26vw!important;min-width:0!important}
/* الصحة تحت النص (ببجي) */
#sq-root #sq-hp{position:fixed!important;transform:none!important;left:50%!important;margin-left:-15vw!important;bottom:1.65vh!important;top:auto!important;width:30vw!important;height:1.5vh!important;border-radius:3px!important;background:#00000077!important;border:1px solid #00000099!important;padding:0!important}
#sq-root #ph-hp{position:static!important;height:100%!important;width:100%!important;background:none!important;margin:0!important;padding:0!important}
#sq-root #ph-hpfill{height:100%!important;width:100%!important;background:#57d75a!important;border-radius:3px!important}
#sq-root #ph-hptx{display:none!important}
#ph-hpname{position:fixed;left:50%!important;transform:translateX(-50%)!important;bottom:5.6vh!important;font:700 2.2vh/1 'Teko','Almarai',system-ui;color:#fff;text-shadow:0 1px 2px #000;opacity:.95;letter-spacing:.3px;pointer-events:none;z-index:45;white-space:nowrap}
/* ===== تعريف العدو وقت التصويب (ببجي): إطار أحمر على الجسم + الاسم + شريط الدم ===== */
#ph-enemy{position:fixed;left:0;top:0;width:0;height:0;display:none;pointer-events:none;z-index:44;direction:rtl}
#ph-enemy.on{display:block}
#ph-enemy .ol{position:absolute;border:2px solid #ff3b30;border-radius:7px;box-shadow:0 0 9px #ff3b3080,0 0 0 1px #ff3b3033 inset}
/* ===== خوذة ودستة شمال شريط الصحة + شريط البوست فوقه (ببجي) ===== */
#ph-gear{position:fixed;left:50%;margin-left:-20.9vw;bottom:1.8vh;display:flex;flex-direction:row;align-items:flex-end;gap:.6vw;direction:ltr;pointer-events:none;z-index:45}
#ph-gear .gi{position:relative;width:4.6vh;height:4.6vh;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 1px 2px #0009);transition:opacity .12s linear}
#ph-gear .gi svg{width:100%;height:100%;display:block}
#ph-gear .gi .lv{position:absolute;right:-.35vw;top:-.25vh;font:800 1.3vh/1.5vh 'Teko','Almarai',system-ui;color:#12161a;background:#e6edf4;border-radius:2px;padding:0 .3vh;min-width:1.5vh;text-align:center;box-shadow:0 1px 2px #0007}
#ph-gear .gi .dur{position:absolute;left:0;right:0;bottom:0;height:.55vh;border-radius:1px;background:#000000b3;overflow:hidden}
#ph-gear .gi .dur i{display:block;height:100%;width:100%;background:#cfe3f5}
#ph-gear .gi.brk{opacity:.42;filter:grayscale(1) drop-shadow(0 1px 2px #0009)}
#ph-boost{position:fixed;left:50%;margin-left:-15vw;bottom:3.75vh;width:30vw;height:1.15vh;border-radius:2px;background:#00000066;border:1px solid #000000a6;overflow:hidden;display:none;pointer-events:none;z-index:45}
#ph-boost.on{display:block}
#ph-boost i{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#ffffffb0,#ffffff);box-shadow:0 0 6px #ffffff99;transition:width .18s linear}
#ph-boost::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,#0000 0,#0000 calc(25% - 1px),#000000b3 calc(25% - 1px),#000000b3 25%)}
/* ---- قسم damage feedback: الشاشة الحمرا + قوس اتجاه الإصابة + عدّاد القتلات ---- */
#ph-dmg{position:fixed;inset:0;pointer-events:none;z-index:7;opacity:0;
 background:radial-gradient(ellipse at center,#0000 65%,#6E1B1B5c 85%,#6E1B1B8a 100%)}
#ph-arc{position:fixed;left:50%;top:50%;width:0;height:0;pointer-events:none;z-index:7;opacity:1}
/* مؤشر اتجاه الضرب (ببجي): قوس رفيع أبيض شبه شفاف، نصف قطره ~٧٠px على ٥٤٠p،
   بيغطي ٥٠° بس، وبيختفي في نص ثانية. اتنين مع بعض لو جالك ضرب من ناحيتين. */
#ph-arc i{position:absolute;left:-13vmin;top:-13vmin;width:26vmin;height:26vmin;opacity:0;display:block}
#ph-arc svg{width:100%;height:100%;display:block;overflow:visible}
/* ٧٦٠: لحظة كسر الخوذة/السترة — ومضة على الحواف + لافتة صغيرة */
#ph-armflash{position:fixed;inset:0;pointer-events:none;z-index:8;opacity:0;
 background:radial-gradient(ellipse at center,#0000 50%,#cfd6dd66 88%,#eef2f5aa 100%)}
#ph-armflash.on{animation:phArmFlash .4s ease-out 1}
@keyframes phArmFlash{0%{opacity:.95}60%{opacity:.45}100%{opacity:0}}
#ph-armtx{position:absolute;left:3vmin;bottom:39vmin;font:700 13px/1 'Cairo',system-ui;color:#fff;
 background:#000000b3;border:1px solid #ffffff2e;border-radius:5px;padding:.5vmin 1vmin;opacity:0;transition:opacity .18s linear}
#ph-armtx.on{opacity:1}
#ph-kfcnt{display:none!important;position:absolute;left:61%;top:68%;margin-left:1.2vmin;font:800 26px/1 'Cairo',system-ui;color:#E0662A;
 text-shadow:0 2px 6px #000a;pointer-events:none}
`;

function mk(tag, id, css) {
  const d = document.createElement(tag);
  if (id) d.id = id;
  if (css) d.style.cssText = css;
  return d;
}

import * as ICO from './icons.js';
import * as af from '../modules/audio_free.js';
import { WEAPONS } from '../data.js';
import { on, get, EV } from '../shared.js';
import * as mm from '../modules/minimap.js';

let _el = null;
export function registerAction(id, icon, cb, where) { return _el && _el.registerAction ? _el.registerAction(id, icon, cb, where) : null; }
export function removeAction(id) { if (_el && _el.removeAction) _el.removeAction(id); }

export function listActions() { return (_el && _el.listActions) ? _el.listActions() : []; }

/* ===== نظام أيقونات واحد =====
   كل أيقونات الـHUD بتمر من هنا: سُمك خط موحّد ٢٫٢، حجم ٧٠٪ جوه الزر، وحد أسود
   (نسخة من نفس المسار بلون أسود وأتخن ١٫٢px ورا الأبيض) عشان تبان على أي خلفية. */
const ICON_STROKE = 2.2, ICON_OUTLINE = 1.2, ICON_PCT = '70%';
/* ألوان شيت المرجع ٦×: أبيض بارد للأيقونات، وأبيض دافي للرصاصة بس. */
const ICON_WHITE = '#ffffff', ICON_BULLET = '#ffffff';
function iconFix(html, pct) {
  if (typeof html !== 'string' || html.indexOf('<svg') < 0) return html;
  const m = html.match(/^\s*<svg([^>]*)>([\s\S]*)<\/svg>\s*$/);
  if (!m) return html;
  const size = pct ? (Math.round(pct * 1000) / 10) + '%' : ICON_PCT;
  const attrs = m[1].replace(/\s(width|height)="[^"]*"/g, '');
  const base = m[2].replace(/stroke-width="[0-9.]+"/g, 'stroke-width="' + ICON_STROKE + '"');
  const inner = base.replace(/#fff|#cdd4d4|#c8c6b8|currentColor/gi, ICON_WHITE);
  const blk = base.replace(/#fff|#cdd4d4|#c8c6b8|currentColor/gi, '#000')
    .replace(/stroke-width="[0-9.]+"/g, 'stroke-width="' + (ICON_STROKE + ICON_OUTLINE).toFixed(1) + '"')
    .replace(/fill="#000"/g, 'fill="#000" stroke="#000" stroke-width="1.6"');
  return '<svg' + attrs + ' width="' + size + '" height="' + size + '">' +
    '<g stroke-linejoin="round" stroke-linecap="round">' + blk + '</g>' +
    '<g stroke-linejoin="round" stroke-linecap="round">' + inner + '</g></svg>';
}
const PRONE_SVG = '<svg viewBox="0 0 40 15" width="70%" height="70%"><circle cx="6.4" cy="6.2" r="2.9" fill="#fff"/><path d="M10.4 7.3h15.4" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M25.8 7.3l6.4 4.1" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M13.2 7.6 16.8 12" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M3 13.3h34" stroke="#fff" stroke-width="1.7" stroke-linecap="round" opacity=".7"/></svg>';
// زر الانبطاح: مخفي افتراضيًا، بيتفعّل من الإعدادات (settings.prone)
export function setProneButton(on) {
  if (!_el) return null;
  if (on && !_el._proneBtn) {
    const b = _el.registerAction('prone', PRONE_SVG, () => { try { if (_el._hooks && _el._hooks.onProne) _el._hooks.onProne(); } catch (e) {} });
    if (b) { b.style.top = '-9.7vmin'; _el._proneBtn = b; }   // ١٠:٣٢ — كان ٣٨٫٨vmin فكان بيتحسب تحت الشاشة (y≈435 على 412)
    return b;
  }
  if (!on && _el._proneBtn) { _el.removeAction('prone'); _el._proneBtn = null; }
  return null;
}

export function initHud(opts) {
  hooks = opts || {};
  if (document.getElementById('ph')) return;
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const root = mk('div', 'ph');
  document.body.appendChild(root);
  el.root = root;

  // قرار ٨:٣٦: اسم اللاعب الصغير فوق شريط الصحة
  const hpName = mk('div'); hpName.id = 'ph-hpname';
  try { const pl = (window.__MENU && window.__MENU.player && window.__MENU.player()) || {}; hpName.textContent = pl.name || ''; } catch (e) {}
  document.body.appendChild(hpName);
  // crosshair: عقدة ثابتة فوق الـHUD كله. الخطوط البيضا فوق خط أسود أتخن تحتها = حد أسود.
  if (!document.getElementById('ph-xh')) {
    const xh = document.createElement('div'); xh.id = 'ph-xh';
    xh.innerHTML = '<svg viewBox="0 0 46 45" preserveAspectRatio="none">' +
      '<g stroke="#000" stroke-width="4" stroke-linecap="butt" fill="none" opacity=".85">' +
      '<path d="M23 2v14M23 29v14M2 22.5h14M30 22.5h14"/></g>' +
      '<g stroke="#fff" stroke-width="2" stroke-linecap="butt" fill="none">' +
      '<path d="M23 2v14M23 29v14M2 22.5h14M30 22.5h14"/></g>' +
      '<circle cx="23" cy="22.5" r="1.4" fill="#fff" stroke="#000" stroke-width="1"/>' +
      '</svg>';
    document.body.appendChild(xh);
  }
  // damage feedback: نسمع EV.PLAYER_HIT مرة واحدة + نكشف دالة للتجربة/الرن
  try {
    if (!window.__PHHURT_BOUND) {
      window.__PHHURT_BOUND = 1;
      on(EV.PLAYER_HIT, d => { try { hudHurt(d && d.damage, d && d.from); } catch (e) {} });
    }
    window.__PHHURT = (n, from) => { hudHurt(n, from); return { total: HURT.total, lvl: HURT.lvl }; };
    window.__PHHURTSTATS = () => ({ total: HURT.total, lvl: HURT.lvl, last: HURT.last, arcDeg: HURT.arcDeg,
      vigOpacity: el.dmg ? (+el.dmg.style.opacity || 0) : 0, arcOpacity: el.arc ? (+el.arc.style.opacity || 0) : 0 });
    window.__KF = (k, v, w) => { try { el.killFeed(k, v, w); } catch (e) {} };
  } catch (e) {}

  // قرار ١٢:٢٦: بانل النتيجة بقى ظاهر (شريط ببجي فوق) — الـObserver اللي كان بيمسح #modehud اتشال

  // قرار ٨:١٥: زرار المايك بتاع وكيل الصوت — بنستخدم عنصره (__NET.micNode) مش زرار جديد
  const placeMic = () => {
    try {
      const n = window.__NET && window.__NET.micNode ? window.__NET.micNode() : null;
      if (!n) return;
      n.style.position = 'fixed';
      // قرار ٨:٤٦ — المايك بعيد عن أي نص: شمال تحت الميني-ماب فوق عصا الحركة
      n.style.left = '1.2vw'; n.style.top = '38vh';
      n.style.right = 'auto'; n.style.bottom = 'auto';
      n.style.width = '46px'; n.style.height = '46px';
      n.style.zIndex = '40';
      n.setAttribute('data-hud-id', 'mic');
      if (n.parentNode !== document.body) document.body.appendChild(n);
    } catch (e) {}
  };
  placeMic(); setTimeout(placeMic, 1500); setInterval(placeMic, 4000);

  // قرار ٨:٣٦ — اسم اللاعب الصغير فوق شريط الصحة، ومن غير كلمة «الفريق» في القايمة
  const syncName = () => {
    try {
      const pl = (window.__MENU && window.__MENU.player && window.__MENU.player()) || {};
      const nm = (pl.name || '').trim();
      if (nm && hpName.textContent !== nm) hpName.textContent = nm;
      const rows = document.getElementById('sq-rows');
      if (rows) for (const c of rows.children) {
        const t = (c.textContent || '').trim();
        const head = t.indexOf('الفريق') === 0 || t.indexOf('Team') === 0;
        if (head && c.style.display !== 'none') c.style.display = 'none';
      }
    } catch (e) {}
  };
  syncName(); setTimeout(syncName, 800); setInterval(syncName, 1500);

  // خريطة صغيرة
  const mapBox = mk('div', 'ph-map', 'position:absolute');
  mapBox.className = 'pn';
  mapCanvas = mk('canvas');
  mapBox.appendChild(mapCanvas);
  root.appendChild(mapBox);
  ctx2d = mapCanvas.getContext('2d');

  // بوصلة
  const comp = mk('div', 'ph-comp');
  comp.className = 'pn';
  const cc = mk('canvas');
  comp.appendChild(cc);
  root.appendChild(comp);
  el.comp = cc;
  el.compCtx = cc.getContext('2d');

  const ico = (id, cls) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('class', cls || 'hud-icon');
    const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    u.setAttribute('href', '#' + id);
    s.appendChild(u);
    return s;
  };

  // صحة
  const hp = mk('div', 'ph-hp');
  hp.className = 'pn';
  const hpFill = mk('div', 'ph-hpfill');
  const hpTx = mk('div', 'ph-hptx');
  hp.appendChild(hpFill); hp.appendChild(hpTx);
  try { hp.appendChild(ico('icon_health', 'hud-icon')); hp.lastChild.id = 'ph-hpicon'; } catch (e) {}
  root.appendChild(hp);
  el.hpFill = hpFill; el.hpTx = hpTx;

  // خوذة ودستة شمال شريط الصحة (ببجي) — رسمنا، مش أصول من ببجي
  const HELM_SVG = '<svg viewBox="0 0 24 24"><path d="M12 3.1c-4.9 0-8.9 4.1-8.9 9.2v1.6h17.8v-1.6c0-5.1-4-9.2-8.9-9.2z" fill="currentColor"/><path d="M3.7 15.2h16.6l-2.2 5.2H5.9z" fill="currentColor" opacity=".55"/><path d="M6.7 13.2h10.6v1.5H6.7z" fill="#000" opacity=".45"/></svg>';
  const VEST_SVG = '<svg viewBox="0 0 24 24"><path d="M8.6 3.4 12 4.9l3.4-1.5 4.1 2v6.3c0 4.2-2.6 7.6-7.5 9.1-4.9-1.5-7.5-4.9-7.5-9.1V5.4z" fill="currentColor"/><path d="M12 6.8v12.1c2.5-.9 3.9-2.5 4.5-4.4V6.9z" fill="#000" opacity=".2"/><path d="M9.5 8.6h5v2.1h-5z" fill="#000" opacity=".32"/></svg>';
  const gear = mk('div'); gear.id = 'ph-gear';
  const mkGear = (svg) => {
    const d = mk('div'); d.className = 'gi';
    d.innerHTML = svg + '<span class="lv"></span><span class="dur"><i></i></span>';
    gear.appendChild(d); return d;
  };
  el.gearH = mkGear(HELM_SVG); el.gearV = mkGear(VEST_SVG);
  gear.style.display = 'flex';
  root.appendChild(gear);
  // شريط البوست/الطاقة فوق شريط الصحة
  const boostEl = mk('div'); boostEl.id = 'ph-boost';
  boostEl.innerHTML = '<i></i>';
  root.appendChild(boostEl); el.boost = boostEl;

  // زرار الجري التلقائي (ببجي): بيبدّل من player.toggleAutoRun، وحالته من window.__MOVE
  const arEl = mk('div'); arEl.id = 'ph-autorun';
  arEl.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="15.2" cy="4.9" r="2.2"/><path d="M14.6 8.3 9.9 10.7l-1.5 4.5"/><path d="M14.6 8.3l3.3 1.9.9 3.3"/><path d="M12.7 10.3 9.1 13.6l2.5 2.6 1.1 3.9"/><path d="M11.7 16.1l-3.5 1.6-1.6 3.3"/></svg>';
  const arFire = e => {
    if (e && e.preventDefault) e.preventDefault();
    if (document.body && document.body.classList.contains('btnedit')) return;
    try { af.ui('click'); } catch (_) {}
    try { const p = get('player'); if (p && p.toggleAutoRun) p.toggleAutoRun(); } catch (_) {}
  };
  arEl.addEventListener('touchstart', arFire, { passive: false });
  arEl.addEventListener('click', arFire);
  /* ٨ ديسمبر: أزرار الصوت — مايك · سبيكر · كتم الكل. الحالة بتتنشر في window.__VOICE
     عشان طبقة الشبكة (voice.js) تقراها؛ الموديول موجود بس محدش موصّله لسه. */
  const vbox = document.createElement('div'); vbox.className = 'ph-voice';
  const VICON = {
    mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" stroke="#fff" stroke-width="2" fill="none"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    spk: '<svg viewBox="0 0 24 24"><path d="M4 9.5h3.2L12 5.5v13L7.2 14.5H4z" stroke="#fff" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.6 7.6 0 0 1 0 11" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    all: '<svg viewBox="0 0 24 24"><path d="M4 9.5h3.2L12 5.5v13L7.2 14.5H4z" stroke="#fff" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M16 9.5l5 5M21 9.5l-5 5" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
  };
  /* ٨ ديسمبر (طلب علي): الزرار بيكلّم netplay الحقيقي — __NET.mic('off'|'all') — والحالة بتتقرا
     من __NET.micState().muted مش من تخمين محلي. السماعة/الكتم الكل مش بيظهروا غير لما
     __NET.ear موجود، عشان مفيش زرار بيوعد بحاجة مش بيعملها. */
  const netMic = v => { try { const N = window.__NET; if (N && typeof N.mic === 'function') return N.mic(v); } catch (e) {} return null; };
  const netEar = v => { try { const N = window.__NET; if (N && typeof N.ear === 'function') return N.ear(v); } catch (e) {} return null; };
  const hasEar = () => { try { return !!(window.__NET && typeof window.__NET.ear === 'function'); } catch (e) { return false; } };
  const micMutedNow = () => { try { const N = window.__NET; const st = N && N.micState && N.micState(); if (st) return !!st.muted; } catch (e) {} return null; };
  const earOffNow = () => {
    try {
      const N = window.__NET; if (!N || typeof N.ear !== 'function') return null;
      const st = N.ear(); if (!st) return null;
      if (typeof st === 'object') return !!(st.muted != null ? st.muted : st.off);
    } catch (e) {}
    return null;
  };
  /* بنكتب في كائن window.__VOICE الموجود نفسه — لو جسر الـ٢٥٠ مللي استبدله، بنلاقي الجديد
     ونكتب فيه، فمفيش كتابة على كائن ميت. القيم كلها من netplay، فالطرفين متفقين. */
  const voiceState = () => {
    let o = null;
    try { o = window.__VOICE; } catch (e) {}
    if (!o || typeof o !== 'object') { o = { mic: 1, spk: 1, all: 0 }; try { window.__VOICE = o; } catch (e) {} }
    const mm = micMutedNow(); if (mm != null) o.mic = mm ? 0 : 1;
    const eo = earOffNow(); if (eo != null) o.spk = eo ? 0 : 1;
    o.all = (o.mic === 0 && o.spk === 0) ? 1 : 0;
    return o;
  };
  const paintVoice = () => {
    const st = voiceState(); const ear = hasEar();
    ['mic', 'spk', 'all'].forEach(k => {
      const e2 = document.getElementById('ph-v-' + k);
      if (!e2) return;
      e2.classList.toggle('off', !st[k]);
      e2.classList.toggle('na', k !== 'mic' && !ear);
    });
    return st;
  };
  ['mic', 'spk', 'all'].forEach(k => {
    const b = document.createElement('div');
    b.className = 'vb';
    b.id = 'ph-v-' + k;
    b.dataset.vk = k;
    b.innerHTML = VICON[k];
    vbox.appendChild(b);
  });
  root.appendChild(vbox); el.voice = vbox;
  try { paintVoice(); } catch (e) {}
  if (!window.__VOICEHOOK) {
    window.__VOICEHOOK = 1;
    const vTap = e => {
      const t = e.target && e.target.closest && e.target.closest('#ph-v-mic,#ph-v-spk,#ph-v-all');
      if (!t) return;
      try { if (e.cancelable) e.preventDefault(); } catch (er) {}
      const k = t.dataset.vk;
      if (k === 'mic') {
        const st = (() => { try { return window.__NET && window.__NET.micState ? window.__NET.micState() : null; } catch (er) { return null; } })();
        const m = st ? !!st.muted : false;
        const mode = (st && st.mode && st.mode !== 'off') ? st.mode : 'team';   // رجّع نفس نطاق اللي يسمعك، متوسّعش لحد
        netMic(m ? mode : 'off');
      }
      else if (k === 'spk') { if (!hasEar()) return; netEar(earOffNow() ? 'on' : 'off'); }
      else {
        const vs = voiceState();
        const allOn = vs.mic === 1 && vs.spk === 1;
        const st2 = (() => { try { return window.__NET && window.__NET.micState ? window.__NET.micState() : null; } catch (er) { return null; } })();
        const md = (st2 && st2.mode && st2.mode !== 'off') ? st2.mode : 'team';
        netMic(allOn ? 'off' : md);
        if (hasEar()) netEar(allOn ? 'off' : 'on');
      }
      try { paintVoice(); } catch (er) {}
    };
    document.addEventListener('click', vTap, true);
    document.addEventListener('touchstart', vTap, { capture: true, passive: false });
  }
  /* ٨ ديسمبر (طلب علي): Peek — زرارين شمال/يمين بينشروا window.__PEEK = 'l'|'r'|null
     وكلاس على الـbody (peek-l / peek-r). الكاميرا/اللاعب هما اللي بيقرروا يعملوا إيه؛ مفيش ميكانيكا محلية. */
  const pbox = document.createElement('div'); pbox.className = 'ph-peek';
  const PICON = {
    l: '<svg viewBox="0 0 24 24"><path d="M17 5.5a7.4 7.4 0 0 0 0 13" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M11 8l-3.6 4L11 16" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    r: '<svg viewBox="0 0 24 24"><path d="M7 5.5a7.4 7.4 0 0 1 0 13" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M13 8l3.6 4L13 16" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  ['l', 'r'].forEach(k => {
    const b = document.createElement('div');
    b.className = 'pb';
    b.id = 'ph-peek-' + k;
    b.innerHTML = PICON[k];
    pbox.appendChild(b);
  });
  root.appendChild(pbox); el.peek = pbox;
  try { if (window.__PEEK === undefined) window.__PEEK = null; } catch (e) {}
  if (!window.__PEEKHOOK) {
    window.__PEEKHOOK = 1;
    const setP = v => {
      window.__PEEK = v;
      try { const b = document.body.classList; b.remove('peek-l'); b.remove('peek-r'); if (v === 'l') b.add('peek-l'); else if (v === 'r') b.add('peek-r'); } catch (e) {}
      ['l', 'r'].forEach(k => { const e2 = document.getElementById('ph-peek-' + k); if (e2) e2.classList.toggle('on', v === k); });
    };
    const pDown = e => {
      const t = e.target && e.target.closest && e.target.closest('#ph-peek-l,#ph-peek-r');
      if (!t) return;
      try { if (e.cancelable) e.preventDefault(); } catch (er) {}
      setP(t.id === 'ph-peek-l' ? 'l' : 'r');
    };
    const pUp = () => { if (window.__PEEK) setP(null); };
    document.addEventListener('pointerdown', pDown, true);
    document.addEventListener('touchstart', pDown, { capture: true, passive: false });
    document.addEventListener('pointerup', pUp, true);
    document.addEventListener('pointercancel', pUp, true);
    document.addEventListener('touchend', pUp, true);
    document.addEventListener('touchcancel', pUp, true);
    window.addEventListener('blur', pUp);
  }
  root.appendChild(arEl); el.autorun = arEl;
  /* ٨ ديسمبر (طلب علي): زرار الجري بقى toggle — دوسة تشغّل، دوسة تاني توقف، والعصا/القعود/الانبطاح بيلغوه
     (الإلغاء نفسه في player.js: أي لمسة عصا بتصفّر autoRun). */
  const tapRun = e => {
    if (e && e.preventDefault) e.preventDefault();
    try { af.ui('click'); } catch (_) {}
    try { const pl = get('player'); if (pl && pl.toggleAutoRun) pl.toggleAutoRun(); } catch (er) {}
  };
  arEl.addEventListener('click', tapRun);
  arEl.addEventListener('touchstart', tapRun, { passive: false });
  /* لو hud اتعاد بناؤه، الزرار بيتبني من جديد — فالحراسة مفوّضة على document كمان
     عشان الزرار مايفضلش ميت لو العنصر اتستبدل. */
  if (!window.__RUNHOOK) {
    window.__RUNHOOK = 1;
    const deleg = e => {
      const t = e.target && e.target.closest && e.target.closest('#ph-autorun');
      if (!t) return;
      try { if (e.cancelable) e.preventDefault(); } catch (er) {}
      try { af.ui('click'); } catch (er) {}
      try { const pl = get('player'); if (pl && pl.toggleAutoRun) pl.toggleAutoRun(); } catch (er) {}
    };
    document.addEventListener('click', deleg, true);
    document.addEventListener('touchstart', deleg, { capture: true, passive: false });
  }
  // تعريف العدو وقت التصويب: إطار + اسم + شريط دم
  const enEl = mk('div'); enEl.id = 'ph-enemy';
  enEl.innerHTML = '<div class="ol"></div>';
  root.appendChild(enEl); el.enemy = enEl;

  // رصاص
  const ammo = mk('div', 'ph-ammo');
  ammo.className = 'pn';
  const mag = mk('div', 'ph-mag');
  const wn = mk('div', 'ph-wn');
  try { ammo.appendChild(ico('icon_ammo')); } catch (e) {}
  ammo.appendChild(mag); ammo.appendChild(wn);
  // سطر السلاح التاني (سلوت ٢) — بيبان بس لما يكون معاه سلاح تاني
  const w2 = mk('div');
  w2.id = 'ph-w2';
  ammo.appendChild(w2);
  root.appendChild(ammo);
  el.mag = mag; el.wn = wn; el.w2 = w2;

  // بانديرا المنطقة الزرقاء
  const zone = mk('div');
  zone.id = 'ph-zone';
  zone.innerHTML = '<i class="zi"></i><span class="zt"></span>';
  root.appendChild(zone);
  el.zone = zone;
  el.zoneTx = zone.querySelector('.zt');

  // عداد وقت الماتش (أحمر)
  const tm = mk('div');
  tm.id = 'ph-time';
  tm.textContent = '';
  root.appendChild(tm);
  el.time = tm;
  try { const wi = ico('icon_weapon'); wi.style.width = '2vmin'; wi.style.height = '2vmin'; wn.appendChild(wi); } catch (e) {}

  // سجل القتل
  const kf = mk('div', 'ph-kf');
  root.appendChild(kf);
  el.kf = kf;

  // قسم damage feedback — ملكي: الشاشة الحمرا + قوس الاتجاه + عدّاد القتلات
  const dmgEl = mk('div', 'ph-dmg'); root.appendChild(dmgEl); el.dmg = dmgEl;
  const ARC_HTML = '<i><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="34.9 217" transform="rotate(-115 50 50)"/></svg></i>';
  const arcEl = mk('div', 'ph-arc'); arcEl.innerHTML = ARC_HTML + ARC_HTML; root.appendChild(arcEl); el.arc = arcEl;
  const kfc = mk('div'); kfc.id = 'ph-kfcnt'; kfc.textContent = ''; root.appendChild(kfc); el.kfcnt = kfc;
  /* ===== كيل-فيد (ببجي: اسم ضرب اسم بسلاح، فوق شمال) =====
     الـCSS كان موجود من زمان بس مفيش عنصر ولا كود بيبني صفوف — ده اللي بيبنيه.
     اللي بيغذّيه هو حدث القتل بره hud.js (main.js) — دالة عامة: killFeed(killer, victim, weapon). */
  const kfEl = mk('div'); kfEl.id = 'ph-kf'; root.appendChild(kfEl); el.kf = kfEl;
  /* ===== عدد الأحياء جنب الميني ماب (ببجي: رقم واحد كبير) ===== */
  /* ===== أتاتشمنتس السلاح الحالي تحت الميني ماب (ببجي) ===== */
  const attEl = mk('div'); attEl.id = 'ph-att'; root.appendChild(attEl); el.att = attEl;
  const ATT_ICON = {
    optic: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="none" stroke="#fff" stroke-width="2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
    muzzle: '<svg viewBox="0 0 24 24"><rect x="7" y="8" width="10" height="8" rx="3" fill="none" stroke="#fff" stroke-width="2"/><path d="M4 12h3M17 12h3" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
    grip: '<svg viewBox="0 0 24 24"><path d="M9 4v9l3 7 3-7V4" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>',
    mag: '<svg viewBox="0 0 24 24"><path d="M8 4h8v10l-3 6h-2l-3-6z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>',
    stock: '<svg viewBox="0 0 24 24"><path d="M4 9h9l7-3v12l-7-3H4z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>',
    laser: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="#fff"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>',
    light: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="none" stroke="#fff" stroke-width="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };
  let attSig = '';
  setInterval(() => {
    try {
      const A = (typeof window !== 'undefined') ? window.__ATT : null;
      if (!A) return;
      const P = (typeof window !== 'undefined' && window.__PLAYER && window.__PLAYER.P) || null;
      let wid = null;
      try { if (window.__WPN && window.__WPN.state) wid = (window.__WPN.state() || {}).id || null; } catch (e) {}
      if (!wid) wid = (window.__W && window.__W.id) || (P && (P.wid || P.weaponId)) || null;
      if (!wid) return;
      const m = A(wid) || {};
      const keys = (window.__SLOTS || Object.keys(m)).filter(k => m[k]);
      const sig = wid + '|' + keys.map(k => k + ':' + m[k]).join(',');
      if (sig === attSig) return;
      attSig = sig;
      attEl.innerHTML = keys.map(k => '<i class="at" title="' + m[k] + '">' + (ATT_ICON[k] || '') + '</i>').join('');
    } catch (e) {}
  }, 600);
  const aliveEl = mk('div'); aliveEl.id = 'ph-alive';
  aliveEl.innerHTML = '<b>0</b><i>أحياء</i>';
  root.appendChild(aliveEl); el.alive = aliveEl;
  const aliveNum = aliveEl.querySelector('b');
  setInterval(() => {
    try {
      /* أونلاين الأول: عدد لاعيبة الغرفة من netplay (window.__NET.state().players).
         لو مفيش غرفة، نعدّ البوتات الحية + اللاعب. */
      let total = -1;
      try {
        const NET = (typeof window !== 'undefined') ? window.__NET : null;
        if (NET && NET.state) {
          const st = NET.state();
          if (st && st.players && st.players.length) total = st.players.length;
        }
      } catch (e) {}
      if (total < 0) {
        const T = (typeof window !== 'undefined') ? window.__T : null;
        let n = 0;
        if (T && T.bots) n = (T.bots || []).filter(b => b && b.alive !== false).length;
        else if (T && T.botsState) n = (T.botsState() || []).filter(b => b && b.alive !== false).length;
        const P = (typeof window !== 'undefined' && window.__PLAYER && window.__PLAYER.P) || null;
        total = n + (P && !P.dead ? 1 : 0);
      }
      const txt = String(total);
      if (aliveNum.textContent !== txt) aliveNum.textContent = txt;
    } catch (e) {}
  }, 500);
  el.killFeed = function (killer, victim, weapon) {
    try {
      const row = document.createElement('div'); row.className = 'row';
      const k = document.createElement('b'); k.className = 'a'; k.textContent = String(killer || '—');
      const w = document.createElement('span'); w.className = 'w'; w.textContent = String(weapon || '');
      const v = document.createElement('b'); v.className = 'e'; v.textContent = String(victim || '—');
      row.appendChild(k); if (weapon) row.appendChild(w); row.appendChild(v);
      for (const old of kfEl.children) old.classList.add('old');
      kfEl.prepend(row);
      while (kfEl.children.length > 5) kfEl.lastElementChild.remove();
      setTimeout(() => { try { row.remove(); } catch (e) {} }, 8000);
    } catch (e) {}
  };
  // كسر الدرع/الخوذة: ومضة + لافتة (بتتنادى من lootinv.absorb)
  const armF = mk('div'); armF.id = 'ph-armflash'; root.appendChild(armF); el.armFlash = armF;
  const armT = mk('div'); armT.id = 'ph-armtx'; armT.textContent = ''; root.appendChild(armT); el.armTx = armT;
  let armTxT = 0;
  try {
    window.__PHARMORBREAK = (kind, lvl) => {
      if (el.armFlash) { el.armFlash.classList.remove('on'); void el.armFlash.offsetWidth; el.armFlash.classList.add('on'); }
      if (el.armTx) {
        el.armTx.textContent = (kind === 'helmet' ? 'الخوذة اتكسرت' : 'السترة اتكسرت') + (lvl ? ' — مستوى ' + ad(lvl) : '');
        el.armTx.classList.add('on');
        clearTimeout(armTxT);
        armTxT = setTimeout(() => { try { el.armTx.classList.remove('on'); } catch (e) {} }, 1600);
      }
      return true;
    };
  } catch (e) {}

  // أعمدة الأزرار
  const slots = mk('div', 'ph-slots');
  /* خانات السلاح زي ببجي: الخانة الأولى = اللي في إيدك، التانية = السلاح التاني.
     دوسة على التانية تبدّل، ودوسة على اللي في إيدك تحطه على الضهر (حالة __STOW). */
  const stow = { on: 0 };
  const tapSlot = (i) => {
    if (i === 0) {
      stow.on = stow.on ? 0 : 1;
      try { window.__STOW = stow.on; } catch (e) {}
      try { document.body.classList.toggle('stowed', !!stow.on); } catch (e) {}
      try {
        const e0 = el['sl0'];
        if (e0) { e0.classList.toggle('stowed', !!stow.on); e0.style.opacity = stow.on ? '.55' : '1'; }
      } catch (e) {}
      return;
    }
    if (hooks.onSlot) hooks.onSlot(i);
  };
  for (let i = 0; i < 2; i++) {   // قرار ١٠:١٠ — خانتين سلاح بس زي ببجي
    const b = mk('div', 'ph-sl' + i);
    b.className = 'sl';
    b.addEventListener('touchstart', e => { e.preventDefault(); try{af.ui('click')}catch(_){} tapSlot(i); }, { passive: false });
    b.addEventListener('click', () => tapSlot(i));
    slots.appendChild(b);
    el['sl' + i] = b;
  }
  root.appendChild(slots);
  /* ٨ ديسمبر: فيه راسم تاني للخانات في نفس الملف (سطر ~١٧١٠) بيقرا s.W.slots الحقيقية،
     فهو المرجع. سيبنا راسمنا متوقف عشان الخانتين مايتخانقوش على نفس العنصر. */
  try { window.__STOW = 0; } catch (e) {}
  const act = mk('div', 'ph-move');
  // ترتيب العمود اليمين (مقيس على 915x412): y = 150 / 190 / 230 / 270، x = 868
  const ACT_SVG = {
    jump: '<svg viewBox="0 0 24 24" width="70%" height="70%"><circle cx="12" cy="9.4" r="2.3" fill="#fff"/><path d="M12 12.4v4.4" stroke="#fff" stroke-width="2.3" stroke-linecap="round"/><path d="M12 16.8 9.2 21M12 16.8 14.8 21" stroke="#fff" stroke-width="2.3" stroke-linecap="round"/><path d="M7.4 6.4 12 1.8l4.6 4.6" stroke="#fff" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    crouch: '<svg viewBox="0 0 24 24" width="70%" height="70%"><circle cx="11.4" cy="6.2" r="2.3" fill="#fff"/><path d="M11.4 9.2v3.4l-3.6 1.6" stroke="#fff" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.4 12.6h4.2l2.2 4.2" stroke="#fff" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.4 20.6h13.2" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M7.6 2.4 12 .8l4.4 1.6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/></svg>',
    prone: PRONE_SVG,
    use: '<svg viewBox="0 0 24 24" width="64%" height="64%"><path d="M12 3.4v9" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M8.3 9.2 12 13l3.7-3.8" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M4.6 16.5v3.4h14.8v-3.4" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    throw: '<svg viewBox="0 0 24 24" width="66%" height="66%"><path d="M3.5 18.5C5.5 10.5 14 8 19.5 11.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/><circle cx="20" cy="12.4" r="2.4" fill="#fff"/><path d="M4 18.5h3.2" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',
  };
  const acts = [
    { id: 'jump', t: 'قفز', top: '0vmin', fn: 'onJump' },
    { id: 'throw', t: 'ارمِ', top: '9.7vmin', fn: 'onThrow' },
    { id: 'use', t: 'التقط', top: '19.4vmin', fn: 'onUse' },
    { id: 'crouch', t: 'انحناء', top: '29.1vmin', fn: 'onCrouch' },
  ];
  for (const a of acts) {
    const b = mk('div', 'ph-a-' + a.id);
    b.className = 'ab';
    b.innerHTML = iconFix(ACT_SVG[a.id]) || a.t;   // نظام أيقونات واحد (سُمك ٢٫٢ + حد أسود)
    b.style.top = a.top;
    b.addEventListener('touchstart', e => { e.preventDefault(); if (document.body && document.body.classList.contains('btnedit')) return; try{af.ui('click')}catch(_){} if (hooks[a.fn]) hooks[a.fn](); }, { passive: false });
    b.addEventListener('click', () => { if (hooks[a.fn]) hooks[a.fn](); });
    act.appendChild(b);
    el['a' + a.id] = b;
  }
  root.appendChild(act);
  // ===== عمود الأزرار اليمين: مالكه hud.js. أي موديول بيضيف زر عبر registerAction =====
  const _regActs = new Map();
  el.registerAction = function (id, icon, cb, where) {
    try { if (_regActs.has(id)) el.removeAction(id); } catch (e) {}
    const b = mk('div', 'ph-a-' + id);
    b.className = 'ab ab-reg';
    b.setAttribute('data-act', String(id));
    /* الإنبطاح شكله في المرجع ٥٠×١٩: صندوق الـsvg مربّع ٨٣٪ والـviewBox عريض (٤٠×١٥) فبيطلع ٥٠×١٩ بالظبط */
    if (typeof icon === 'string' && icon.indexOf('<') === 0) b.innerHTML = iconFix(icon, id === 'prone' ? 0.83 : undefined);
    else if (icon) b.textContent = String(icon);
    // لافتة عربية تحت الأيقونة (قرار ٦:٣٣) — الأيقونة بتفضل، بنضيف الكلمة بس
    if (typeof icon === 'string' && icon.indexOf('<') === 0) {
    }
    const fire = e => { if (e && e.preventDefault) e.preventDefault(); try { af.ui('click'); } catch (_) {} try { if (cb) cb(); } catch (err) {} };
    b.addEventListener('touchstart', fire, { passive: false });
    b.addEventListener('click', fire);
    (where === 'aux' ? _auxBox() : act).appendChild(b);
    _regActs.set(id, b);
    return b;
  };
  el.removeAction = function (id) {
    const b = _regActs.get(id);
    if (b && b.parentNode) b.parentNode.removeChild(b);
    _regActs.delete(id);
  };
  el.listActions = function () { return [..._regActs.keys()]; };
  _el = el;
  el._hooks = hooks;
  // modules/hud.js هو اللي بيسجّل 'hud' في الـregistry. بنضيف الـAPI على نفس الكائن
  // هنا (وقت init) عشان get('hud').registerAction يشتغل لأي موديول بيستهلكه.
  try {
    const reg = (typeof get === 'function') ? get('hud') : null;
    if (reg && typeof reg === 'object') {
      reg.registerAction = el.registerAction;
      reg.removeAction = el.removeAction;
      reg.listActions = el.listActions;
      reg.setProneButton = setProneButton;
    }
  } catch (e) {}

  let _aux = null;
  function _auxBox() {
    if (!_aux || !_aux.parentNode) { _aux = mk('div', 'ph-aux'); root.appendChild(_aux); }
    return _aux;
  }
  // TODO: remove when combat.js and lootinv.js migrate to registerAction()
  // شيم مؤقت: بينقل أزرار القنبلة والجرد لعمودي ويخفي الأصل (مش بلمس كودهم).
  const SHIM_SVG = {
    grenade: '<svg class="hud-icon" viewBox="0 0 24 24"><path d="M9 6h6v2a6 6 0 1 1-6 0z"/><path d="M12 6V3"/><path d="M10 3h4"/></svg>',
    inventory: '<svg class="hud-icon" viewBox="0 0 24 24"><path d="M5 9h14v11H5z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>'
  };
  const _shimmed = [];
  function _shimActions() {
    const map = [
      { sel: '#li-btn', id: 'inventory', icon: SHIM_SVG.inventory, chip: null },
      { sel: '#gren_btn', id: 'grenade', icon: SHIM_SVG.grenade, chip: '#gren_chip' }
    ];
    for (const m of map) {
      const t = document.querySelector(m.sel);
      if (!t || t.dataset.saqrShim === '1') continue;
      t.dataset.saqrShim = '1';
      t.style.visibility = 'hidden';
      t.style.pointerEvents = 'none';
      const btn = el.registerAction(m.id, m.icon, () => { try { t.click(); } catch (e) {} }, 'aux');
      if (m.chip) { const c = document.querySelector(m.chip); if (c) { c.style.visibility = 'hidden'; c.style.pointerEvents = 'none'; } }
      _shimmed.push({ src: t, btn: btn, chip: m.chip ? document.querySelector(m.chip) : null });
    }
    for (const sh of _shimmed) {
      if (sh.chip && sh.btn) {
        const tx = (sh.chip.textContent || '').trim();
        const num = (tx.match(/[\u0660-\u0669\u06f0-\u06f9]+/) || [''])[0];
        let cap = sh.btn.querySelector('.cap2');
        if (num) {
          if (!cap) { cap = document.createElement('span'); cap.className = 'cap2'; sh.btn.appendChild(cap); }
          cap.textContent = num;
        } else if (cap) cap.remove();
      }
    }
  }
  try { setTimeout(_shimActions, 1500); setInterval(_shimActions, 2500); } catch (e) {}
  ensureRotate();

  // زر إطلاق تاني على الشمال (زي ببجي): نفس P.firing بتاع زر اليمين
  const fl = mk('div', 'ph-fl');
  // قرار ٨:٠٠: زرار النار أيقونة رصاصة مرسومة، مش كلمة
  { const bi = document.createElement('i'); bi.className = 'bul'; fl.appendChild(bi); }
  let flId = null;
  const flOn = e => {
    e.preventDefault();
    if (flId !== null) return;
    flId = e.changedTouches ? e.changedTouches[0].identifier : 'mouse';
    fl.classList.add('on');
    if (lastP) lastP.firing = 1;
    try { if (hooks.onFire) hooks.onFire(true); } catch (_) {}
  };
  const flOff = e => {
    if (flId === null) return;
    if (e.changedTouches) {
      let mine = false;
      for (const t of e.changedTouches) if (t.identifier === flId) mine = true;
      if (!mine) return;
    }
    flId = null;
    fl.classList.remove('on');
    if (lastP) lastP.firing = 0;
    try { if (hooks.onFire) hooks.onFire(false); } catch (_) {}
  };
  fl.addEventListener('touchstart', flOn, { passive: false });
  fl.addEventListener('touchend', flOff);
  fl.addEventListener('touchcancel', flOff);
  fl.addEventListener('mousedown', flOn);
  addEventListener('mouseup', flOff);
  root.appendChild(fl);
  el.fl = fl;

  // زر العين فوق يمين: يبدّل أول/تالت شخص
  const eye = mk('div', 'ph-eye');
  eye.innerHTML = '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const toggleView = e => {
    if (e) e.preventDefault();
    viewMode = viewMode === 'fps' ? 'tps' : 'fps';
    eye.classList.toggle('tp', viewMode === 'tps');
    if (lastP) lastP.view = viewMode;
    try { af.ui('click'); } catch (_) {}
    try { if (hooks.onView) hooks.onView(viewMode); } catch (_) {}
    try { window.dispatchEvent(new CustomEvent('saqr:view', { detail: { mode: viewMode } })); } catch (_) {}
  };
  try { window.addEventListener('saqr:view', ev => { const m = ev && ev.detail && ev.detail.mode; if (m === 'fps' || m === 'tps') { viewMode = m; eye.classList.toggle('tp', m === 'tps'); if (lastP) lastP.view = m; } }); } catch (_) {}
  // لافتة عربية لزرار المنظور (قرار ٦:٣٣)
  eye.addEventListener('touchstart', toggleView, { passive: false });
  eye.addEventListener('click', () => toggleView());
  root.appendChild(eye);
  el.eye = eye;

  try {
    mapBox.style.pointerEvents = 'auto';
    const openMap = ev => { try { if (ev) ev.preventDefault(); } catch (e) {} toggleBigMap(); };
    mapBox.addEventListener('touchstart', openMap, { passive: false });
    mapBox.addEventListener('click', openMap);
  } catch (e) {}
  try { buildBigMap(); } catch (e) {}
  window.__PHUD = () => ({ kills: myKills, feed: kills.length, hp: el.hpTx.textContent, mag: el.mag.textContent, wn: el.wn.textContent });
  window.__PHKF = (a, b, h, w, ka, va) => pushKill(a, b, h, { w, ka, va });
}


// ============================ شاشة الخريطة الكبيرة ============================
// الإطار والأزرار والعلامات هنا؛ الخريطة نفسها بترسمها modules/minimap.js على كانفس كبير.
const BM = { on: false, zoom: 1, mark: null, cv: null, ctx: null, box: null, last: 0 };
function buildBigMap() {
  if (typeof document === 'undefined' || BM.root) return BM.root;
  const ov = document.createElement('div');
  ov.id = 'ph-bigmap';
  ov.innerHTML =
    '<div class="bm-box"><canvas class="bm-cv"></canvas></div>' +
    '<div class="bm-tag">الخريطة</div>' +
    // قرار ٦:٣٣: لافتة عربية جنب كل زرار أيقونة (تكبير/تصغير/إغلاق)
    '<div class="bm-btn bm-close" data-bm="close"><i></i></div>' +
    '<div class="bm-btn bm-zoom bm-zin" data-bm="zin">+</div>' +
    '<div class="bm-btn bm-zoom bm-zout" data-bm="zout">-</div>' +
    '<div class="bm-btn bm-bar l" data-bm="mark">علّم مكاني</div>' +
    '<div class="bm-btn bm-bar r" data-bm="clear">امسح العلامة</div>';
  document.body.appendChild(ov);
  BM.root = ov;
  BM.box = ov.querySelector('.bm-box');
  BM.cv = ov.querySelector('.bm-cv');
  BM.ctx = BM.cv.getContext('2d');
  ov.addEventListener('click', ev => {
    const b = ev.target.closest('[data-bm]');
    if (b) {
      const a = b.getAttribute('data-bm');
      if (a === 'close') closeBigMap();
      else if (a === 'zin') { BM.zoom = Math.min(2.5, BM.zoom + 0.5); layoutBigCanvas(); }
      else if (a === 'zout') { BM.zoom = Math.max(1, BM.zoom - 0.5); layoutBigCanvas(); }
      else if (a === 'clear') { BM.mark = null; }
      else if (a === 'mark') {
        const P = lastHudState && lastHudState.P;
        if (P && typeof P.x === 'number') BM.mark = { x: P.x, z: P.z };
        else BM.mark = BM.pending || null;
      }
      ev.preventDefault(); ev.stopPropagation();
      return;
    }
    if (ev.target === BM.cv || ev.target === BM.box) {
      // دوسة على الخريطة = علامة في المكان ده
      const r = BM.cv.getBoundingClientRect();
      const px = (ev.clientX - r.left) * (BM.cv.width / (r.width || 1));
      const py = (ev.clientY - r.top) * (BM.cv.height / (r.height || 1));
      if (BM.xf) {
        BM.pending = { x: BM.xf.ix(px), z: BM.xf.iz(py) };
        BM.mark = BM.pending;
      }
    }
  }, { passive: false });
  try {
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && BM.on) { closeBigMap(); e.preventDefault(); }
      else if ((e.key === 'm' || e.key === 'M') && !e.repeat) toggleBigMap();
    });
  } catch (e) {}
  return ov;
}
// نفس تحويل modules/minimap.js بالظبط: حدود الخريطة الحقيقية + أقل مقياس للاتجاهين
function bigMapXf(s, w, h) {
  let b = null;
  try {
    const id = (s && s.mapJson && s.mapJson.meta && s.mapJson.meta.map_id) || (s && s.map) || '';
    const M = mm.meta && mm.meta();
    const hit = M && M.maps && M.maps[id];
    b = hit && hit.bounds;
  } catch (e) {}
  const bx0 = (b && b.min) ? b.min[0] : -125, bz0 = (b && b.min) ? b.min[1] : -125;
  const bx1 = (b && b.max) ? b.max[0] : 125, bz1 = (b && b.max) ? b.max[1] : 125;
  const sc = Math.min(w / Math.max(1, bx1 - bx0), h / Math.max(1, bz1 - bz0));
  const cx = (bx0 + bx1) / 2, cz = (bz0 + bz1) / 2;
  return {
    sc, bx0, bz0, bx1, bz1,
    tx: x => w / 2 + (x - cx) * sc,
    tz: z => h / 2 - (z - cz) * sc,
    ix: px => cx + (px - w / 2) / sc,
    iz: py => cz - (py - h / 2) / sc,
  };
}
function layoutBigCanvas() {
  if (!BM.box || !BM.cv) return;
  const bw = BM.box.clientWidth, bh = BM.box.clientHeight;
  const w = Math.round(bw * BM.zoom), h = Math.round(bh * BM.zoom);
  BM.cv.style.width = w + 'px'; BM.cv.style.height = h + 'px';
  BM.cv.style.left = Math.round(-(w - bw) / 2) + 'px';
  BM.cv.style.top = Math.round(-(h - bh) / 2) + 'px';
  BM.cv.width = w; BM.cv.height = h;
}
export function openBigMap() {
  buildBigMap();
  if (!BM.root) return;
  BM.on = true;
  BM.root.classList.add('on');
  layoutBigCanvas();
  drawBigMap(lastHudState);
}
export function closeBigMap() {
  BM.on = false;
  if (BM.root) BM.root.classList.remove('on');
}
export function toggleBigMap() { if (BM.on) closeBigMap(); else openBigMap(); }

let lastHudState = null;
function drawBigMap(s) {
  if (!BM.on || !BM.cv || !s) return;
  const g = BM.ctx, w = BM.cv.width, h = BM.cv.height;
  if (w < 4 || h < 4) return;
  const st = Object.assign({}, s);
  if (typeof window !== 'undefined' && typeof window.__BOTS === 'function') {
    try {
      const raw = window.__BOTS() || [];
      const pTeam = (st.P && typeof st.P.team === 'number') ? st.P.team : 0;
      st.bots = raw.map(b => {
        const team = (b && (b.team | 0)) || 0;
        const mate = team === pTeam;
        const pos = b && b.m && b.m.position;
        // ٠ = حليف · ١ = عدو — minimap.js بيقرا team!==0 على إنه عدو، فبنوحّد الرقم هنا
        // عشان اللونين يبقوا متطابقين في الميني ماب والخريطة الكبيرة.
        return { team: mate ? 0 : 1, mate, x: b.x, z: b.z, alive: b.alive,
                 // قرار ٥:٤٣: الأعداء بيبانوا على الميني ماب والخريطة الكبيرة دايماً (أحمر)
                 m: { position: pos, visible: true } };
      });
    } catch (e) {}
  }
  try { mm.draw(g, w, h, st); } catch (e) { g.fillStyle = '#0b1018'; g.fillRect(0, 0, w, h); }
  try { drawMapMarks(g, w, h, st); } catch (e) {}
  const xf = bigMapXf(s, w, h);
  BM.xf = xf;
  const tx = xf.tx, tz = xf.tz;
  // شبكة حروف/أرقام جوه مساحة الخريطة نفسها
  const mx0 = tx(xf.bx0), mx1 = tx(xf.bx1), my0 = tz(xf.bz1), my1 = tz(xf.bz0);
  const cells = 8;
  g.save();
  g.beginPath(); g.rect(mx0, my0, mx1 - mx0, my1 - my0); g.clip();
  g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 1;
  g.font = '700 ' + Math.round(Math.max(9, h * 0.024)) + "px 'Cairo',system-ui";
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(255,255,255,.55)';
  const cw = (mx1 - mx0) / cells, ch = (my1 - my0) / cells;
  for (let i = 1; i < cells; i++) {
    const x = mx0 + cw * i, y = my0 + ch * i;
    g.beginPath(); g.moveTo(x, my0); g.lineTo(x, my1); g.stroke();
    g.beginPath(); g.moveTo(mx0, y); g.lineTo(mx1, y); g.stroke();
  }
  g.restore();
  g.save();
  g.font = '700 ' + Math.round(Math.max(9, h * 0.026)) + "px 'Cairo',system-ui";
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(255,255,255,.6)';
  for (let i = 0; i < cells; i++) {
    const cx2 = mx0 + cw * (i + 0.5), cy2 = my0 + ch * (i + 0.5);
    const L = String.fromCharCode(65 + i);
    g.fillText(L, cx2, my0 + ch * 0.16);
    g.fillText(L, cx2, my1 - ch * 0.16);
    g.fillText(String(i + 1), mx0 + cw * 0.16, cy2);
    g.fillText(String(i + 1), mx1 - cw * 0.16, cy2);
  }
  g.restore();
  // علامة
  if (BM.mark) {
    const mx = tx(BM.mark.x), mz = tz(BM.mark.z);
    g.save();
    g.fillStyle = '#ffd34d';
    g.beginPath(); g.moveTo(mx, mz); g.lineTo(mx - 7, mz - 16); g.lineTo(mx + 7, mz - 16); g.closePath(); g.fill();
    g.beginPath(); g.arc(mx, mz - 19, 6, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#00000066'; g.lineWidth = 1.5; g.stroke();
    g.restore();
  }
  // سهم اللاعب
  try {
    const P = s.P;
    if (P && typeof P.x === 'number') {
      const px = tx(P.x), pz = tz(P.z);
      const yaw = P.yaw || 0;
      g.save();
      g.translate(px, pz); g.rotate(-yaw);
      g.fillStyle = '#5ce65c'; g.strokeStyle = '#08320a'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(0, -11); g.lineTo(8, 8); g.lineTo(0, 4); g.lineTo(-8, 8); g.closePath();
      g.fill(); g.stroke();
      g.restore();
    }
  } catch (e) {}
}

// سجل القتل زي ببجي: كل سطر «قاتل [سلاح] مقتول»، الحليف أخضر والعدو أحمر،
// آخر ٦ سطور بس والأقدم بيبهت وبعدها بيتشال.
const KF_MAX = 6, KF_TTL = 9000;
let myKills = 0, curW = '', kfTimer = null;
const kfEsc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// فريق الاسم: 0 حليف، 1 عدو، -1 مش معروف. نفس قاعدة minimap.js (team===0 حليف).
function kfTeam(name) {
  try {
    if (!name || name === 'أنت' || name === 'انت') return 0;
    const P = (typeof window !== 'undefined' && window.__PLAYER && window.__PLAYER.P) || null;
    if (P && P.name && P.name === name) return P.team === 0 ? 0 : 1;
    const bs = (typeof window !== 'undefined' && window.__BOTS && window.__BOTS()) || [];
    const b = bs.find(x => x && x.name === name);
    if (b) return b.team === 0 ? 0 : 1;
  } catch (e) {}
  return -1;
}
const kfCls = t => (t === 0 ? 'a' : t === 1 ? 'e' : 'u');
function kfRender() {
  if (!el.kf) return;
  const now = performance.now();
  kills = kills.filter(k => now - k.t < KF_TTL).slice(0, KF_MAX);
  el.kf.innerHTML = kills.map((k, i) => {
    const w = k.w ? '<span class="w">' + kfEsc(k.w) + '</span>' : '<span class="u">×</span>';
    return '<div class="row' + (i >= KF_MAX - 2 ? ' old' : '') + '">'
      + '<b class="' + kfCls(k.ka) + '">' + kfEsc(k.killer) + '</b>' + w
      + '<span class="v ' + kfCls(k.va) + '">' + kfEsc(k.victim) + '</span>'
      + (k.head ? '<i class="hs" title="هيدشوت"></i>' : '') + '</div>';
  }).join('');
  try { window.__PHKILLS = myKills; } catch (e) {}
}
export function myKillCount() { return myKills; }
export function pushKill(killer, victim, head, o) {
  const opt = o || {};
  const P = (typeof window !== 'undefined' && window.__PLAYER && window.__PLAYER.P) || null;
  const byMe = !killer || killer === 'أنت' || killer === 'انت' || (P && P.name && P.name === killer);
  if (byMe) myKills++;
  kills.unshift({ killer, victim, head: !!head, w: opt.w || (byMe ? curW : ''),
    ka: opt.ka != null ? opt.ka : kfTeam(killer), va: opt.va != null ? opt.va : kfTeam(victim),
    t: performance.now() });
  kfRender();
  if (!kfTimer && typeof window !== 'undefined' && window.setInterval) kfTimer = window.setInterval(kfRender, 1000);
}

function sizeCanvas(c) {
  const r = c.getBoundingClientRect();
  const w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height));
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  return { w, h };
}

function drawMap(s) {
  if (!ctx2d) return;
  const { w, h } = sizeCanvas(mapCanvas);
  // الرسم كله في src/modules/minimap.js (pings + أسماء الأماكن + نقاط + لوت)
  // s.bots مش دايماً بيتعمّر من main.js — من غيره مفيش أصحاب ولا أعداء على الخريطة.
  const st = Object.assign({}, s);
  // __BOTS() هي المصدر الحيّ. البوتات البعيدة بتبقى m.visible=false (فلاج رندر)
  // فـminimap.js كان بيرميها وميعرضهاش على الخريطة. الزميل بيتعرض دايمًا، والعدو
  // بيفضل على فلاج الرؤية لحد ما قرار «الأعداء دايمًا» يتأكد.
  // s.mapJson مش دايماً بيوصل → minimap.js كان بيقع على حدود افتراضية ±125
  // والبوتات بره الحدود دي فبتتقص. بنمرّر معرّف الخريطة عشان يجيب حدودها الحقيقية.
  if (!st.mapJson && typeof mm.meta === 'function' && st.map) {
    try {
      const M = mm.meta();
      if (M && M.maps && M.maps[st.map]) st.mapJson = { meta: { map_id: st.map } };
    } catch (e) {}
  }
  if (typeof window !== 'undefined' && typeof window.__BOTS === 'function') {
    try {
      const raw = window.__BOTS() || [];
      const pTeam = (st.P && typeof st.P.team === 'number') ? st.P.team : 0;
      st.bots = raw.map(b => {
        const team = (b && (b.team | 0)) || 0;
        const mate = team === pTeam;
        const pos = b && b.m && b.m.position;
        // ٠ = حليف · ١ = عدو — minimap.js بيقرا team!==0 على إنه عدو، فبنوحّد الرقم هنا
        // عشان اللونين يبقوا متطابقين في الميني ماب والخريطة الكبيرة.
        return { team: mate ? 0 : 1, mate, x: b.x, z: b.z, alive: b.alive,
                 // قرار ٥:٤٣: الأعداء بيبانوا على الميني ماب والخريطة الكبيرة دايماً (أحمر)
                 m: { position: pos, visible: true } };
      });
    } catch (e) {}
  }
  try { window.__MMDBG = mm.draw(ctx2d, w, h, st); window.__MMDBG.botsIn = (st.bots || []).length; } catch (e) { mm.draw(ctx2d, w, h, st); }
  drawMapMarks(ctx2d, w, h, st);
}


// علامات فوق رسم minimap.js: نقط الفريق والأعداء كانت بتترسم قبله فبتغطيها
// صناديق أسماء المناطق. بنرسمها هنا فوق كل حاجة. الحدود من __T.mapScale().bnd.
function drawMapMarks(g, w, h, st) {
  try {
    if (!g || !st || !st.bots || !st.bots.length) return;
    // نفس تحويل minimap.js بالظبط — قبل كده كان تحويل تاني فالنقطة كانت بتترسم مرتين
    // بإزاحة بسيطة وتبان نقطتين.
    const xf = bigMapXf(st, w, h);
    const tx = xf.tx, tz = xf.tz;
    const pTeam = (st.P && typeof st.P.team === 'number') ? st.P.team : 0;
    for (const b of st.bots) {
      const p = b && b.m && b.m.position;
      // m.position هي الإحداثي العالمي. b.x/b.z قيم تانية مش عالمية — عشان كده
      // النقط كانت بتطلع في الركن. الأولوية للـposition.
      const x = (p && typeof p.x === 'number') ? p.x : ((b && typeof b.x === 'number') ? b.x : null);
      const z = (p && typeof p.z === 'number') ? p.z : ((b && typeof b.z === 'number') ? b.z : null);
      if (x === null || z === null || !isFinite(x) || !isFinite(z)) continue;
      const mate = (typeof b.mate === 'boolean') ? b.mate : (((b.team | 0) === 0) && (b.team | 0) === pTeam);
      // الأعداء دايماً بيترسموا (قرار ٥:٤٣) — مفيش شرط رؤية هنا
      g.beginPath();
      g.arc(tx(x), tz(z), mate ? 3.8 : 3.4, 0, 6.2832);
      g.fillStyle = mate ? '#41d97a' : '#ff4136';
      g.fill();
      g.lineWidth = 1;
      g.strokeStyle = 'rgba(0,0,0,.75)';
      g.stroke();
    }
  } catch (e) {}
}


// شاشة «لف الموبايل» — جوه الماتش بس، لو الجهاز طولي
function ensureRotate() {
  try {
    if (!document.body || document.getElementById('rot-lock')) return;
    const d = document.createElement('div');
    d.id = 'rot-lock';
    d.innerHTML = '<svg viewBox="0 0 24 24"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 19h2"/></svg><div>لف الموبايل</div>';
    document.body.appendChild(d);
  } catch (e) {}
}
function tickRotate() {
  try {
    const d = document.getElementById('rot-lock');
    if (!d) return;
    const portrait = window.innerHeight > window.innerWidth;
    const inMatch = document.body.classList.contains('inmatch');
    d.style.display = (portrait && inMatch) ? 'flex' : 'none';
  } catch (e) {}
}

function fmLabel(id) {
  try {
    const w = window.__WPN;
    if (!w) return '';
    const active = (w.state && w.state().id) === id;
    const m = active ? (w.mode() || (w.modes(id) || [])[0]) : (w.modes(id) || [])[0];
    return ({ auto: 'أوتوماتيك', single: 'فردي', burst3: '٣ طلقات', burst2: '٢ طلقة', fast: 'سريع' })[m] || '';
  } catch (e) { return ''; }
}

// شريط البوصلة زي ببجي: حروف N/E/S/W عند الجهات + أرقام درجات كل ١٥° + مؤشر في النص
function drawCompass(s) {
  const c = el.comp; if (!c) return;
  const { w, h } = sizeCanvas(c);
  const g = el.compCtx;
  g.clearRect(0, 0, w, h);
  const deg = ((s.P.yaw * 180 / Math.PI + 180) % 360 + 360) % 360;
  const span = 90;                            // ٩٠ درجة على الشريط
  const pxPerDeg = w / span;
  const CARD = { 0: 'N', 90: 'E', 180: 'S', 270: 'W' };
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const from = Math.floor(deg - span / 2) - 1, to = Math.ceil(deg + span / 2) + 1;
  for (let v = from; v <= to; v++) {
    const val = ((v % 360) + 360) % 360;
    const x = w / 2 + (v - deg) * pxPerDeg;
    if (x < -14 || x > w + 14) continue;
    const card = CARD[val];
    const is15 = val % 15 === 0;
    const edge = Math.min(1, Math.min(x, w - x) / (w * 0.18));   // يتلاشى عند الأطراف
    // الحروف N/E/S/W مايبهتش عند الأطراف — كانت بتختفي خالص (alpha 0.15)
    g.globalAlpha = card ? (0.62 + 0.38 * edge) : (0.15 + 0.85 * edge);
    g.fillStyle = card ? '#fff' : is15 ? 'rgba(255,255,255,.82)' : 'rgba(255,255,255,.34)';
    const hgt = card ? h * 0.52 : is15 ? h * 0.34 : h * 0.16;
    g.fillRect(x - (card ? .9 : .6), h - hgt, card ? 1.8 : 1.2, hgt);
    if (card) {
      g.font = `800 ${Math.round(h * 0.52)}px 'Cairo',system-ui`;
      g.fillText(card, x, h * 0.3);
    } else if (is15) {
      g.font = `700 ${Math.round(h * 0.34)}px 'Cairo',system-ui`;
      g.fillText(String(val), x, h * 0.32);
    }
  }
  g.globalAlpha = 1;
  // مؤشر النص
  g.fillStyle = COPPER;
  g.beginPath();
  g.moveTo(w / 2, 0); g.lineTo(w / 2 - h * 0.15, h * 0.24); g.lineTo(w / 2 + h * 0.15, h * 0.24);
  g.closePath(); g.fill();
  g.fillRect(w / 2 - .7, h * 0.24, 1.4, h * 0.76);
}

// ---------- سهم التصويب ----------
// مثلث صغير مزحوك شمال وتحت المركز، بيلف ناحية أقرب عدو في 60م وقدام اللاعب.
// بيتخفي (شفافية .2) لما مفيش عدو، وبيبقى أحمر خفيف لما يلقط واحد.
let _aimEl = null, _aimTick = 0;
function updateAim(s) {
  if (!_aimEl) _aimEl = document.getElementById('xh');
  if (!_aimEl) return;
  if ((_aimTick++ & 3) !== 0) return;
  const P = (s && s.P) || (window.__PLAYER && window.__PLAYER.P);
  const bots = (typeof window.__BOTS === 'function') ? window.__BOTS() : null;
  if (!P || !bots || !bots.length) {
    _aimEl.style.opacity = '.2'; _aimEl.style.transform = 'rotate(0deg)';
    _aimEl.style.borderBottomColor = '#ffffffd9';
    return;
  }
  // اتجاه النظر (yaw=0 => -Z) والمحور اليمين = f × up
  const fx = -Math.sin(P.yaw), fz = -Math.cos(P.yaw);
  const rx = -fz, rz = fx;
  let bestD = 1e9, bestRel = 0, found = false;
  for (const b of bots) {
    if (!b || b.vis === false) continue;
    const dx = b.x - P.x, dz = b.z - P.z, d = Math.hypot(dx, dz);
    if (d < 1 || d > 60) continue;
    const tx = dx / d, tz = dz / d;
    // موجب = العدو على يمين الشاشة، سالب = على الشمال
    const rel = Math.atan2(tx * rx + tz * rz, tx * fx + tz * fz);
    if (Math.abs(rel) > Math.PI / 3) continue; // قدامه بس (±60°)
    if (d < bestD) { bestD = d; bestRel = rel; found = true; }
  }
  if (found) {
    _aimEl.style.opacity = '1';
    _aimEl.style.borderBottomColor = '#ff6a5ae6';
    _aimEl.style.transform = 'rotate(' + (bestRel * 180 / Math.PI).toFixed(1) + 'deg)';
  } else {
    _aimEl.style.opacity = '.2';
    _aimEl.style.borderBottomColor = '#ffffffd9';
    _aimEl.style.transform = 'rotate(0deg)';
  }
}


// ---------- تعريف العدو وقت التصويب ----------
// ببجي: وانت مصوّب على عدو، جسمه بياخد إطار أحمر واسمه ودمه فوقه، وكله بيختفي أول ما تشيل التصويب.
// الموضع محسوب بإسقاط بكاميرا اللعبة: fov الحقيقي من __CAMFOV (بيتغير مع التصويب) وموضع الكاميرا من __CAM.
function updateEnemy(s) {
  const box = el.enemy;
  if (!box) return;
  const P = (s && s.P) || (window.__PLAYER && window.__PLAYER.P);
  const hide = () => { if (box.classList.contains('on')) box.classList.remove('on'); };
  if (!P || P.dead) { hide(); return; }
  if (!(P.ads || P.scoped)) { hide(); return; }
  // مصدر البيانات: __T.bots فيه crouch و max وارتفاع الموديل الحقيقي. لو مش موجود، botsState كاحتياطي.
  const STAND_Y = 0.85, BODY_H = 1.7, HALF_W = 0.42;
  let list = null;
  try {
    const T = window.__T;
    if (T && Array.isArray(T.bots)) {
      list = T.bots.map(b => {
        const m = b && b.m;
        return { team: b.team, hp: b.hp, max: b.max, alive: b.alive !== false,
          vis: !!(m && m.visible), crouch: !!b.crouch,
          x: m ? m.position.x : b.x, y: m ? m.position.y : STAND_Y, z: m ? m.position.z : b.z };
      });
    } else if (T && T.botsState) {
      list = T.botsState().map(b => ({ team: b.team, hp: b.hp, max: null, alive: true,
        vis: b.vis !== false, crouch: false, x: b.pos[0], y: STAND_Y, z: b.pos[1] }));
    }
  } catch (e) { list = null; }
  if (!list || !list.length) { hide(); return; }
  const W = innerWidth || 1, H = innerHeight || 1;
  let fov = 70;
  try { if (window.__CAMFOV) fov = +window.__CAMFOV() || 70; } catch (e) {}
  const tanV = Math.tan(fov * Math.PI / 360), tanH = tanV * (W / H);
  let ex = P.x, ey = P.y, ez = P.z;
  try { const c = window.__CAM && window.__CAM(); if (c && isFinite(c.x)) { ex = c.x; ey = c.y; ez = c.z; } } catch (e) {}
  const cy = Math.cos(P.yaw), sy2 = Math.sin(P.yaw), cp = Math.cos(P.pitch), sp = Math.sin(P.pitch);
  const fx = -sy2 * cp, fy = sp, fz = -cy * cp;             // قدام
  const rx = cy, ry = 0, rz = -sy2;                          // يمين
  const ux = ry * fz - rz * fy, uy = rz * fx - rx * fz, uz = rx * fy - ry * fx;   // فوق
  const pTeam = (typeof P.team === 'number') ? P.team : null;
  const proj = (px, py, pz) => {
    const vx = px - ex, vy = py - ey, vz = pz - ez;
    const zc = vx * fx + vy * fy + vz * fz;
    if (zc <= 0.3) return null;
    const xc = vx * rx + vy * ry + vz * rz, yc = vx * ux + vy * uy + vz * uz;
    return { x: W / 2 * (1 + (xc / zc) / tanH), y: H / 2 * (1 - (yc / zc) / tanV), d: zc };
  };
  let best = null;
  for (const b of list) {
    if (!b || !b.alive || b.vis === false) continue;
    if (pTeam !== null && (b.team | 0) === pTeam) continue;   // الزمايل لأ
    const sy = b.crouch ? 0.72 : 1;
    const gy = b.y - STAND_Y * sy;          // رجلين البوت على الأرض
    const chest = proj(b.x, gy + 0.85 * sy, b.z);
    if (!chest) continue;
    if (Math.abs(chest.x - W / 2) > W * 0.10) continue;   // لازم يكون تحت النص
    if (Math.abs(chest.y - H / 2) > H * 0.20) continue;
    if (!best || chest.d < best.chest.d) best = { b, chest, gy, sy };
  }
  if (!best) { hide(); return; }
  const b = best.b, gy = best.gy, sy = best.sy;
  const head = proj(b.x, gy + BODY_H * sy, b.z);
  const feet = proj(b.x, gy + 0.02, b.z);
  const side = proj(b.x + rx * HALF_W * sy, gy + 0.85 * sy, b.z + rz * HALF_W * sy);
  if (!head || !feet || !side) { hide(); return; }
  const top = Math.min(head.y, feet.y), bot2 = Math.max(head.y, feet.y);
  const halfW = Math.max(6, Math.abs(side.x - best.chest.x));
  const ol = box.querySelector('.ol');
  ol.style.left = (best.chest.x - halfW).toFixed(1) + 'px';
  ol.style.top = top.toFixed(1) + 'px';
  ol.style.width = (halfW * 2).toFixed(1) + 'px';
  ol.style.height = Math.max(14, bot2 - top).toFixed(1) + 'px';
  if (!box.classList.contains('on')) box.classList.add('on');
}

// ---------- إشعارات اللعب ----------
// الـHUD كان فيه صفر مستمع للأحداث، فكل إعلان في اللعبة (الدايرة بتصغّر، أردروب،
// زميل واقع، XP) كان بيضيع. هنا مستمع واحد لكل حدث + طابور إشعارات: واحد ظاهر في
// الوقت، الأهم بيقطع الأقل أهمية، وكل إشعار بيختفي لوحده.
const NOTE_CSS = `
#ph-note{position:fixed;left:50%;top:calc(7.2vmin + env(safe-area-inset-top));transform:translateX(-50%);
  z-index:9;display:flex;flex-direction:column;align-items:center;gap:5px;pointer-events:none;max-width:78vw}
.ph-nt{background:#0b0f14e0;border:1px solid #ffffff2b;color:#f4f0e4;border-radius:12px;padding:7px 14px;
  font:600 2.7vmin/1.25 'Cairo',system-ui,sans-serif;text-align:center;white-space:nowrap;overflow:hidden;
  text-overflow:ellipsis;max-width:78vw;box-shadow:0 8px 20px #0009;opacity:0;transform:translateY(-7px);
  transition:opacity .16s ease,transform .16s ease}
.ph-nt.on{opacity:1;transform:translateY(0)}
.ph-nt.hi{background:#3d1a12e8;border-color:#ff8a5e99;color:#ffe9df}
.ph-nt.lo{font:600 2.3vmin/1.2 'Cairo',system-ui,sans-serif;padding:5px 11px;background:#0b0f14c4}
body.scoped #ph-note{opacity:0!important}
`;
const NT = { hi: [], mid: [], lo: [], cur: null, until: 0, txt: '', at: 0 };
let _ntBox = null, _ntStyle = false;
const ND = v => String(v).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);

function noteBox() {
  if (_ntBox && _ntBox.isConnected) return _ntBox;
  if (!_ntStyle) {
    _ntStyle = true;
    const st = document.createElement('style'); st.id = 'ph-note-css'; st.textContent = NOTE_CSS;
    document.head.appendChild(st);
  }
  _ntBox = document.createElement('div'); _ntBox.id = 'ph-note';
  document.body.appendChild(_ntBox);
  return _ntBox;
}
// pr: 2 مهم (الدايرة/أردروب/قنبلة) · 1 عادي · 0 خفيف (XP)
function notify(text, pr) {
  if (!text) return;
  const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  if (text === NT.txt && now - NT.at < 4000) return;      // مفيش تكرار
  const p = pr === 2 ? 'hi' : pr === 0 ? 'lo' : 'mid';
  if (NT.cur && NT.cur.pr > (pr || 1)) { (NT[p]).push({ text, pr: pr || 1 }); return; }
  NT.txt = text; NT.at = now;
  NT.cur = { text, pr: pr || 1 };
  NT.until = now + (pr === 2 ? 3000 : 2400);
  const box = noteBox();
  box.innerHTML = '';
  const d = document.createElement('div');
  d.className = 'ph-nt ' + p;
  d.textContent = text;
  box.appendChild(d);
  requestAnimationFrame(() => d.classList.add('on'));
}
function tickNotes() {
  const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  if (NT.cur && now >= NT.until) { NT.cur = null; if (_ntBox) _ntBox.innerHTML = ''; }
  if (!NT.cur) {
    const next = NT.hi.shift() || NT.mid.shift() || NT.lo.shift();
    if (next) notify(next.text, next.pr);
  }
}

function hideDeathScreen() {
  try {
    const ds = get('deathscreen');
    if (ds && typeof ds.hide === 'function') { ds.hide(); return; }
  } catch (e) {}
  try { if (typeof window !== 'undefined' && window.__DS && window.__DS.hide) { window.__DS.hide(); return; } } catch (e) {}
  try { const r = document.getElementById('ds-root'); if (r) r.classList.remove('on'); } catch (e) {}
}

let _wired = false;
export function wireHudEvents() {
  if (_wired) return; _wired = true;
  const sub = (ev, fn) => { try { on(ev, fn); } catch (e) {} };
  // --- modes: الأهم ---
  sub('zone_shrink', d => notify('الدايرة بتصغّر · مرحلة ' + ND((d && d.stage) || 1) + '/' + ND((d && d.stages) || 1), 2));
  sub('airdrop', () => notify('عدو نزّل أردروب — شوف الخريطة', 2));
  sub('crate_open', d => notify((d && d.legendary) ? 'صندوق أسطوري اتفتح' : 'صندوق اتفتح', 2));
  sub('red_zone', () => notify('قصف جوي جاي — ابعد عن المنطقة الحمرا', 2));
  sub('red_zone_end', () => notify('القصف خلص', 1));
  sub('airstrike_incoming', d => notify('ضربة جوية بعد ' + ND((d && d.seconds) || 4) + ' ثانية', 2));
  sub('airstrike_hit', () => notify('الضربة الجوية ضربت', 1));
  sub('bomb_planted', () => notify('القنبلة اتزرعت', 2));
  sub('bomb_defused', () => notify('القنبلة اتفكّت', 2));
  sub('bomb_exploded', () => notify('القنبلة انفجرت', 2));
  sub('point_under_attack', () => notify('نقطتنا بتتهاجم', 2));
  sub('point_capture', d => notify('نقطة اتأخدت' + (d && d.label ? ' · ' + d.label : ''), 1));
  sub('point_contested', () => notify('نقطة متنازع عليها', 0));
  sub('flag_taken', () => notify('الفريق التاني خد العلم', 2));
  sub('flag_scored', () => notify('الفريق التاني سجّل', 1));
  sub('wave_spawn', d => notify('موجة ' + ND((d && d.wave) || 1) + '/' + ND((d && d.total) || 1) + ' · ' + ND((d && d.count) || 0) + ' عدو', 1));
  sub('wave_cleared', d => notify('الموجة ' + ND((d && d.wave) || 1) + ' خلصت', 1));
  sub('round_start', d => notify('الجولة ' + ND((d && d.round) || 1) + ' من ' + ND((d && d.total) || 1), 1));
  sub('round_end', d => notify('الجولة ' + ND((d && d.round) || 1) + ' خلصت', 1));
  sub('teamkill', () => notify('قتلت زميل — خد بالك', 2));
  sub('respawn', d => { hideDeathScreen(); if (d && d.human) notify('رجعت للميدان', 1); });
  // --- squad ---
  sub('squad_down', () => notify('زميل واقع — عايز إسعاف', 2));
  sub('squad_dead', () => notify('زميل مات', 2));
  sub('squad_revived', d => notify('زميل رجع' + (d && d.by ? ' · ' + d.by : ''), 1));
  sub('squad_bot_revived', d => notify((d && d.name ? d.name : 'زميل') + ' رجع', 0));
  sub('squad_ping', () => notify('زميلك علّم على مكان', 1));
  sub('squad_chat', d => notify(((d && d.who) || 'زميل') + ': ' + ((d && d.text) || ''), 1));
  sub('squad_toast', d => notify((d && d.text) || '', 1));
  // --- economy: خفيف ---
  sub('economy_level', d => notify('مستوى جديد: ' + ND((d && d.level) || 0), 1));
  sub('economy_kill', () => notify('قتل · XP', 0));
  sub('economy_assist', () => notify('مساعدة · XP', 0));
  if (typeof window !== 'undefined') window.__NOTE = notify; // للاختبار البصري
}


// ---- damage feedback: الشاشة الحمرا + قوس اتجاه الإصابة --------------------
// المواصفات: vignette من عيلة #6E1B1B، شفافية بتزيد مع قرب الدم، بتختفي بعد
// ~٢ث من آخر إصابة، وومضة أقوى أول ٠.١٤ث. القوس ~٩٠px من مركز الشاشة وبيتلاشى في ~١.٥ث.
const VIG_FADE = 2000, ARC_FADE = 500, ARC_R = 70;
const HURT = { last: 0, lvl: 0, arcT: 0, arcDeg: 0, total: 0, arcs: null };
export const HURT_SPEC = { fadeMs: VIG_FADE, arcFadeMs: ARC_FADE, radiusPx: ARC_R, color: '#6E1B1B', arcColor: '#ffffff' };

// زاوية اللي ضربك بالنسبة لاتجاه نظرك: ٠ = قدامك، +٩٠ = على يمينك، ١٨٠ = وراك.
export function hudArcAngle(from, P, yaw) {
  if (!from || !P) return null;
  const dx = (+from.x || 0) - (+P.x || 0), dz = (+from.z || 0) - (+P.z || 0);
  if (!isFinite(dx) || !isFinite(dz) || (dx === 0 && dz === 0)) return null;
  const y = +yaw || 0;
  const fx = -Math.sin(y), fz = -Math.cos(y);   // قدام الكاميرا
  const rx = Math.cos(y), rz = -Math.sin(y);    // يمين الكاميرا
  return Math.atan2(dx * rx + dz * rz, dx * fx + dz * fz) * 180 / Math.PI;
}

function camYaw() {
  try { const c = window.__CAM; if (c && c.rotation) return c.rotation.y; } catch (e) {}
  try { const P = (window.__PLAYER && window.__PLAYER.P) || lastP; if (P && P.yaw != null) return P.yaw; } catch (e) {}
  return 0;
}

// بيتنادى من EV.PLAYER_HIT ومن أي حاجة عندها رقم ضرر (window.__PHHURT)
export function hudHurt(damage, from) {
  const n = Math.max(0, +damage || 0);
  if (!n) return;
  const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  HURT.last = now; HURT.total += n;
  HURT.lvl = Math.max(0.30, Math.min(1, n / 30));
  const src = from || (typeof window !== 'undefined' ? window.__PHHITFROM : null);
  const P = (typeof window !== 'undefined' && window.__PLAYER && window.__PLAYER.P) || lastP;
  const a = hudArcAngle(src, P, camYaw());
  if (a != null) {
    HURT.arcT = now; HURT.arcDeg = a;
    if (el.arc) {
      if (!HURT.arcs) HURT.arcs = [...el.arc.children].map(c => ({ el: c, t: 0, deg: 0 }));
      const free = HURT.arcs.filter(x => !x.t || now - x.t >= ARC_FADE)
        .concat(HURT.arcs.slice().sort((x, y) => x.t - y.t))[0];
      if (free) { free.t = now; free.deg = a; }
    }
  }
  tickHurt(now);
}

function tickHurt(now) {
  if (el.dmg) {
    const t = now - HURT.last;
    let op = 0;
    if (HURT.last && t < VIG_FADE) {
      op = HURT.lvl * (1 - t / VIG_FADE) * (t < 140 ? 1.45 : 1);
      if (op > 1) op = 1;
    }
    el.dmg.style.opacity = op.toFixed(3);
  }
  if (el.arc) {
    if (!HURT.arcs) HURT.arcs = [...el.arc.children].map(c => ({ el: c, t: 0, deg: 0 }));
    for (const A of HURT.arcs) {
      const ta = A.t ? now - A.t : 1e9;
      if (A.t && ta < ARC_FADE) {
        A.el.style.opacity = (1 - ta / ARC_FADE).toFixed(3);
        A.el.style.transform = 'rotate(' + A.deg.toFixed(1) + 'deg)';
      } else if (A.el.style.opacity !== '0') A.el.style.opacity = '0';
    }
  }
  if (el.kfcnt) {
    /* قرار ٧:٤٠: العدّاد جوّه بانل الفريق جنب «البقاء»، مش طاير في الشاشة.
       نقل مرة واحدة بس، وبأقل تعديل: العنصر بيتنقل زي ما هو والباقي مايتغيّرش. */
    try {
      const sq = document.querySelector('#sq-root #sq-rows > div') || document.querySelector('#sq-rows > div')
        || document.querySelector('#sq-root #sq-squad') || document.querySelector('#sq-squad');
      if (sq && el.kfcnt.parentElement !== sq) {
        el.kfcnt.style.setProperty('display','inline-block','important'); el.kfcnt.style.position = 'static';
        el.kfcnt.style.left = 'auto'; el.kfcnt.style.top = 'auto';
        el.kfcnt.style.marginLeft = '.8vw'; el.kfcnt.style.fontSize = '2.1vh'; el.kfcnt.style.color = '#fff';
        sq.appendChild(el.kfcnt);
      }
    } catch (e) {}
    const n = String(myKills);
    if (el.kfcnt.textContent !== n) el.kfcnt.textContent = n;
  }
}

let _lastScoreTxt = '';
let _hudTick = 0;
function _modeScoreEl() {
  try {
    let m = document.getElementById('modehud');
    if (!m) { m = document.createElement('div'); m.id = 'modehud'; (document.getElementById('hud') || document.body).appendChild(m); }
    let a = m.querySelector('.mh1');
    if (!a) { a = document.createElement('div'); a.className = 'mh1'; m.appendChild(a); }
    return a;
  } catch (e) { return null; }
}
/* modes.js بينادي ctx.hud.setScore/setTimer — بنستقبلهم هنا */
export function setScore(txt) { const a = _modeScoreEl(); if (a && txt != null) { a.textContent = String(txt); _lastScoreTxt = String(txt); } }
export function setTimer(txt) { try { if (el && el.time && txt != null) el.time.textContent = String(txt); } catch (e) {} }

export function updateHud(s) {
  if (!s || !el.hpFill) return;
  if (s.P) lastP = s.P;
  try {
    _hudTick = (_hudTick + 1) % 20;
    if (_hudTick === 0 && !_lastScoreTxt && window.__MODES && window.__MODES.hudText) {
      const ht = window.__MODES.hudText();
      if (ht && ht.main) setScore(ht.main);
      if (ht && ht.title && el.time && !el.time.textContent) el.time.textContent = ht.title;
    }
  } catch (e) {}
  if (el.root && s.P) el.root.classList.toggle('ads', !!s.P.ads);
  // السكوب مفتوح؟ نخفي الـHUD كله ما عدا الصحة والذخيرة
  let _scoped = false;
  try { _scoped = !!(window.__SC && window.__SC.isOpen && window.__SC.isOpen()); } catch (e) {}
  if (document.body && document.body.classList.contains('scoped') !== _scoped) document.body.classList.toggle('scoped', _scoped);
  try { tickHurt(performance.now()); } catch (e) {}
  const hp = Math.max(0, Math.round(s.P.hp));
  el.hpFill.style.width = Math.min(100, hp) + '%';
  el.hpTx.textContent = ad(hp);
  el.hpFill.style.background = hp > 60 ? '#7CC24A' : hp > 25 ? '#d9a93f' : '#d9583fdd';
  // العتاد والبوست (ببجي): بيظهروا بس لما الستيت فيه عتاد/طاقة فعلًا
  try {
    const _pct = (it) => {
      if (it && +it.max > 0 && it.dur != null) return 100 * Math.max(0, +it.dur) / +it.max;
      const p = +(it && it.pct) || 0;
      return p <= 1 ? p * 100 : p;
    };
    const _lvCol = (lvl) => (['#a9b6c2', '#5f93d8', '#b07be0'][Math.min(2, Math.max(0, (lvl | 0) - 1))] || '#a9b6c2');
    const _gear = (node, it) => {
      if (!node) return;
      const lvl = it ? (it.lvl | 0) : 0;
      if (!lvl) { node.style.display = 'none'; return; }
      node.style.display = 'flex';
      const brk = !!it.broken || _pct(it) <= 0;
      node.classList.toggle('brk', brk);
      const col = brk ? '#9aa3ab' : _lvCol(lvl);
      node.style.color = col;
      const lv = node.querySelector('.lv'); if (lv) lv.textContent = ad(lvl);
      const fi = node.querySelector('.dur i');
      if (fi) { fi.style.width = Math.max(0, Math.min(100, brk ? 0 : _pct(it))) + '%'; fi.style.background = col; }
    };
    _gear(el.gearH, s.helmet);
    _gear(el.gearV, s.vest);
    if (el.autorun) {
      const mv = (typeof window !== 'undefined' && window.__MOVE) || null;
      const arOn = !!(mv && (mv.autoRun || mv.autorun));
      el.autorun.classList.toggle('on', !!mv);
      el.autorun.classList.toggle('run', !!mv && arOn);
    }
    if (typeof window !== 'undefined' && window.__MOVE) {
      const st = window.__MOVE.stance;
      if (el.acrouch) el.acrouch.classList.toggle('on', st === 'crouch');
      const pr = document.getElementById('ph-a-prone');
      if (pr) pr.classList.toggle('on', st === 'prone');
    }
    if (el.boost) {
      const b = s.boost;
      const mx = b && +b.max > 0 ? +b.max : 100;
      const bv = b ? Math.max(0, Math.min(1, (+b.v || 0) / mx)) : 0;
      el.boost.classList.toggle('on', bv > 0.001);
      const bf = el.boost.querySelector('i');
      if (bf) bf.style.width = (bv * 100).toFixed(1) + '%';
    }
  } catch (e) {}

  const d = s.W && s.W.def;
  if (d) {
    const res = d.ammo ? ((s.W.reserve && s.W.reserve[d.ammo]) || 0) : 0;
    // ٥: العدد الحالي في الخزنة كان بيطلع فاضي («/ ٩٠» بس) لو s.W.mag جه فاضي/null — بنرجع لسعة الخزنة.
    const cur = (s.W.mag === '' || s.W.mag == null || !isFinite(+s.W.mag)) ? (+d.mag || 0) : +s.W.mag;
    el.mag.innerHTML = ad(cur) + ' <span>/ ' + ad(res) + '</span>';
    const _fm = fmLabel(d.id);
    el.wn.innerHTML = '<span>' + (d.ar || d.id || '') + '</span>' + (_fm ? '<span class="fm">' + _fm + '</span>' : '');
    curW = String(d.id || d.ar || '').toUpperCase();
  } else {
    el.mag.textContent = '';
    el.wn.textContent = '';
  }
  // خانات السلاح (ببجي): كل خانة بتوري اسم السلاح + عدد المخزن، والنشطة متحددة
  try {
    const _sl = (s.W && s.W.slots) || [], _mg = (s.W && s.W.mags) || [], _ac = (s.W && s.W.slot) | 0;
    for (let i = 0; i < 2; i++) {
      const b = el['sl' + i]; if (!b) continue;
      const wid = _sl[i];
      b.classList.toggle('on', i === _ac);
      if (wid) {
        const _nm = String(wid).length > 7 ? String(wid).slice(0, 7) : String(wid);
        b.innerHTML = '<b class="snm">' + _nm.toUpperCase() + '</b>';
      } else {
        b.innerHTML = '';
        b.textContent = ad(i + 1);
      }
    }
  } catch (e) {}
  // سلوت السلاح التاني — بيبان بس لما يكون معاه سلاح في السلوت التاني
  try {
    const slots = (s.W && s.W.slots) || [];
    const i2 = (s.W && s.W.slot === 1) ? 0 : 1;
    const id2 = slots[i2];
    if (id2) {
      const mg2 = Math.max(0, ((s.W.mags && s.W.mags[i2]) | 0));
      el.w2.innerHTML = '<b>' + String(id2).toUpperCase() + '</b><span>' + ad(mg2) + '</span>';
      el.w2.style.display = '';
    } else {
      el.w2.style.display = 'none';
    }
  } catch (e) {}
  // بانديرا المنطقة الزرقاء
  try {
    const z = s.zone;
    let ztxt = '';
    if (z) {
      if (z.shrinking) {
        ztxt = 'المنطقة الزرقاء بتصغّر · ' + ad(Math.round(z.r)) + 'م';
      } else if (z.nextIn > 0 && z.nextIn <= 60000) {
        const nx = z.next || z;
        const dist = Math.max(0, Math.round(Math.hypot((s.P.x || 0) - nx.cx, (s.P.z || 0) - nx.cz) - (nx.r || 0)));
        ztxt = 'المنطقة الزرقاء بتقرب · ' + ad(dist) + 'م · ' + ad(Math.ceil(z.nextIn / 1000)) + 'ث';
      }
    }
    if (ztxt) { el.zoneTx.textContent = ztxt; el.zone.classList.add('on'); }
    else el.zone.classList.remove('on');
  } catch (e) {}
  // عداد وقت الماتش
  try {
    const st = (window.__MODES && window.__MODES.__state) || null;
    const ms = st ? +st.timeLeft : 0;
    if (ms > 0) {
      const sec = Math.ceil(ms / 1000);
      const m = Math.floor(sec / 60), r2 = sec % 60;
      el.time.textContent = ad(m) + ':' + ad((r2 < 10 ? '0' : '') + r2);
      el.time.classList.toggle('low', sec <= 60);
      el.time.style.display = '';
    } else el.time.style.display = 'none';
  } catch (e) {}
  for (let i = 0; i < 3; i++) {
    const b = el['sl' + i];
    if (!b) continue;
    const has = s.W && s.W.slots && s.W.slots[i];
    const stowed = i === 0 && !!window.__STOW;
    b.style.opacity = !has ? '.38' : (stowed ? '.55' : '1');
    b.classList.toggle('stowed', stowed);
    b.classList.toggle('on', !!(s.W && s.W.slot === i));
    // قرار ١٠:١٠ — الخانة لازم تبان فيها حاجة: أيقونة السلاح + رقم الخانة + الذخيرة
    const wd = has ? (WEAPONS && WEAPONS[has]) : null;
    if (has && wd) {
      const ico = wd.auto ? ICO.rifle : ICO.pistol;
      // الذخيرة في لوحة الذخيرة بس — الخانة فيها رقم الخانة وأيقونة السلاح (من غير أرقام مكررة)
      const html = '<i class="six">' + ad(i + 1) + '</i><b class="sico">' + ico + '</b>';
      if (b.innerHTML !== html) b.innerHTML = html;
    } else if (b.innerHTML) {
      b.innerHTML = '';
      b.textContent = ad(i + 1);
    }
  }
  updateAim(s);
  try { updateEnemy(s); } catch (e) {}
  try { tickNotes(); } catch (e) {}
  if (el.acrouch) el.acrouch.style.opacity = '1';
  if (el.ajump) el.ajump.style.opacity = (s.grounded === false) ? '.45' : '1';

  lastHudState = s;
  drawMap(s);
  drawCompass(s);
  if (BM.on) { const now = (typeof performance !== 'undefined' ? performance.now() : Date.now()); if (now - BM.last > 90) { BM.last = now; drawBigMap(s); } }
  tickRotate();
}

// الاشتراك في أحداث اللعبة بيبدأ مع تحميل الموديول (مش محتاج تعديل في main.js)
try { if (typeof document !== 'undefined') wireHudEvents(); } catch (e) { console.warn('[hud] wire', e); }
// إعداد زر الانبطاح (settings.prone) — بيتبعت من شاشة الإعدادات كـsettings_change
try {
  if (typeof localStorage !== 'undefined') {
    const raw = localStorage.getItem('maydan_settings_v1');
    const j = raw ? JSON.parse(raw) : {};
    if (!j || j.prone !== false) setTimeout(() => setProneButton(true), 900);
  }
} catch (e) {}
try { on('settings_change', d => { if (d && d.key === 'prone') setProneButton(!!d.val); }); } catch (e) {}

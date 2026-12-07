// اختبار firstrun.js من غير متصفح — شغّله من جذر الريبو: node tests/firstrun.test.mjs
import { register as registerLoader } from 'node:module';
registerLoader('./json-loader.mjs', import.meta.url);
const { registry, on } = await import('../src/shared.js');
await import('../src/modules/firstrun.js');
const { FIRST_CFG, STEPS } = await import('../src/modules/firstrun.js');

let pass=0,fail=0;
const ok=(c,m)=>{c?(pass++,console.log('PASS',m)):(fail++,console.log('FAIL',m))};

const bots=[{alive:true,hp:100,m:{visible:true}},{alive:true,hp:100,m:{visible:true}}];
const ctx={P:{x:0,z:0,y:0,yaw:0,ads:0,dead:0},W:{mag:30,reloading:false},keys:{},bots,scene:{},camera:{}};
const steps=[]; const doneEv=[];
on('firstrun_step',d=>steps.push(d.id));
on('firstrun_done',d=>doneEv.push(d));

const mod=registry.get('firstrun');
ok(!!mod,'firstrun module registered');
mod.init(ctx);
const api=globalThis.__FR;
ok(!!api,'__FR hook exists');
ok(STEPS.length===7,'7 steps: '+STEPS.map(s=>s.id).join(','));
ok(FIRST_CFG.map==='map_training_ground'&&FIRST_CFG.bots===0&&FIRST_CFG.level===0&&FIRST_CFG.relation==='with','first-match cfg is the gentle one');

api.begin();
ok(api.state().id==='fm_move','begins at fm_move');
const tick=(n,dt=1/30)=>{for(let i=0;i<n;i++){api.tick(dt);}};

tick(30);
ok(api.state().id==='fm_move','no movement = step stays');
for(let i=0;i<60;i++){ ctx.P.x+=0.12; api.tick(1/30); }
ok(api.state().id==='fm_look','moved 7.2m -> fm_look');

for(let i=0;i<40;i++){ ctx.P.yaw+=0.05; api.tick(1/30); }
ok(api.state().id==='fm_aim','turned 2 rad -> fm_aim');

ctx.P.ads=1; tick(45);
ok(api.state().id==='fm_fire','aimed 1.5s -> fm_fire');

for(let k=0;k<3;k++){ ctx.W.mag--; api.tick(1/30); api.tick(1/30); }
ok(api.state().id==='fm_reload','3 shots -> fm_reload');

ctx.W.reloading=true; api.tick(1/30); ctx.W.reloading=false; ctx.W.mag=30; api.tick(1/30);
ok(api.state().id==='fm_minimap','reload completed -> fm_minimap');

tick(260); // 8.6s
ok(api.state().id==='fm_kill','minimap timer -> fm_kill');

bots[0].alive=false; api.tick(1/30);
ok(api.state().phase==='outro','first kill -> outro');
ok(steps.length===7,'7 step events emitted: '+steps.join(','));
api.skip();
ok(doneEv.length===1&&doneEv[0].skipped===true,'skip -> firstrun_done{skipped}');
ok(api.state().done===true,'done persisted in state');

// المفاتيح العربية الافتراضية موجودة لكل خطوة
const need=['fm_move','fm_look','fm_aim','fm_fire','fm_reload','fm_minimap','fm_kill'];
ok(need.every(k=>STEPS.find(s=>s.id===k)),'all step ids present');
ok(STEPS.every(s=>s.titleFb&&s.bodyFb&&s.hintFb),'every step has Arabic title/body/hint fallback');
ok(STEPS.every(s=>s.target===null||typeof s.target==='string'),'every step has a highlight target or null');
console.log(fail?'\n'+fail+' FAILED':'\nALL FIRST-RUN TESTS PASSED','('+pass+' passed)');
process.exit(fail?1:0);

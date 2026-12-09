import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {styleGun, buildAR, ARSPEC, attachHands, preloadFPHand, preloadFPArms, attachFPArms, mountOptic, fpArmsTest, handguardPoint} from './modules/wpnmesh.js';
try{preloadFPHand();}catch(e){}
try{preloadFPArms();}catch(e){}
import {RGBELoader} from 'three/examples/jsm/loaders/RGBELoader.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/examples/jsm/postprocessing/GTAOPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {SMAAPass} from 'three/examples/jsm/postprocessing/SMAAPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import {initTouch} from './touch.js';
import './modules/audiofx.js';
import './modules/gfxlook.js';
import './modules/audiodiag.js';
import {initAudio, resumeAudio, preload, sfx, WARM, liveVoices} from './audio.js';
import {WEAPONS, AMMO, LOOT, LOOT_T, ammoFor, epicPointsFor} from './data.js';
import {t} from './strings.js';
import {game, register, initAll, updateAll, get, EV, emit, on, surfaceAt as sharedSurfaceAt, AD as AD2, rng, hash as shash} from './shared.js';
import {segmentBoxes} from './spatial.js';
import {toast, updateHUD as hudUpdate} from './modules/hud.js';
import * as scopes from './modules/scopes.js';
import * as modes from './modules/modes.js';
import * as menu from './modules/menu.js';
import * as settings from './modules/settings.js';
import './modules/lighting.js';
import * as botMod from './modules/bots.js';
import {mapFor, MAT, mcol, loadMapInto, clearMapGeometry, rescaleMap, surfaceAt as worldSurfaceAt} from './modules/world.js';
import './modules/props.js';
import './modules/worldart.js';
import './modules/warehouse.js';   // ٩٨١: مستودع إجرائي — ملف مستقل
import './modules/landmarks.js';
import './modules/interiors.js';
import './modules/cover.js';
import { vehicleApi } from './modules/vehicles.js';
import * as af from './modules/audio_free.js';
import * as chars from './modules/character.js';
import * as charselect from './modules/charselect.js';
import './modules/perf.js';
import './modules/tutorial.js';
import './modules/firstrun.js';
import './modules/interiors.js';
import './modules/scopemap.js';
import * as sm from './modules/scopemap.js';
import './modules/surfacesfx.js';
// ٧٦٠ (قرار علي): الديكال الأسود بيخرّب أثر الطلق — بقعة سودة شكلها حبر مرمي على الحيطة.
// الأثر بقى من impactfx.js كفاية. الملف سايب زي ما هو، بس مش مستدعى.
// import './modules/decals.js';
import './modules/impactfx.js';
import './modules/audiofx.js';   // ٥٨٠: الوحيد اللي بينادي warmAll — من غيره READY فاضية = صمت تام
import './modules/gfxlook.js';   // ٥٨٠: التدرّج اللوني والحافة الحمراء وظل العربيات وآثار الرمل والجبال
import './modules/loadout.js';
import './modules/grenades.js';
import './modules/weaponsscreen.js';
import { laserOn as laserOnFor, setLaserOn } from './modules/attach.js';
import './modules/gungame.js';
import './modules/scoreboard.js';
import './modules/lootinv.js';
import './modules/combat.js';
import './modules/deathscreen.js';
import './modules/descent.js';
import './modules/economy.js';
import './modules/squad.js';
import './modules/netplay.js';   // اللعب الجماعي على الشبكة المحلية + الميكروفون
import './modules/audiodiag.js';   // زرار «اختبار الصوت» + سطر التشخيص (فريق الصوت)

import './modules/loadingscreen.js';
import {setProgress as loadProgress} from './modules/loadingscreen.js';   // شريط التحميل: مراحل البناء
// botselect: الملف عمره ما وصل الفرع (كان بيوقف الـbuild). شاشة البوتات موجودة أصلاً في menu.js (العدد 2-20 + 5 مستويات)
// import './modules/botselect.js';
import {initHud as initPhud, updateHud as updatePhud, pushKill, setScore as hudSetScore, setTimer as hudSetTimer} from './ui/hud.js';
import {P, PEEK, eyeHeight, setup as setupPlayer, move as playerMove, tickRespawn, damage as damagePlayer, toggleCrouch, toggleProne, jump, holdAction} from './modules/player.js';
import {W, setup as setupWeapons, equip, switchSlot, reload as wReload, giveAmmo, takeWeapon} from './modules/weapons.js';
function reload(){ try{af.reload(W.id)}catch(e){} return wReload(); }

const AD=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const cv=document.getElementById('c');
// ٨٨٣: antialias مقفول عن قصد — الكومبوزر بيرسم على render target مش multisampled، فالـMSAA
// كان مابيكلّفش حاجة ومابيعملش حاجة في نفس الوقت (الـAA الحقيقي هو SMAA بعد الباس).
const R=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});
R.setSize(innerWidth,innerHeight);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
R.toneMapping=THREE.ACESFilmicToneMapping;R.outputColorSpace=THREE.SRGBColorSpace;  // التعريض ملك lighting.js وحده
R.info.autoReset=false;
const scene=new THREE.Scene();scene.background=new THREE.Color(0xbcd6ee);
// الضباب ملك lighting.js (FogExp2 + كثافة من جدول وقت اليوم). سطر Fog الخطي القديم اتشال:
// lighting.init بيعمل applyTOD قبل أول فريم (initAll سطر ٩٩١ قبل requestAnimationFrame)، فمكانش بيتعرض أصلاً.
// gradient sky dome (no texture files)
const skyGeo=new THREE.SphereGeometry(500,24,16);
const skyMat=new THREE.ShaderMaterial({
  side:THREE.BackSide,depthWrite:false,
  uniforms:{top:{value:new THREE.Color(0x5f9ad6)},mid:{value:new THREE.Color(0xbcd6ee)},bot:{value:new THREE.Color(0xe8dcc0)}},
  vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
  fragmentShader:'uniform vec3 top;uniform vec3 mid;uniform vec3 bot;varying float h;void main(){float t=clamp(h,-1.0,1.0);vec3 c=t>0.0?mix(mid,top,pow(t,0.7)):mix(mid,bot,pow(-t,0.6));gl_FragColor=vec4(c,1.0);}'
});
const sky=new THREE.Mesh(skyGeo,skyMat);sky.frustumCulled=false;scene.add(sky);
const cam=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.05,600);scene.add(cam);
const hemi=new THREE.HemisphereLight(0xcfe3ff,0xb08a5a,1.05);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff2d6,1.7);sun.position.set(38,70,26);scene.add(sun);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
sun.shadow.camera.left=-42;sun.shadow.camera.right=42;
sun.shadow.camera.top=42;sun.shadow.camera.bottom=-42;
sun.shadow.camera.near=1;sun.shadow.camera.far=240;
/* ٩١٩: bias/normalBias اتشالوا من هنا — lighting.applyQuality هو المالك الوحيد (كان في مالكين
   فالقراءة بتاعة نفس الهيد بتطلع رقمين: -٠.٠٠٠٦/٠.٠٢ من هنا و-٠.٠٠٠٣٥/٠.٠٣٥ من هناك). */
scene.add(sun.target);
const fill=new THREE.DirectionalLight(0x9db8d8,0.45);fill.position.set(-40,30,-30);scene.add(fill);

/* ================= visual pass: HDRI + ACES + post chain ================= */
/* ٩٥٦: مسار السما الواحد. الأصل المختار بيتحط في www/assets/env/hdri/sky.hdr وبيشتغل
   من غير كود جديد (أو سمّي ملف تاني في window.__SKY.file قبل التحميل).
   المفتاح الوحيد: window.__SKY.mode = 'hdri' (سما حقيقية) أو 'color' (لون من lighting.js).
   الـHDRI إضاءة محيطية بس: scene.environment. الظل الاتجاهي لسه من sun لوحده (castShadow
   على sun بس، وشوف lighting.js:929) — الـHDRI مش بيعمل ظل، فمافيش مصدر تاني للظل.
   لو الملف مش موجود بيرجع للـHDRI القديم، ولو الاتنين فشلوا السما بتفضل لون. */
const SKYCFG=Object.assign({mode:'hdri',file:'assets/env/hdri/sky.hdr'},(typeof window!=='undefined'&&window.__SKY)||{});
const SKYHDRS=[SKYCFG.file,'assets/env/sky_desert_2k.hdr'];
let ENVOK=false;
const PMREM=new THREE.PMREMGenerator(R);PMREM.compileEquirectangularShader();
const _hdrLoader=new RGBELoader();
function _applyHdr(tex,file){
  tex.mapping=THREE.EquirectangularReflectionMapping;
  try{
    const rt=PMREM.fromEquirectangular(tex);
    scene.environment=rt.texture;
    scene.environmentIntensity=0.55;
    if(SKYCFG.mode!=='color'){scene.background=tex;scene.backgroundIntensity=0.55;sky.visible=false;}
    // سماء HDRI بتضيف إضاءة محيطية فوق اللي lighting.js بيحسبه: نقلل التعريض مرة واحدة
    window.__EXPO_K=0.72;   // مدخل لفريق الجرافيكس: lighting.js بيقراه في معادلته — الكتابة المباشرة للتعريض اتشالت
    ENVOK=true;
    window.__SKYOK={mode:SKYCFG.mode,file:file,env:!!(scene.environment&&scene.environment.isTexture),
      bg:!!(scene.background&&scene.background.isTexture),expoK:window.__EXPO_K};
  }catch(e){console.warn('[hdr]',e&&e.message||e);window.__SKYOK={mode:SKYCFG.mode,file:file,err:String(e&&e.message||e)};}
}
(function _tryHdr(i){
  if(i>=SKYHDRS.length){console.warn('[hdr] مفيش ملف — السما هتفضل لون');window.__SKYOK={mode:SKYCFG.mode,file:null,env:false,bg:false};return;}
  _hdrLoader.load(SKYHDRS[i],tex=>_applyHdr(tex,SKYHDRS[i]),undefined,e=>{
    console.warn('[hdr] load',SKYHDRS[i],e&&e.message||e);_tryHdr(i+1);});
})(0);

const composer=new EffectComposer(R);
composer.setPixelRatio(Math.min(devicePixelRatio||1,1));
composer.setSize(innerWidth,innerHeight);
composer.addPass(new RenderPass(scene,cam));
let gtao=null;
try{
  gtao=new GTAOPass(scene,cam,innerWidth,innerHeight);
  try{gtao.output=GTAOPass.OUTPUT.Default}catch(e){}
  try{gtao.updateGtaoMaterial({radius:1.4,distanceExponent:1.0,thickness:1.5,scale:1.2,samples:16})}catch(e){}
  composer.addPass(gtao);
}catch(e){console.warn('[gtao]',e&&e.message||e);gtao=null}
const bloom=new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),0.10,0.30,5.00);
bloom.enabled=false; // مقفول: شمس الـHDRI قيمها عالية جدًا فالبلوم بيغطي الكادر بضباب أبيض (اتأكد بالسكرين شوت)
composer.addPass(bloom);
const smaa=new SMAAPass(innerWidth,innerHeight);
composer.addPass(smaa);
/* ٨٨٣: GRADE — جوه نفس باس الإخراج (OutputPass)، يعني **صفر باس زيادة وصفر render target
   زيادة**. التكلفة الحقيقية bandwidth بس (~٣٣ ميجا/فريم على 1080p = ١–٢ مللي على موبايل
   متوسط) + ~٢٠ عملية حسابية لكل بكسل. الـgrade بيشتغل بعد تحويل sRGB (مساحة العرض) عشان
   يبقى متوقّع زي أي LUT، ومتدرّج بـuGradeK: 0 = مقفول تمامًا، 1 = كامل.
   المقادير متعمّدة صغيرة: كونتراست ±٦٪، فصل لون ±٤٫٥٪، رفعة ظل +٥ كود فاليو، تشبّع ميدتون
   +١٠٪. لو علي شاف «فلتر» يبقى قوي أوي.
   بيتظبط من الكونسول: __VP({grade:0}) للمقارنة. */
const outPass=new OutputPass();
try{
  outPass.uniforms.uGradeK={value:1.0};
  const _GDECL=[
    'uniform float uGradeK;',
    'vec3 gradeLook(vec3 c){',
    '  if(uGradeK<=0.001) return c;',
    '  vec3 o=c;',
    '  float l=dot(c,vec3(0.2126,0.7152,0.0722));',
    '  c=clamp((c-0.5)*1.06+0.5,0.0,1.0);',
    '  c*=vec3(0.94,1.00,1.06);',   // ٩٨٦: توازن أبيض بارد — R/B ١٫٠٦ ← ٠٫٩٤
    '  c*=mix(vec3(0.955,0.985,1.045),vec3(1.045,1.005,0.965),smoothstep(0.10,0.85,l));',
    '  c+=vec3(0.020,0.015,0.008)*(1.0-smoothstep(0.0,0.32,l));',
    '  float m=clamp(1.0-abs(l-0.5)*2.0,0.0,1.0);',
    '  c=mix(vec3(l),c,(1.0+0.10*m)*0.66);',   // ٩٨٦: تشبّع ×٠٫٦٦ — الأرض ١٤٫٥٪ ← ~١٦٪ (سقف الوالد)
    '  return mix(o,clamp(c,0.0,1.0),clamp(uGradeK,0.0,1.0));',
    '}',''].join('\n');
  const _F=outPass.material.fragmentShader;
  const _A='\t\tvoid main() {';
  const _B='\t\t\t\tgl_FragColor = sRGBTransferOETF( gl_FragColor );\n\n\t\t\t#endif\n';
  if(_F.indexOf(_A)<0||_F.indexOf(_B)<0){
    console.warn('[grade] نقاط الربط مش موجودة في OutputShader (نسخة three اتغيّرت؟) — الـgrade اتعطّل');
  }else{
    outPass.material.fragmentShader=_F.replace(_A,'\t\t'+_GDECL+'\n'+_A)
      .replace(_B,_B+'\n\t\t\tgl_FragColor.rgb = gradeLook( gl_FragColor.rgb );\n');
  }
}catch(e){console.warn('[grade]',e&&e.message||e)}
composer.addPass(outPass);
let POST=true;
/* قياس وقت الفريم: لو عدّى ٣٤ms نقلل البوست بدل ما نسيب اللعبة سلايد شو */
const PERF={t0:0,sum:0,n:0,avg:0,stage:0};
function perfTick(){
  const now=performance.now();
  if(PERF.t0){
    PERF.sum+=now-PERF.t0;PERF.n++;
    if(PERF.n>=45){
      PERF.avg=PERF.sum/PERF.n;PERF.sum=0;PERF.n=0;
      /* الجودة بتتحدد في أول الماتش وتفضل ثابتة. التبديل أثناء اللعب بيعمل
         حلقة: بطء → الجودة تقل → قفزة في عدد الباسات → تقطيع أوحش.
         بنقيس ونسجّل بس — مفيش تغيير للباسات وسط الماتش. */
      if(PERF.avg>34){ PERF.stage=PERF.stage||3; }
    }
  }
  PERF.t0=now;
}
window.__FT=()=>({avg:+PERF.avg.toFixed(2),stage:PERF.stage,gtao:!!(gtao&&gtao.enabled),bloom:!!bloom.enabled,post:POST,env:ENVOK});
window.__VP=(o)=>{o=o||{};if('post'in o)POST=!!o.post;if('gtao'in o&&gtao)gtao.enabled=!!o.gtao;if('bloom'in o)bloom.enabled=!!o.bloom;if('smaa'in o&&smaa)smaa.enabled=!!o.smaa;if('exp'in o)R.toneMappingExposure=o.exp;if('bs'in o)bloom.strength=o.bs;if('bt'in o)bloom.threshold=o.bt;if('br'in o)bloom.radius=o.br;if('grade'in o&&outPass&&outPass.uniforms&&outPass.uniforms.uGradeK)outPass.uniforms.uGradeK.value=Math.max(0,Math.min(1,+o.grade));return {post:POST,gtao:!!(gtao&&gtao.enabled),bloom:bloom.enabled,bs:bloom.strength,bt:bloom.threshold,exp:+R.toneMappingExposure.toFixed(2),grade:outPass&&outPass.uniforms&&outPass.uniforms.uGradeK?+outPass.uniforms.uGradeK.value:0}};
function renderFrame(){if(POST){R.info.reset();composer.render()}else{R.info.reset();R.render(scene,cam)}updateHandguardPoint()}
function sunFollow(){
  sun.target.position.set(P.x,0,P.z);sun.target.updateMatrixWorld();
}
let BND=125;
let MAPJSON=null;            // ملف الخريطة الحالية (للميني ماب: أسماء الأماكن ونقاط السيطرة)
const boxes=[];
const worldMeshes=[];
let GROUND_MAT='sand';
// ---------------- player + weapon state ----------------
const keys={};let mix=0;
const loadEl=document.getElementById('load');
const mhT=document.getElementById('mh-t'),mhM=document.getElementById('mh-m'),mhS=document.getElementById('mh-s');
[mhT,mhM,mhS].forEach(e=>{if(e&&e.parentElement)e.parentElement.style.display='none'});

// ---------------- viewmodel ----------------
const gun=new THREE.Group();const gm=new THREE.MeshLambertMaterial({color:0x2b2f33});
const add=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),gm);m.position.set(x,y,z);gun.add(m)};
add(.05,.09,.45,0,0,-.1);add(.03,.03,.5,0,.02,-.55);add(.03,.05,.04,0,.075,-.7);add(.03,.04,.03,0,.075,.1);add(.04,.14,.06,0,-.1,.05);
const prim=new THREE.Group();while(gun.children.length)prim.add(gun.children[0]);
gun.add(prim);W.prim=prim;
let REAR=new THREE.Vector3(0,.075,.1),FRONT=new THREE.Vector3(0,.075,-.7);
let dir=new THREE.Vector3(),q=new THREE.Quaternion(),eA=new THREE.Euler(),pA=new THREE.Vector3();
const _sv=new THREE.Vector3();
const sH=1,sA=1;                           // ٨٩٩: الـviewmodel سكيل ١.٠ — الميش متطبَّع بالمتر، فالحجم على الشاشة من المسافة والـFOV مش من السكيل (كان ٠.٣٦/٠.٤٦ = ضرب مزدوج)
const pH=new THREE.Vector3(.22,-.17,-.80);
let eH=new THREE.Euler(.45,.46,-.18);
setupPlayer({hud:updateHUD,toast,deathMsg:'متّ'});
setupWeapons({setModel:setWeapon,hud:updateHUD,toast,sfx,
  dropWeapon:(id)=>{try{addLoot('weapon',id,P.x,P.z,'common')}catch(e){}}});
function aim(){   /* ٢٢:٠٣: الـADS القديم كان eA=(0,0,0) — دوران صفر تمامًا على محور الكاميرا،
                     والموديل كان بيختفي من الفريم بالكامل (مقيس: نفس الموديل بيرجع يترسم
                     أول ما الدوران يبقى غير صفر). القيم دي اتظبطت بالقياس: الشعيرة الخلفية
                     (rear_sight_point من المانيفست) بتسقط على (206,457) = نص الشاشة بالظبط. */
  eA.set(0.20,0.30,0.015);   // ٩ ديسمبر: الـroll كان ٠.٠٨ فالسلاح مايل لليمين/تحت — اتقرّب من الصفر
  pA.set(0.011,-0.0933,-0.154);   // ٩ ديسمبر: الشعيرة كانت ٤٦ بكسل يمين النص و٨ تحت — الرصاصة بتطلع من محور الكاميرا فالشعيرة لازم تبقى في النص
  /* ٨ ديسمبر: لو فيه عدسة مركّبة على الريل، الكاميرا تطلع لمحورها — عشان ADS يبص
     من جوه العدسة مش من فوقها. محور العدسة بيتحسب من جيومترى السلاح في mountOptic. */
  try{const oy=gun.userData&&gun.userData.opticY;if(oy!=null&&isFinite(oy))pA.y-=(oy-REAR.y);}catch(e){}
}


/* ٢١:١٨: العدسة المركّبة فعلاً على السلاح (بصيغة scopemap) أو null.
   دي الحقيقة الوحيدة اللي فتح السكوب وإخفاء الموديل بيعتمدوا عليها. */
/* ٢٣:١٥: red dot / holo مش سكوب مكبّر — في ببجي السلاح بيفضل ظاهر معاهم.
   قبل كده كان أي عدسة بتخفي الموديل وتفتح طبقة سكوب، فالكادر كان بيطلع فاضي. */
function opticMagnified(id){return !!id&&id!=='red_dot'&&id!=='holo'}
function fittedOptic(id){
  try{const a=(typeof get==='function')?get('attach'):null;const g=a&&a.get?a.get(id):null;const o=g&&g.optic;
    if(!o)return null;const i=String(o).replace(/^scope_/,'');return (sm.has?sm.has(id,i):true)?i:null}catch(e){return null}
}


aim();cam.add(gun);
/* ٢٠:١٦: وضع الورك (hip) ثابت ومضبوط بالعين — قبل كده كان مشتق من نقطتي المنظار
   في الموديل البدائي القديم، فكان بيلف السلاح بزاوية غلط بعد ما الموديلات اتغيّرت.
   ADS لسه بيتحسب من aim().
   ٨ ديسمبر: الورك كان على ٩٠ سم من الكاميرا فالسلاح بيبان صغير وبعيد عن النص.
   قرّبناه لـ٦٠ سم (نفس مسافة viewmodel في ببجي) ورفعناه شوية.
   ٩ ديسمبر: الـx بيتضرب في kAx (٣ في ١٦:٩) فالسلاح كان بيتقذف على يمين الكادر —
   قلّلنا x لـ٠٫١٢ عشان السلاح يبقى في النص-يمين زي ببجي. */
pH.set(0.140,-0.170,-0.340);
eH=new THREE.Euler(0.15,0.19,-0.08);
const WC={wpn_grip_rubber:0x2e2e2e,wpn_gunmetal:0x6b6f73,wpn_polymer_black:0x3d4045,
 wpn_steel_blued:0x4a5a6e,wpn_steel_polished:0x9aa0a6,wpn_wood_light_worn:0xa9824f,wpn_wood_walnut_dark:0x5a3a22};
// خشونة المعدن للسلاح (موديلات السلاح مفيهاش تكستشر) — من باندل الشخصيات e08d3e0
let gunRoughTex=null;
function gunRough(){
  if(!gunRoughTex){
    gunRoughTex=new THREE.TextureLoader().load('assets/chars/humanoid/tex/metal_rough.png');
    gunRoughTex.wrapS=gunRoughTex.wrapT=THREE.RepeatWrapping;
    gunRoughTex.colorSpace=THREE.NoColorSpace;
    gunRoughTex.anisotropy=4;
  }
  return gunRoughTex;
}
// gunmetal #2A2A2A · metalness ٠٫٨٥ · roughness ٠٫٤٢ — وغير المعدن بوليمر مطفي
function wpnMat(n){
  const k=n.indexOf('wpn_')===0?n:'wpn_'+n;
  const m=/gunmetal|steel|metal/.test(k);
  return new THREE.MeshStandardMaterial({ color:m?0x2a2a2a:(WC[k]||0x33363a), metalness:m?0.85:0.20, roughness:m?0.42:0.80, roughnessMap:m?gunRough():null, envMapIntensity:1.0 });
}
let MAN=null;const gl=new GLTFLoader();
async function setWeapon(id){
  if(!MAN)MAN=await (await fetch('assets/wpn/manifest.json')).json();
  const md=MAN[id];const def=WEAPONS[id]||{ar:id,ammo:'5.56',dmg:30,rpm:600,mag:30,reload:2};
  /* اسم السلاح في الـHUD لازم يتغير فورًا — قبل كده كان بيتغيّر بعد تحميل الميش بس،
     ولو التحميل اتأخر أو رجع 'stale' كان الـHUD بيفضل مكتوب عليه السلاح القديم. */
  W.id=id;W.def=def;updateHUD();
  const tk=++W.token;
  if(!md){W.id=id;W.def=def;updateHUD();return 'nomanifest'}
  let g=null, fromGLB=false;
  // ١٢:٤٨: الموديل الحقيقي (GLB) لكل سلاح — كان بيتبدّل بموديل إجرائي مكعّب لأربع بنادق
  g=await new Promise(r=>gl.load('assets/wpn/'+md.file,x=>r(x.scene),undefined,()=>r(null)));
  if(g)fromGLB=true;
  if(!g&&ARSPEC[id]) g=buildAR(id);   // احتياطي لو الـGLB مش موجود
  if(tk!==W.token)return 'stale';
  if(!g){W.id=id;W.def=def;updateHUD();return 'noglb'}
  while(gun.children.length)gun.remove(gun.children[0]);
  styleGun(g,R);   // خامات حقيقية بالاسم (معدن/بوليمر/خشب) بدل لون فلات
  // ٨٩٨: تطبيع المقياس على bbox المانيفست — كل ملف GLB متصدّر بوحدات مختلفة
  // (AKM ٠.٥٩م · M416 ٠.١٢م محليًا)، فكانت الأسلحة بتطلع بأحجام مختلفة على نفس الكاميرا.
  // الطول المرجعي = اللي في المانيفست (بندقية ٠.٩٧م · مسدس ٠.٢٦م).
  try{
    // ٨٩٩: القياس في إطار الميش نفسه (مش world) — دوران الـviewmodel كان بيكبّر الـAABB
    // فالتطبيع بيوقف قبل الطول المطلوب (AKM ٠.٨٢٣ بدل ٠.٩٧١). هنا بنقيس نسبة لإطار g
    // وبعدين نصّح على طول المانيفست بالظبط.
    const bx=md.bbox;
    const want=bx&&bx.min&&bx.max?Math.max(bx.max[0]-bx.min[0],bx.max[1]-bx.min[1],bx.max[2]-bx.min[2]):0;
    if(want>0.05){
      g.updateMatrixWorld(true);
      const inv=new THREE.Matrix4().copy(g.matrixWorld).invert();
      const b=new THREE.Box3(),tmp=new THREE.Box3(),mm=new THREE.Matrix4();
      g.traverse(o=>{ if(!(o.isMesh||o.isSkinnedMesh)||!o.geometry)return;
        if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
        const gb=o.geometry.boundingBox; if(!gb)return;
        tmp.copy(gb); mm.multiplyMatrices(inv,o.matrixWorld); tmp.applyMatrix4(mm); b.union(tmp); });
      const sz=b.getSize(new THREE.Vector3()), have=Math.max(sz.x,sz.y,sz.z);
      if(have>1e-4&&isFinite(have)){const f=want/have;if(Math.abs(f-1)>0.02)g.scale.multiplyScalar(f);}
    }
  }catch(e){}
  gun.add(g);W.model=g;
  /* ٨ ديسمبر: الأيدي الإجرائية (attachHands) كانت بتضيف دراع وجوانتي على السلاح
     فوق دراعات الجسم الحقيقية — إيدين فوق بعض. موديل tevy نفسه مفيهوش أي دراع
     (٦ عُقد، خامة واحدة 'weapon')، فالجسم هو اللي بيمسك السلاح من hand_r.
     الإيدين الإجرائية اتشالت من سلاح اللاعب. */
  /* إيدين الأول-شخص: ميش واحد مدموج (كانت ٢٦) — بيركّبوا على الـviewmodel
     اللي بيختفي في التالت-شخص، فمفيش إيدين فوق بعض. */
  try{ if(fromGLB && !attachFPArms(gun, md)) attachHands(gun, md); }catch(e){}
  /* العدسة: مجسم على الريل حسب الاختيار (تشخيص: window.__OPTIC يفرض نوع) */
  try{
    const forced=(typeof window!=='undefined'&&window.__OPTIC)?window.__OPTIC:null;
    const opt=forced||fittedOptic(id);
    mountOptic(gun, md, opt||null, id);   // id لجدول تصحيح الشعيرة (OPTIC_AIM)
  }catch(e){}
  try{
    g.updateMatrixWorld(true);
    const inv=gun.matrixWorld.clone().invert();
    const b=new THREE.Box3(),tmp=new THREE.Box3(),mm=new THREE.Matrix4();
    g.traverse(o=>{ if(!(o.isMesh||o.isSkinnedMesh)||!o.geometry)return;
      if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
      const gb=o.geometry.boundingBox; if(!gb)return;
      tmp.copy(gb); mm.multiplyMatrices(inv,o.matrixWorld); tmp.applyMatrix4(mm); b.union(tmp); });
    gun.userData.bbLocal=b;
  }catch(e){}
  /* ٩ ديسمبر: السلاح اللي مالوش rear_sight_point (زي AKM) كان بيورّث شعيرة السلاح اللي
     قبله، فالتصويب كان بيتغيّر حسب ترتيب التبديل. القيمة دي هي اللي pA اتظبط عليها. */
  if(md.rear_sight_point)REAR=new THREE.Vector3().fromArray(md.rear_sight_point);
  else REAR.set(0,0.09,0.055);
  if(md.front_sight_point)FRONT=new THREE.Vector3().fromArray(md.front_sight_point);
  aim();
  W.id=id;W.def=def;
  updateHUD();return 'ok '+id;
}

// ---------------- hud ----------------
function updateHUD(){
  hudUpdate(P,W);
  try{
    const md=modes.state()||{};
    // نمط النار بيتقرأ من موديول weapons (اللي بيملك الحالة) وبيتبعت للـHUD عشان يرسم الزرار
    let _fm=null,_fms=null;
    try{const _w=window.__WPN;if(_w){_fm=_w.mode?_w.mode():null;_fms=_w.modes?_w.modes(W.id):null}}catch(e){}
    updatePhud({P,W,bots,boxes,bounds:BND,zone:md.zone||null,points:md.points||[],mapJson:MAPJSON,loot,
      crouchOk:true,grounded:!!P.grounded,fireMode:_fm,fireModes:_fms});
  }catch(e){}
}
['hp','ammo','wname'].forEach(id=>{const e=document.getElementById(id);if(e)e.style.display='none'});

// ---------------- map ----------------
let SPAWN=[0,0];
let graceUntil=0, classicEnded=0, lastPhase=null;
function modePhase(){try{return (modes.state()||{}).phase}catch(e){return null}}
function modeLive(){return modePhase()==='live'}
// ---- الاهتزاز: إعداد في الشاشة، وتنفيذ عبر جسر التطبيق أو navigator.vibrate ----
const VIB = { on: true, fire: true, strength: 2 };
let FOVBASE = 70;
function readFov() {
  try {
    const cfg = settings.getSettings ? settings.getSettings() : null;
    if (cfg && cfg.fov >= 60 && cfg.fov <= 100) FOVBASE = cfg.fov | 0;
  } catch (e) {}
}
function readVib() {
  try {
    const cfg = settings.getSettings ? settings.getSettings() : null;
    if (cfg && cfg.vib) {
      VIB.on = cfg.vib.on !== false;
      VIB.fire = cfg.vib.fire !== false;
      VIB.strength = cfg.vib.strength >= 1 && cfg.vib.strength <= 3 ? cfg.vib.strength : 2;
    }
  } catch (e) {}
}
function vibrate(ms) {
  if (!VIB.on) return;
  const k = [0.55, 1, 1.6][Math.max(0, Math.min(2, (VIB.strength | 0) - 1))];
  const d = Math.max(6, Math.round(ms * k));
  try { if (window.Android && window.Android.vibrate) { window.Android.vibrate(d); return; } } catch (e) {}
  try { if (navigator.vibrate) navigator.vibrate(d); } catch (e) {}
}
try { readVib(); readFov(); } catch (e) {}
try { on('settings_change', () => { readVib(); readFov(); }); } catch (e) {}

function hurt(n){
  if(performance.now()<graceUntil)return; if(!modeLive())return;
  // ٦٠/٤١٠/٤٢٣/٤٢٤/٤٢٦/٨٩٨: السترة والخوذة بيقللوا الضرر (كانوا أرقام في الشنطة وخلاص)
  let dmg=n;
  try{const li=get('lootinv');if(li&&li.absorb){const r=li.absorb('chest',n,{});if(r&&r.dmg!=null)dmg=r.dmg}}catch(e){}
  damagePlayer(dmg); try{vibrate(38)}catch(e){}
}

/* ---- توصيل المنيو باللعبة: menu_start → تحميل الخريطة + بدء الوضع ---- */
const MENU_MODE = {mode_classic:'classic', mode_arena:'arena', mode_control:'control',
  mode_team_deathmatch:'tdm', mode_training:'training'};
function mapMode(id){
  if(/^map_arena/.test(id)) return 'arena';
  if(/^map_control|^map_domination/.test(id)) return 'control';
  if(/^map_tdm/.test(id)) return 'tdm';
  if(/^map_training/.test(id)) return 'training';
  return 'classic';
}
let NEXT_VARIANT=0;   // ١ = الساحة ٦٥م · ٣ = وادي ٢٠٠م · ٤ = ساحل ٢٠٠م (قرار علي)
async function startMatch(cfg){
  cfg = cfg || {};
  /* اختيار الخريطة من المنيو: variant بيوصّل نفس رقم نسخة الخريطة عند وكيل الخرايط.
     لو مش محدد، سيب applyMapScale تقرا ?variant= من الرابط (الافتراضي ١). */
  { const VAR_MAP = { map_valley: 3, map_coast: 4 };
    if (VAR_MAP[cfg.map]) cfg = Object.assign({}, cfg, { variant: VAR_MAP[cfg.map] });
    const _v=(cfg.variant|0);
    /* ٩٠٦: الافتراضي هنا ١ (الساحة)، لكن ٨٧٩ تحت بتحدد النسخة من الـid اللي اتحل،
       فـ«العب» من غير كارت بتروح لبلدة الساحل (٤). التعليقين القديمين كانوا متضاربين
       («الافتراضي الوادي ٣» فوق «الافتراضي الساحة ١») و`_isSmall` كان بيتحسب ومش بيتقرا. */
    NEXT_VARIANT = _v>0 ? _v : 1;
    try{ if(NEXT_VARIANT) window.__MAP_VARIANT=NEXT_VARIANT; else delete window.__MAP_VARIANT; }catch(e){} }
  /* تغيير الجودة بيتطبق هنا — أول الماتش. مفيش تبديل باسات وسط اللعب. */
  if (GFX_NEXT) { const q = GFX_NEXT; GFX_NEXT = null; try { applyGfx(q); } catch (e) {} }
  /* شاشة الاختيار بتبعت map_valley / map_coast — مفيش ملفات بالاسم ده؛ بيتبنوا من نفس الأساس بـvariant (٣ وادي · ٤ ساحل). */
  const id = ({ map_valley: 'map_classic_falcon', map_coast: 'map_classic_falcon' })[cfg.map] || cfg.map || 'map_classic_falcon';
  /* ٨٧٩ كان هنا variant ٤ لـfalcon («العب» من غير كارت كان بيروح لبلدة الساحل). ٨ ديسمبر:
     وكيل الواجهة ظبّط كارت الخريطة على variant ١، و٤ = بلدة الساحل الإجرائية اللي بترمي مباني
     الخريطة — فأي ماتش من غير variant صريح (زرار «العب»، tools/shot.mjs، استدعاء مباشر) كان
     بيرجع لـ٤ ويبني بلدة الساحل بدل الخريطة. الافتراضي بقى ١. */
  { const VBY_ID = { map_classic_falcon: 1 };
    const _vv = VBY_ID[id];
    /* شرط `!cfg.variant` مهم: كارت «واو» و«الوادي» بيحددوا نسختهم فوق في VAR_MAP، منسيبهمش ناكلهم. */
    if (_vv && !(cfg.variant > 0)) { cfg = Object.assign({}, cfg, { variant: _vv }); NEXT_VARIANT = _vv; try { window.__MAP_VARIANT = _vv; } catch (e) {} } }
  const j = await loadMap(id);
  /* ٩٧٥: مبنبدأش الماتش قبل ما أصول البيئة تخلص دمج — الدمج بعد البداية بيقفل الـmain thread. */
  try { if (window.__WORLDART && window.__WORLDART.ready) await window.__WORLDART.ready(); } catch (e) {}
  const mid = MENU_MODE[cfg.mode || ''] || mapMode(id);
  /* باج قديم: كان بيتبعت كائن ملخّص التحميل ({b,w,c,...}) بدل JSON الخريطة نفسه،
     فـmodes.S.map كان بيفضل فاضي. الصح: MAPJSON (الخريطة الخام بعد المقاس). */
  if (j) { try{ modes.setMap(MAPJSON||j); }catch(e){ logErr(e,'setMap'); }
    classicEnded = 0; graceUntil = performance.now() + 3000;
    // البوتات بتيجي من bots_config (me/vs) اللي modes بتبعتها جوّه start — والتوليد المباشر fallback بس
    // ٩٠١: playerCount كان ١ والمنيو مش بيبعت players — فـmodes كان بيلعب ماتش لاعب واحد
    // والبوتات بتتولّد برّه (spawnBotsNow) ⇒ شرط الفوز/الفرق/الاسكوربورد بيشتغل على لاعب واحد
    const _humans=Math.max(1, (cfg.players|0) || 1), _bots=Math.max(0, (cfg.bots|0) || 0);
    const _mstart=(m)=>{try{return modes.start({mode:m,playerCount:_humans+_bots,botCount:_bots,botSide:cfg.botSide||'vs',countdown:0,host:true})}catch(e){return null}};
    // ٧ ديسمبر — وضع التدريب: بوتات سلبيين (أهداف). باقي الأوضاع: اللي في cfg.
    try { const _tr=(cfg.mode==='training'||mid==='training'||/training/.test(id)); botMod.setPassive(_tr); } catch(e) {}
    try {
      const ph0=(modes.state()||{}).phase;
      if(ph0!=='live'&&ph0!=='countdown') _mstart(mid);
      if((modes.state()||{}).phase!=='live'&&(modes.state()||{}).phase!=='countdown') _mstart('classic');
    } catch (e) { _mstart('classic'); }
    /* ٠ بوتات = اللعبة تبدأ فاضية (علي ٤:٥٩). الرقم القديم (٨) كان بيحط بوتات لو اللوبي مبعتش حاجة. */
    if(!bots.length) spawnBotsNow(Math.max(0, (cfg.bots|0) || 0), (cfg.level || 1) - 1);
    /* ساعة التدريب: أهداف + ترابيزة أسلحة */
    if((mid||cfg.mode)==='training'){ try{ setupTraining(); }catch(e){ console.warn('training',e); } }
    else { TRAIN.on=false; }
    applyMapScale(1 + bots.length);   // ٨٨٨: الحجم على حسب عدد اللاعبين الحقيقي
  }
  return {map:id,mode:mid,phase:modePhase()||null};
}
on('menu_start', cfg => { startMatch(cfg).catch(e => console.warn('menu_start', e)); });
// ٧٥٩: الإنعاش بالضغط المستمر — الحركة بتتقفل من player.js عن طريق holdAction
// إعداد البوتات من modes: me = فريقي، vs = الفريق المقابل. side للعرض بس.
// ٨٨٨: تصغير الخريطة حسب عدد اللاعبين — rescaleMap بتعيد بناء الچيومتري + الصناديق + BND من نفس المصدر
// ٨٨٨: الدالة دي بتتنداه من ٣ أماكن: حدث map_scale، بداية الماتش، وتغيير عدد البوتات.
// مهم: مفيش أي موديول بيطلق map_scale دلوقتي — عشان كده startMatch بينداها بنفسه.
function applyMapScale(players){ try {
  if(!MAPCTX || !players) return null;
  const s = rescaleMap(MAPCTX, players);
  /* ٩٠٠ب (البوّابة): رقم الخريطة اللي clearMapGeometry بتزوّده بيتحط على MAPCTX، وperf بيقرا
     S.ctx.mapEpoch وS.ctx هو game — كائنين مختلفين، فالرقم مكانش بيوصل ودفعات الإقلاع
     عمرها ما اتفكّت. السطر ده هو الوصلة. */
  game.mapEpoch = (game.mapEpoch || 0) + 1;
  if(MAPCTX.BND) BND = MAPCTX.BND;
  if(MAPCTX.groundMat) GROUND_MAT = MAPCTX.groundMat;
  /* ٨٧٥: إعادة بناء الغرف والبروبس بعد أي rebuild. قبل كده الچيومتري بيتغيّر والبروبس
     بتفضل على خريطة تانية (worldart بيقرا __SCALED_MAP مرة واحدة عند init) → حتت
     طايرة في الهوا وحيطان مش بتاعة البيوت. */
  /* ٩٣٣: الـctx اللي بيتبني عليه العالم هو MAPCTX (فيه scene/worldMeshes/boxes/townHouses)،
     وgame كائن تاني. إعادة التهيئة بـgame كانت بتخلي interiors تقرا ctx.townHouses = undefined
     فترجع لـfallback أقرب ٥ مبانٍ: ٣٤ بيت بلا هيكل وسقف. قياس على variant 4: world.js
     اختار ٣٩ بيت في كل بناء (__BGLOG)، وinteriors سجّل ليستة ٠ في البناءين الأخيرين. */
  try { const im = get('interiors'); if (im && im.init) im.init(MAPCTX || game); } catch(e){ logErr(e,'rescale:interiors'); }
  try { const wa = get('worldart'); if (wa && wa.init) wa.init(MAPCTX || game); } catch(e){ logErr(e,'rescale:worldart'); }
  try { window.__CAMOBJ = game.camera || cam; window.__REN = game.renderer || R; window.__WS = game.scene || scene; } catch(e) {}
  return s;
} catch(e){ logErr(e,'map_scale'); return null; } }
on('map_scale', d => { if(d && d.players) applyMapScale(d.players); });
on('bots_config', c => { try {
  const me=Math.max(0,(c&&c.me)|0), vs=Math.max(0,(c&&c.vs)|0), t=me+vs;
  if(!t) return;
  if(bots.length===t) return;                      // نفس العدد — مش هنعيد التوليد
  for(const b of bots) scene.remove(b.m); bots.length=0;
  spawnBotsNow(t, DIFF_LEVEL, vs/t);
  applyMapScale(1 + bots.length);
} catch(e){ logErr(e,'bots_config'); } });
on('squad_revive_start', () => { try{holdAction('revive', true)}catch(e){} });
on('squad_revive_cancel', () => { try{holdAction('revive', false)}catch(e){} });
// هوك للفرق: تشغيل ماتش كامل في متصفح بلا واجهة بدون المرور على المنيو
window.__START_MATCH = (mapId, opts) => startMatch(Object.assign({}, opts || {}, {map: mapId || (opts && opts.map) || 'map_arena_yard'}));

let _loadP=null;
async function loadMap(id){
  // تحميل واحد في المرة: لو فيه تحميل شغّال نستناه الأول عشان الخرائط متتراكمش
  if(_loadP){ try{ await _loadP; }catch(e){} }
  const p=_doLoad(id); _loadP=p;
  try{ return await p; } finally{ if(_loadP===p) _loadP=null; }
}
let MAPCTX=null;   // نفس الكائن اللي loadMapInto بيحط عليه mapJsonRaw — لازم لـrescaleMap
async function _doLoad(id){
  const _pg=(v)=>{try{loadProgress(v)}catch(e){}};
  _pg(8);
  // تنضيف الخريطة القديمة قبل تحميل جديدة (كانت بتتراكم فوق بعضها)
  for(const it of loot)scene.remove(it.m);loot.length=0;
  for(const b of bots)scene.remove(b.m);bots.length=0;
  MAPCTX={scene,worldMeshes,boxes};
  if(NEXT_VARIANT) MAPCTX.mapVariant=NEXT_VARIANT;
  const _map=await loadMapInto(MAPCTX,id);
  game.mapEpoch = (game.mapEpoch || 0) + 1;   // ٩٠٠ب: كل بناء خريطة = رقم جديد لـperf
  _pg(45);
  const j=_map.json;
  MAPJSON=j;
  BND=_map.BND; GROUND_MAT=_map.groundMat;
  const sp=j.spawns.team_a[0];
  const _sp=(pickSpawn(j.spawns.team_a)||[sp.position[0],sp.position[2]]);
  SPAWN=[_sp[0],_sp[1]];
  P.x=SPAWN[0];P.z=SPAWN[1];
  /* اتجاه وش اللاعب = rotation_y بتاع السبان المختار نفسه (world.js بيحسبه بـatan2(-dx,-dz)
     ناحية البلدة). قبل كده كنا بنرميه ونتجه للمركز، فاللاعب كان بيقف بضهره للمباني.
     لو السبان ملوش rotation_y، نرجع للمركز زي الأول. */
  { const _sa=j.spawns.team_a||[];
    let _sel=null;
    for(const _s of _sa){ if(_s&&_s.position&&Math.abs(_s.position[0]-SPAWN[0])<0.01&&Math.abs(_s.position[2]-SPAWN[1])<0.01){_sel=_s;break;} }
    const _ry=(_sel&&_sel.rotation_y!=null)?_sel.rotation_y:(sp&&sp.rotation_y);
    if(_ry!=null && isFinite(_ry)) P.yaw=(+_ry)*Math.PI/180;
    else { const dx=0-SPAWN[0], dz=0-SPAWN[1], L=Math.hypot(dx,dz)||1;
           P.yaw=Math.atan2(-dx/L,-dz/L); } }

  initBots(j);
  spawnMapLoot(j);
  spawnEpic(id,j);
  _pg(70);
  const props=await spawnEnv(j);
  { const _c=clearSpawn(SPAWN[0],SPAWN[1]); if(_c[0]!==SPAWN[0]||_c[1]!==SPAWN[1]){ SPAWN=[_c[0],_c[1]]; if(!(typeof P!=='undefined'&&P.dead)){ P.x=SPAWN[0]; P.z=SPAWN[1]; } } }
  _pg(92);
  applyGfx(GFX);
  // جو الصوت حسب الخريطة: ليل لو الخريطة ليلية، وإلا ريح الصحرا نهار
  try{const night=/night|ليل/i.test(id)||(j.meta&&String(j.meta.time||'').toLowerCase()==='night');af.ambience(night?'night':'wind');}catch(e){}
  try{emit(EV.MAP_LOADED,{id})}catch(e){}
  _pg(100);
  return {b:j.buildings.length,w:j.walls.length,c:j.cover.length,t:j.trees.length,loot:loot.length,name:j.meta.name_ar,props};
}


// ---------------- env props (assets-env) ----------------
const ENV_MODELS=[
 'desert_batch1_plants_rocks/tree_palm.glb',
 'desert_batch1_plants_rocks/tree_palmTall.glb',
 'desert_batch1_plants_rocks/cactus_tall.glb',
 'desert_batch1_plants_rocks/cactus_short.glb',
 'desert_batch1_plants_rocks/plant_bushLarge.glb',
 'desert_batch1_plants_rocks/rock_largeA.glb',
 'desert_batch1_plants_rocks/rock_largeC.glb',
 'desert_batch1_plants_rocks/rock_smallA.glb',
 'desert_batch2_props/barrel.glb',
 'desert_batch2_props/crate.glb',
 'desert_batch2_props/urn-round.glb',
 'desert_batch2_props/lightpost-single.glb',
 'desert_batch3_ruins/stone-wall-damaged.glb',
 'desert_batch3_ruins/column-large.glb',
 'desert_sandbags/sandbag_wall_2m.glb',
 'desert_C2_props/ammo_crate.glb'];
async function spawnEnv(j){
  // بروبس البيئة: بنحط كل نوع موديل في InstancedMesh (ميش واحد لكل جزء مادة)
  // بدل نسخة كاملة لكل بروب — كان ١٥٠ بروب × أجزاء = ١٣٠٠ ميش و١٣٠٠ draw call.
  const gl=new GLTFLoader();const cache={};
  const one=p=>cache[p]||(cache[p]=new Promise(r=>gl.load('assets/env/'+p,x=>r(x.scene),undefined,()=>r(null))));
  let seed=1337;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
  const half=(j.bounds.max[0]||120)*0.9;
  const placedByModel={};let placed=0;
  const YUP=new THREE.Vector3(0,1,0);
  for(let i=0;i<260&&placed<150;i++){
    const path=ENV_MODELS[Math.floor(rnd()*ENV_MODELS.length)];
    const src=await one(path);if(!src)continue;
    const x=(rnd()*2-1)*half,z=(rnd()*2-1)*half;
    const inside=boxes.some(b=>{const dx=x-b.x,dz=z-b.z,c=Math.cos(b.r),s=Math.sin(b.r);
      const lx=dx*c-dz*s,lz=dx*s+dz*c;return Math.abs(lx)<b.w/2+1.3&&Math.abs(lz)<b.d/2+1.3});
    if(inside)continue;
    if(Math.hypot(x-SPAWN[0],z-SPAWN[1])<4)continue;
    const q=new THREE.Quaternion().setFromAxisAngle(YUP,rnd()*Math.PI*2);
    const sc=.9+rnd()*.35;
    const m4=new THREE.Matrix4().compose(new THREE.Vector3(x,0,z),q,new THREE.Vector3(sc,sc,sc));
    (placedByModel[path]=placedByModel[path]||[]).push(m4);
    placed++;
  }
  for(const path in placedByModel){
    const src=await one(path);if(!src)continue;
    src.updateMatrixWorld(true);
    const parts=[];src.traverse(o=>{if(o.isMesh&&o.geometry)parts.push(o)});
    const list=placedByModel[path];
    for(const part of parts){
      const geo=part.geometry.clone().applyMatrix4(part.matrixWorld);
      const im=new THREE.InstancedMesh(geo,part.material,list.length);
      for(let i=0;i<list.length;i++)im.setMatrixAt(i,list[i]);
      im.instanceMatrix.needsUpdate=true;im.castShadow=true;im.receiveShadow=true;
      im.frustumCulled=false;im.userData.kind='wood';
      scene.add(im);worldMeshes.push(im);
    }
  }
  return placed;
}

// ---------------- bots (5 difficulty levels) ----------------
const DIFF=[
  {ar:'سهل',    react:850, err:.085, dmg:8,  rpm:260, spd:2.1, hp:100, range:45, burst:3, rest:950, turn:2.2},
  {ar:'عادي',   react:600, err:.060, dmg:11, rpm:360, spd:2.7, hp:100, range:60, burst:4, rest:750, turn:3.0},
  {ar:'صعب',    react:420, err:.042, dmg:14, rpm:470, spd:3.2, hp:110, range:75, burst:5, rest:600, turn:3.8},
  {ar:'محترف',  react:300, err:.026, dmg:17, rpm:560, spd:3.6, hp:120, range:90, burst:6, rest:480, turn:4.6},
  {ar:'أسطوري', react:190, err:.014, dmg:21, rpm:650, spd:4.0, hp:140, range:110,burst:8, rest:360, turn:5.4},
];
const BOT_NAMES=['فهد','صقر','نمر','ذئب','أسد','سيف','خالد','عمر','رمزي','جبل','حر','شاهين','باز','ضرغام'];
const bots=[];          // نسخة متزامنة من بوتات الوحدة (نفس الشكل القديم: m/team/hp)
let botApi=null;

/* ---- توصيل وحدة البوتات (mod-bots) ---- */
function initBots(j){
  try{
    botApi = botMod.init({
      scene, boxes, mapJson:j||null, spawns:(j&&j.spawns)||null, bounds:BND,
      vehicles: vehicleApi,
      onPlayerHit:(dmg)=>hurt(dmg),
      onKill:(killer,victim)=>{
        // كان فيه معالجين بنفس الاسم (مفتاح مكرر) فالتاني كان بيلغي الأول وfeed القتل ماكانش بيتحدّث.
        // bots.js بينادي killer='player' لما اللاعب يقتل، أو كائن البوت لما بوت يقتل بوت.
        const byPlayer = killer==='player' || killer===P || (killer && killer.isPlayer);
        const kn = byPlayer ? 'أنت' : ((killer && killer.name) || 'بوت');
        const vn = (victim && victim.name) || 'بوت';
        /* قتل بوت لبوت كان بيضيع: modes.reportKill كانت بتتنادى لقتل اللاعب بس،
           فعدادات الفرق والاسكوربورد ماكانتش بتشوف غير قتل اللاعب. */
        try{
          const M=get('modes');
          if(M&&M.reportKill&&victim&&victim.id){
            const vi=bots.indexOf(victim);
            if(vi>=0) M.reportKill(byPlayer?'P':(killer&&killer.id?'bot'+bots.indexOf(killer):null),'bot'+vi,
              {damage:Math.round(victim._dmg||0),head:false});
          }
        }catch(e){}
        try{ pushKill(kn, vn); }catch(e){}
        try{ sfx.kill(); }catch(e){}
        if(byPlayer) toast('قتلت '+vn);
      },
      player:{x:P.x,z:P.z,y:P.y,hp:P.hp,dead:!!P.dead,team:0,isPlayer:true}
    });
    botApi.setConfig({spawnRing:[26,40], buddyRing:[26,36], nameTags:true, enemyShare:.7});
  }catch(e){ console.warn('bots init',e); botApi=null; }
  syncBots();
}
function dressBots(){
  if(!chars.ready()) return 0;
  let n=0;
  for(const b of bots){
    // الجسم بقى في bots.js (b._ch). هنا بنحط السلاح الحقيقي في إيده بس،
    // وبنخفي علبة السلاح القديمة لو السلاح الحقيقي اتحمّل.
    const g = b._ch;
    if(!g) continue;
    if(g.userData && g.userData.heldGun) continue;
    /* ٨ ديسمبر: كل بوت كان بياخد نسخة من wpn_m416.glb = ٤٩٬٨٢٨ تراينجل (أغلى من
       سلاح اللاعب نفسه). البوتات عندها ميش إجرائي في bots.js (~١٬٥٠٠ تراينجل)
       وموضعه في إيدها صح، فمفيش داعي للـGLB. ٨ بوتات = ٤٠٠ ألف تراينجل اتشالت. */
    // try { putGunInHand(g); } catch (e) {}
    if(b.gun) b.gun.visible = true;
    n++;
  }
  return n;
}
function syncBots(){ bots.length=0; if(botApi){ for(const b of botMod.list()) bots.push(b); } }
// سقف البوتات بمقاس الخريطة: classic_falcon (٩٠٠م) = ٨، وأي خريطة أكبر بتاخد أكتر لحد ١٦
// سقف البوتات: كان مربوط بحجم الخريطة (max 8 على falcon) فكان بيقص طلب الأوضاع ٠-٢٠ لـ٨
// من غير ما حد ياخد باله. القرار بقى من الأوضاع (botCount) والسقف هنا ٢٠ زي modes.botPlan.
function botCap(){ return 20; }
function botTeamPlan(){
  /* الفرق من الأوضاع: teams>2 = فرق حقيقية بألوانها (قرار علي ٤:٤٠). default ٢ = القديم. */
  let teams=2, teamColors=null;
  try{
    const st=(modes.settings&&modes.settings())||{};
    /* العدد المطلوب من اللوبي (cfg.teams) مش teamCount المحسوب.
       teamCount بيتحسب من السكواد (١٦ لاعب ÷ ٤ = ٤ فرق) وده مش طلب المستخدم —
       الافتراضي لازم يفضل فريقين زي الأول. */
    const tc=(st.teams|0)||0;
    if(tc>2) teams=Math.min(4,tc);
    if(teams>2){
      const order=(modes.TEAM_ORDER&&modes.TEAM_ORDER.length)?modes.TEAM_ORDER:['red','green','blue','yellow'];
      const pick=(modes.teamPick&&modes.teamPick())||'green';
      const i0=Math.max(0, order.indexOf(pick));
      const cols=[];
      for(let k=0;k<teams;k++){
        const id=order[(i0+k)%order.length];
        const h=String((modes.teamColorOf&&modes.teamColorOf(id))||'#35d05a').replace('#','');
        cols.push(parseInt(h,16));
      }
      teamColors=cols;
    }
  }catch(e){}
  let look=null; try{ if(modes.botCustomAt) look=modes.botCustomAt; }catch(e){}
  return {teams, teamColors, look};
}
function spawnBotsNow(n,level,enemyShare){
  if(!botApi){ try{logErr('bots failed to init (botApi=null)','bots')}catch(e){} return 0; }
  const plan=botTeamPlan();
  const k=botApi.spawn(Math.min(n|0, botCap()), Math.max(0,Math.min(4,(level|0))), {enemyShare:(enemyShare==null?.7:enemyShare), nameTags:true, teams:plan.teams, teamColors:plan.teamColors, look:plan.look});
  syncBots(); dressBots();
  if(!k && (n|0)>0){ try{logErr('spawnBotsNow returned 0 (cap='+botCap()+', asked='+(n|0)+')','bots')}catch(e){} }   // asked=0 مش خطأ، ده الوضع الافتراضي
  return k;
}
let DIFF_LEVEL=1;
function losClear(x0,z0,x1,z1){
  for(const b of boxes){
    if(b.h<1.6)continue;
    const c=Math.cos(b.r),s2=Math.sin(b.r);
    const tx=(x,z)=>{const dx=x-b.x,dz=z-b.z;return [dx*c-dz*s2,dx*s2+dz*c]};
    const [ax,az]=tx(x0,z0),[bx,bz]=tx(x1,z1);
    const dx=bx-ax,dz=bz-az,hw=b.w/2,hd=b.d/2;
    let t0=0,t1=1,ok=true;
    const clip=(pp,q)=>{if(Math.abs(pp)<1e-9)return q>=0;const r=q/pp;
      if(pp<0){if(r>t1)return false;if(r>t0)t0=r}else{if(r<t0)return false;if(r<t1)t1=r}return true};
    ok=clip(-dx,ax+hw)&&clip(dx,hw-ax)&&clip(-dz,az+hd)&&clip(dz,hd-az);
    if(ok)return false;
  }
  return true;
}
function makeBot(i,team){
  const d=DIFF[DIFF_LEVEL];
  const col=team?0xa63a2a:0x2f6a3a;
  const m=new THREE.Mesh(new THREE.CapsuleGeometry(.3,1.1,4,8),new THREE.MeshLambertMaterial({color:col}));
  m.castShadow=true;scene.add(m);
  return {m,team,hp:d.hp,max:d.hp,name:BOT_NAMES[(i+DIFF_LEVEL*3)%BOT_NAMES.length],d,
    nextThink:0,nextShot:0,burst:0,restUntil:0,lastSeen:0,seenX:0,seenZ:0,strafe:Math.random()<.5?1:-1,strafeUntil:0};
}
// ٧٩١: حدود الخريطة بمحورين — الساحة ٤٥×٧٨ مش مربّعة، فقصّ ±BND كان بيحبس البوتات في ±٢١٫٥
// على المحور الطويل ومكانوش بيوصلوا القاعدتين. world.buildMapGeometry بيحط __MAP_BOUNDS.
function mapHXZ(){
  const mb = (typeof window !== 'undefined' && window.__MAP_BOUNDS) || null;
  return mb ? { hx: mb.hx, hz: mb.hz } : { hx: BND, hz: BND };
}
function spawnBots(n,level,enemyShare=.7){
  for(const b of bots)scene.remove(b.m);
  bots.length=0;DIFF_LEVEL=Math.max(0,Math.min(4,level|0));
  const ne=Math.max(1,Math.round(n*enemyShare)),nf=n-ne;
  for(let i=0;i<ne;i++)bots.push(makeBot(i,1));
  for(let i=0;i<nf;i++)bots.push(makeBot(i+ne,0));
  placeBots();
  return bots.length;
}
function placeBots(){
  const enemy=bots.filter(b=>b.team===1),friend=bots.filter(b=>b.team===0);
  const placed=[];
  const far=(x,z,minP,minB)=>Math.hypot(x-P.x,z-P.z)>=minP&&placed.every(q=>Math.hypot(x-q[0],z-q[1])>=minB);
  const put=(b,i,minP,minB)=>{
    let x=0,z=0,ok=false;
    for(let t=0;t<90&&!ok;t++){
      const a=(i*2.399+t*0.7), r=minP+4+((t*3.7+i*5)%24);
      x=P.x+Math.sin(a)*r; z=P.z-Math.cos(a)*r;
      const {hx,hz}=mapHXZ();
      if(Math.abs(x)<hx-6&&Math.abs(z)<hz-6&&far(x,z,minP,minB))ok=true;
    }
    b.m.position.set(x,1,z);b.m.visible=true;b.hp=b.max;
    b.grace=performance.now()+3000;placed.push([x,z]);
  };
  enemy.forEach((b,i)=>put(b,i,25,6));
  friend.forEach((b,i)=>put(b,i,25,6));
}
function botCanSee(b,tx,tz){
  const dx=tx-b.m.position.x,dz=tz-b.m.position.z;
  const dist=Math.hypot(dx,dz);
  if(dist>b.d.range)return false;
  return losClear(b.m.position.x,b.m.position.z,tx,tz);
}
function moveBot(b,dx,dz,dt){
  const len=Math.hypot(dx,dz)||1;const sp=b.d.spd*dt;
  const nx=b.m.position.x+dx/len*sp,nz=b.m.position.z+dz/len*sp;
  const blocked=(x,z)=>{ const {hx,hz}=mapHXZ(); return Math.abs(x)>hx-1||Math.abs(z)>hz-1||boxes.some(bb=>{
    const ddx=x-bb.x,ddz=z-bb.z,c=Math.cos(bb.r),s2=Math.sin(bb.r);
    const lx=ddx*c-ddz*s2,lz=ddx*s2+ddz*c;return Math.abs(lx)<bb.w/2+.4&&Math.abs(lz)<bb.d/2+.4});};
  if(!blocked(nx,b.m.position.z))b.m.position.x=nx;
  if(!blocked(b.m.position.x,nz))b.m.position.z=nz;
}
function updateBots(dt){
  const now=performance.now();
  for(const b of bots){
    if(!b.m.visible)continue;
    const bp=b.m.position;
    // pick target: nearest visible enemy (player if team 1, enemy bots if team 0)
    let tx=null,tz=null,tbest=1e9,tid=null;
    if(b.team===1&&!P.dead){
      if(botCanSee(b,P.x,P.z)){const dd=Math.hypot(P.x-bp.x,P.z-bp.z);if(dd<tbest){tbest=dd;tx=P.x;tz=P.z;tid='P'}}
    }
    for(const o of bots){
      if(!o.m.visible||o.team===b.team)continue;
      if(!botCanSee(b,o.m.position.x,o.m.position.z))continue;
      const dd=Math.hypot(o.m.position.x-bp.x,o.m.position.z-bp.z);
      if(dd<tbest){tbest=dd;tx=o.m.position.x;tz=o.m.position.z;tid=o}
    }
    if(tx!==null){b.lastSeen=now;b.seenX=tx;b.seenZ=tz}
    // face target
    const aimX=tx!==null?tx:b.seenX,aimZ=tx!==null?tz:b.seenZ;
    if(tx!==null||b.lastSeen){
      const want=Math.atan2(aimX-bp.x,aimZ-bp.z);
      b.m.rotation.y=want;
    }
    // movement
    if(tx!==null){
      if(tbest>9)moveBot(b,tx-bp.x,tz-bp.z,dt);
      else{
        if(now>b.strafeUntil){b.strafe*=-1;b.strafeUntil=now+700+Math.random()*900}
        moveBot(b,Math.cos(b.m.rotation.y)*b.strafe,-Math.sin(b.m.rotation.y)*b.strafe,dt);
      }
    }else if(b.lastSeen&&now-b.lastSeen<6000){
      moveBot(b,b.seenX-bp.x,b.seenZ-bp.z,dt);
    }
    // shooting
    if(tx!==null&&now>b.nextShot&&now>b.restUntil&&modeLive()){
      const d=b.d;
      if(b.burst<=0){b.burst=d.burst;b.restUntil=now+d.rest}
      b.burst--;b.nextShot=now+60000/d.rpm;
      const err=d.err*(1+tbest/60);
      const hit=Math.random()>err;
      if(hit){
        if(tid==='P'){hurt(d.dmg);}
        else if(tid&&tid.hp!==undefined){tid.hp-=d.dmg;if(tid.hp<=0){tid.m.visible=false}}
      }
    }
  }
}
const ray=new THREE.Raycaster();

// ---------------- loot ----------------
const loot=[];const lootGeo=new THREE.BoxGeometry(.34,.34,.34);
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function addLoot(kind,id,x,z,tier){
  const col=kind==='ammo'?(AMMO[id]||{color:0xc9a227}).color:(tier==='epic'?0x9b59d0:tier==='rare'?0x3d8ee0:0x9a9a9a);
  const m=new THREE.Mesh(lootGeo,new THREE.MeshLambertMaterial({color:col}));
  m.position.set(x,.34,z);scene.add(m);
  loot.push({m,kind,id,tier,spin:Math.random()*6.28});
  return loot[loot.length-1];
}
function removeLoot(it){scene.remove(it.m);const i=loot.indexOf(it);if(i>=0)loot.splice(i,1)}
function spawnEpic(mapId,j){
  const n=epicPointsFor(mapId);if(!n||!LOOT_T.epic.length)return 0;
  const half=((j.bounds&&j.bounds.max&&j.bounds.max[0])||120)*0.85;
  const r=rng(hash(mapId)||7);
  let made=0;
  for(let i=0;i<n*12&&made<n;i++){
    const x=(r()*2-1)*half,z=(r()*2-1)*half;
    const inside=boxes.some(b=>{const dx=x-b.x,dz=z-b.z,c=Math.cos(b.r),s=Math.sin(b.r);
      const lx=dx*c-dz*s,lz=dx*s+dz*c;return Math.abs(lx)<b.w/2+1&&Math.abs(lz)<b.d/2+1});
    if(inside)continue;
    if(Math.hypot(x-SPAWN[0],z-SPAWN[1])<8)continue;
    const wid=LOOT_T.epic[Math.floor(r()*LOOT_T.epic.length)];
    addLoot('weapon',wid,x,z,'epic');made++;
  }
  return made;
}
function spawnMapLoot(j){
  // اللوت كله بقى في lootinv (حسب نوع المبنى والمنطقة)
  try{const li=get('lootinv');if(li&&li.spawnMapLoot)return li.spawnMapLoot(j)}catch(e){console.warn('[loot] spawn',e&&e.message)}
  return 0;
}
const AMMO_PICK={common:30,rare:45,epic:60};
const lootEl=document.getElementById('lootbox');
let lootKey='';
function takeItem(it){
  // السعة والعتاد والوزن بيتقرروا في lootinv
  try{const li=get('lootinv');if(li&&li.takeWorld){li.takeWorld(it);lootKey='';return}}catch(e){}
  lootKey='';updateLootPanel();
}
function updateLootPanel(){
  // القايمة بقت في lootinv (أيقونة + مسافة + خانات + شنطة الموت)
  try{const li=get('lootinv');if(li&&li.renderNear)return li.renderNear()}catch(e){}
}
function pickup(){
  // الالتقاط (تلقائي للذخيرة والعلاج + زرار واحد للقريب) في lootinv
  try{const li=get('lootinv');if(li&&li.pickupNearby)return li.pickupNearby()}catch(e){}
}

// ---------------- shooting ----------------
// ٨٨٣: إشارة «اللاعب ضرب» لكل طلقة. كائن واحد معاد استخدامه = صفر تخصيص لكل طلقة.
// الاسم 'player_shot' مش 'shot' بقصد: 'shot' (EV.SHOT) مربوط بالفعل بـaudiofx وdecals وimpactfx
// وبينزل مع اصطدام الرصاصة بس؛ لو اتبعت مع كل طلقة الصوت هيتضاعف والأثر هيتحسب مرتين.
const PLAYER_SHOT = { from: 'player' };

const CBAPI=()=>{try{return get('combat')}catch(e){return null}};
/* ---------------- ساعة التدريب (علي ٥:٠٨) ----------------
   أهداف تصويب على مسافات مختلفة + ترابيزة أسلحة + مفيش موت ومفيش مؤقت. */
const TRAIN={on:false,targets:[]};
function trainLabel(text,x,y,z){
  try{
    const c=document.createElement('canvas');c.width=256;c.height=64;
    const g=c.getContext('2d');
    g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,256,64);
    g.font='700 34px Cairo,sans-serif';g.fillStyle='#ffd76a';g.textAlign='center';g.textBaseline='middle';
    g.fillText(String(text||''),128,34);
    const t=new THREE.CanvasTexture(c);t.needsUpdate=true;
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false}));
    sp.scale.set(1.7,.42,1);sp.position.set(x,y,z);scene.add(sp);return sp;
  }catch(e){return null}
}
function trainTarget(x,z,label){
  const g=new THREE.Group();
  const post=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,1.5,6),new THREE.MeshLambertMaterial({color:0x6b5230}));
  post.position.y=.75;g.add(post);
  const plate=new THREE.Mesh(new THREE.CircleGeometry(.55,20),new THREE.MeshLambertMaterial({color:0xd8b45a,side:THREE.DoubleSide}));
  plate.position.y=1.55;g.add(plate);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.3,.06,8,20),new THREE.MeshLambertMaterial({color:0x8a3a2a}));
  ring.position.set(0,1.55,.03);g.add(ring);
  g.position.set(x,0,z);scene.add(g);
  const t={g,plate,ring,hp:100,max:100,downAt:0,moving:false,baseX:x,baseZ:z,dir:1,label};
  plate.userData.target=t;ring.userData.target=t;
  TRAIN.targets.push(t);
  trainLabel(label,x,2.5,z);
  return t;
}
function setupTraining(){
  TRAIN.on=true;
  for(const t of TRAIN.targets){ try{scene.remove(t.g)}catch(e){} }
  TRAIN.targets.length=0;
  const sx=SPAWN[0]||0, sz=SPAWN[1]||0;
  /* ٤ ثابتة على ١٠/٢٥/٥٠/١٠٠م + ٢ متحركة */
  [[10,'١٠م'],[25,'٢٥م'],[50,'٥٠م'],[100,'١٠٠م']].forEach(([d,lb])=>trainTarget(sx+d,sz-d,lb));
  const m1=trainTarget(sx-9,sz+7,'متحرك'); m1.moving=true;
  const m2=trainTarget(sx-16,sz+13,'متحرك'); m2.moving=true;
  /* ترابيزة الأسلحة على ٥م — كل الأسلحة ببلاش */
  try{
    const ids=Object.keys(WEAPONS);
    const n=Math.min(19,ids.length);
    const len=Math.max(6,n*0.75);
    const table=new THREE.Mesh(new THREE.BoxGeometry(len,.14,1.3),new THREE.MeshLambertMaterial({color:0x7a5a34}));
    table.position.set(sx,1.0,sz-5);scene.add(table);
    for(const dx of [-len/2+0.6,len/2-0.6]){
      const leg=new THREE.Mesh(new THREE.BoxGeometry(.14,1,1.1),new THREE.MeshLambertMaterial({color:0x5c4326}));
      leg.position.set(sx+dx,.5,sz-5);scene.add(leg);
    }
    for(let i=0;i<n;i++){
      const id=ids[i];
      const x=sx-len/2+0.5+(len-1)*(n>1?i/(n-1):.5);
      const it=addLoot('weapon',id,x,sz-5);
      try{ it.m.position.y=1.32; }catch(e){}
      trainLabel((WEAPONS[id]&&WEAPONS[id].ar)||id,x,1.95,sz-5);
    }
    trainLabel('الأسلحة — كلها ببلاش',sx,2.6,sz-5);
  }catch(e){}
  /* صندوق قنابل: العدّادات أصلًا مليانة في التدريب */
  trainLabel('قنابل',sx+2,2.2,sz-4);
  try{ logErr('training ready · targets='+TRAIN.targets.length,'train'); }catch(e){}
  return TRAIN.targets.length;
}
try{ if(typeof window!=='undefined') window.__TRAIN={ state:TRAIN, hit:hitTrainTarget, setup:setupTraining, refresh:updateTraining }; }catch(e){}
function updateTraining(now){
  if(!TRAIN.on)return;
  for(const t of TRAIN.targets){
    if(t.downAt){
      if(now-t.downAt>3000){ t.downAt=0;t.hp=t.max;t.g.rotation.x=0;t.g.position.y=0; }
      continue;
    }
    if(t.moving){
      const off=Math.sin(now/1400)*3.2;
      t.g.position.x=t.baseX+off;
    }
  }
}
function hitTrainTarget(h){
  const t=h&&h.object&&h.object.userData&&h.object.userData.target;
  if(!t||t.downAt)return false;
  t.hp-=25;
  try{sfx.hit(true)}catch(e){}
  if(t.hp<=0){ t.downAt=performance.now(); t.g.rotation.x=-Math.PI/2.1; t.g.position.y=.15; }
  return true;
}

function shoot(){
  const now=performance.now();
  if(!W.def)return;
  // ٥٥٤: قاعدة السلاح جوّه العربية — السواق بمسدس بس، الراكب بأي سلاح. بدون السطرين ده القاعدة موجودة ومحدش بيسألها.
  try{const fr=window.__VEH&&window.__VEH.fireRule&&window.__VEH.fireRule(W.id);if(fr&&!fr.ok)return}catch(e){}
  // ٧٦٠: ممنوع تضرب وانت بتتعالج (combat.canFire ← lootinv.healing)
  try{const cf=window.__CANFIRE&&window.__CANFIRE();if(cf&&!cf.ok)return}catch(e){}
  if(W.reloading)return;
  if(W.mag<=0){sfx.dryFire();reload();return}
  if(now<W.next)return;
  const d=W.def;
  W.next=now+60000/d.rpm;
  W.mag--;
  try { emit('player_shot', PLAYER_SHOT); } catch (e) {}
  if (VIB.fire) { try { vibrate(18); } catch (e) {} }
  sfx.fire(W.id,false,W.def.soundFire);
  try{if(!get('attach').isSuppressed())af.shot(W.id)}catch(e){}
  try{botMod.hearShot(P.x,P.z,1)}catch(e){}
  const pellets=d.pellets||1;
  // ٤٥/٤٦/٤٧/٨٨٦/٨٨٧: الانتشار من combat (جو/جري/قعدة/انبطاح/تسخين)
  let spread=(P.ads?.0035:.018)*(P.crouch?.7:1);
  try{const CB=CBAPI();if(CB&&CB.spreadFor){const mv=!!(keys&&(keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD||keys.ArrowUp||keys.ArrowLeft||keys.ArrowDown||keys.ArrowRight));spread=CB.spreadFor(W,P,{moving:mv,air:!P.grounded})}}catch(e){}
  const origin=cam.getWorldPosition(new THREE.Vector3());
  const base=cam.getWorldDirection(new THREE.Vector3());
  if(scopes.isOpen()){const zd=scopes.zeroing.dir({x:base.x,y:base.y,z:base.z});base.set(zd.x,zd.y,zd.z).normalize()}
  // ٦٢: سقوط الرصاص للسنايبر على المسافة
  try{const CB=CBAPI();if(CB&&CB.dropDir){const nd=CB.dropDir(W,base,400,0);if(nd)base.copy(nd)}}catch(e){}
  const live=bots.filter(b=>b.m.visible).map(b=>b.m);
  ray.set(origin,base);
  const wh=ray.intersectObjects(worldMeshes,false)[0];
  // الطلقة اللي بتخبط في بوت أو في الهوا لازم تطلق الحدث كمان — من غيره الصوت المتوهج والاهتزاز بيظهروا على الحيطة بس
  try{emit(EV.SHOT,{origin:origin.clone(),dir:base.clone(),weapon:W.id,hit:wh||null})}catch(e){}
  let nearest=1e9;
  for(let i=0;i<pellets;i++){
    const v=base.clone();
    v.x+=(Math.random()-.5)*spread*2;v.y+=(Math.random()-.5)*spread*2;v.normalize();
    // fixed 15% aim assist: nudge toward the closest bot inside 3 degrees
    let best=null,bestDot=Math.cos(3*Math.PI/180);
    for(const m of live){const to=m.position.clone().sub(origin).normalize();
      const dt=to.dot(base);if(dt>bestDot){bestDot=dt;best=m}}
    if(best){const to=best.position.clone().sub(origin).normalize();v.lerp(to,.15).normalize()}
    ray.set(origin,v);
    /* أهداف التدريب: بتتضرب قبل البوتات (مفيش بوتات في التدريب أصلًا) */
    if(TRAIN.on){
      const ht=ray.intersectObjects(TRAIN.targets.map(t=>[t.plate,t.ring]).flat())[0];
      if(ht){ hitTrainTarget(ht); nearest=Math.min(nearest,ht.distance); continue; }
    }
    const h=ray.intersectObjects(live)[0];
    if(h){nearest=Math.min(nearest,h.distance);if(wh&&h.distance>=wh.distance)continue;const b=bots.find(b=>b.m===h.object);
      if(!b)continue;
      if(performance.now()<(b.grace||0))continue;
      // ٥٩: مناطق الإصابة من combat (راس/صدر/بطن/دراع/رجل) بدل راس-أو-جسم
      const CB=CBAPI();
      let zone='chest';
      try{if(CB&&CB.zoneOf)zone=CB.zoneOf(h.point,b)}catch(e){zone=(h.point.y>(b.m.position.y+1.35))?'head':'chest'}
      const head=zone==='head';
      // ٧٦٠ (علي ٥:٠٧): معاملات ببجي — راس ×٢.٥، صدر ×١، بطن ×١.١، دراع ×٠.٩، رجل ×٠.٩
      let _dm=d.dmg*(head?2.5:(zone==='leg'?0.9:(zone==='arm'?0.9:(zone==='belly'?1.1:1))));
      // درع البوت (مستوى البوت، البوتات مش بتلبس عتاد حقيقي)
      try{if(CB&&CB.botArmor){const ar=CB.botArmor(b,zone);if(ar&&ar.red)_dm*=(1-ar.red)}}catch(e){}
      // ٧٦٠: راس من غير خوذة = موت فوري لأي بندقية
      try{if(CB&&CB.headLethal&&CB.headLethal(b,zone))_dm=Math.max(_dm,b.hp+1)}catch(e){}
      _dm=Math.max(1,Math.round(_dm));
      // ٧٦٠ (علي ٤:٣٣): مفيش صديق بيضرب صديق — صفر ضرر، وآخر خطوة بعد كل الحساب
      // (كان Math.max(1,...) بيرجّع ١ ضرر على الزميل لو حطيناها قبله)
      try{const BM=get('bots');if(BM&&BM.sameTeam&&BM.sameTeam({team:0},b))_dm=0}catch(e){}
      b.hp-=_dm;
      b._dmg=(b._dmg||0)+_dm;   // إجمالي ضرر اللاعب على البوت ده — بيتسجّل في modes وقت القتل
      sfx.hit(head);try{af.hit()}catch(e){};
      try{emit(EV.HIT,{target:'bot'+bots.indexOf(b),damage:_dm,by:'player',head:head,zone:zone,point:h.point.clone()})}catch(e){}
      // ٥٧/٥٨: رد الفعل + علامة الإصابة + رقم الضرر
      try{if(CB&&CB.hitMarker)CB.hitMarker(b.hp<=0,_dm,h.point)}catch(e){}
      try{if(CB&&CB.flinch)CB.flinch(b,v)}catch(e){}
      if(b.hp<=0){b.m.visible=false;sfx.kill();toast('إصابة قاتلة');try{pushKill('أنت',b.name||'بوت',head)}catch(e){}
        // القتل لازم يتسجّل في modes وإلا الإحصائيات بتفضل صفر (reportKill مكنش بيتنادى من مكان)
        try{const M=get('modes');if(M&&M.reportKill)M.reportKill('P','bot'+bots.indexOf(b),{damage:Math.round(b._dmg||_dm),head:!!head})}catch(e){}}}
  }
  if(wh&&wh.distance<nearest)sfx.bullet((wh.object.userData&&wh.object.userData.kind)||'concrete');
  // ٤٦/٨٨٦: ارتداد من نمط السلاح (combat.PATTERNS) بدل رقم ثابت — والكاميرا بترجع تدريجيًا في combat.tick
  try{const CB=CBAPI();if(CB&&CB.applyRecoil)CB.applyRecoil(W,P,now);else{P.pitch=Math.min(1.4,P.pitch+(P.ads?.006:.012));P.yaw+=(Math.random()-.5)*.003}}
  catch(e){P.pitch=Math.min(1.4,P.pitch+(P.ads?.006:.012));P.yaw+=(Math.random()-.5)*.003}
  updateHUD();
}

// ---- الشخص الثالث: موديل اللاعب + زر العين ----
let VIEW = 'tps';
try { const v = localStorage.getItem('maydan_view'); if (v === 'fps' || v === 'tps') VIEW = v; } catch (e) {}
window.addEventListener('saqr:view', e => {
  try { const md = e && e.detail && e.detail.mode; if (md === 'fps' || md === 'tps') { VIEW = md; localStorage.setItem('maydan_view', md); } } catch (_) {}
});
const _tpsRay = new THREE.Raycaster();
const _tpsA = new THREE.Vector3(), _tpsB = new THREE.Vector3();
let playerModel = null, playerModelIdx = -1, playerModelTeam = null;
/* لون فريق اللاعب = لون اللوبي (قرار علي ٤:٤٠) — نفس اللي البوتات بتاخده */
function playerTeamHex(){
  try{
    const pick=(modes.teamPick&&modes.teamPick())||'green';
    const hex=parseInt(String((modes.teamColorOf&&modes.teamColorOf(pick))||'#35d05a').replace('#',''),16);
    return isNaN(hex)?null:hex;
  }catch(e){ return null; }
}
function ensurePlayerModel() {
  if (!scene || !chars || !chars.ready || !chars.ready()) return playerModel;
  let idx = 0;
  try { idx = charselect.selectedIndex() | 0; } catch (e) { idx = 0; }
  const teamHex = playerTeamHex();
  if (playerModel && idx === playerModelIdx && teamHex === playerModelTeam) return playerModel;
  try {
    if (playerModel && playerModel.parent) playerModel.parent.remove(playerModel);
    let skin = null;
    try { skin = charselect.selectedSkin ? charselect.selectedSkin() : null; } catch (e) { skin = null; }
    const g = chars.make(idx, { height: 1.75, skin });
    /* شريط الدراع وباتش الكتف بلون فريقي — نفس مسار البوتات (character.setTeam) */
    try { if (g && chars.setTeam && teamHex !== null) chars.setTeam(g, teamHex); } catch (e) {}
    if (g) {
      // تصحيح المقاس: لو الموديل طلع مش ١.٧٥م بالظبط (اختلاف bind pose) نظبطه بالـ bounding box
      try {
        const bb = new THREE.Box3().setFromObject(g);
        const h = bb.max.y - bb.min.y;
        // لو character.js حسب طول الجسم (userData.bodyH) الـbbox بيشمل العتاد (عمامة/شنطة ضهر)
        // فمش بنصحح عليه — وإلا العمامة كانت هتصغّر الجسم كله.
        if (!g.userData.bodyH && h > 0.2 && Math.abs(h - 1.75) > 0.08) g.scale.multiplyScalar(1.75 / h);
        const bb2 = new THREE.Box3().setFromObject(g);
        g.userData.baseY = bb2.min.y; // لو الأرجل مش على 0
      } catch (e) {}
      try { chars.forget(g); } catch (e) {}   // إحنا اللي بنختار الكليب للاعب (وقوف/قرفصاء/تصويب)
      g.position.set(P.x, P.y - 1.7, P.z); scene.add(g); playerModel = g; playerModelIdx = idx; playerModelTeam = teamHex;
    /* ٨ ديسمبر: كان هنا putGunInHand(g) اللي بتحمّل wpn_m416.glb (٢ ميجا/٤٩٬٨٢٨
       تراينجل) عند السبان وبعدها تتبدل بـtevy. بنسجّل الموديل بس، والسلاح
       بيتركّب من W.model في followHeldGuns أول ما يكون فيه سلاح مختار. */
    if (heldModels.indexOf(g) < 0) heldModels.push(g);
    }
  } catch (e) { console.warn('[tps] model', e); }
  return playerModel;
}
try { window.addEventListener('charselect_change', () => { playerModelIdx = -1; ensurePlayerModel(); }); } catch (e) {}

// ---- السلاح في إيد اللاعب في الشخص الثالث ----
// الأوفست بقى بيحط المقبض في راحة الإيد: قبل كده السلاح كان سايب فراغ ٧٥ مم
// جانب إيد مفتوحة. الأرقام دي مقاسة من هندسة السلاح نفسه (نقطة المقبض تحت
// الماسورة عند z=+0.03 في فضاء السلاح) ومن سنتر جوانتي hand_r.
const GUN_TUNE = { s: 1, px: 0.0858, py: 0.0263, pz: 0.0674, rx: -0.30, ry: 2.10, rz: 0.35, lift: 0.12 };
let heldSrc = null, heldLoading = false;
const gunWait = [];
try { const j = localStorage.getItem('maydan_gun_tune2'); if (j) Object.assign(GUN_TUNE, JSON.parse(j)); } catch (e) {}
window.__GUNSET = (o) => { Object.assign(GUN_TUNE, o || {}); try { localStorage.setItem('maydan_gun_tune2', JSON.stringify(GUN_TUNE)); } catch (e) {} playerModelIdx = -1; return GUN_TUNE; };
const heldModels = [];
function putGunInHand(pm) {
  if (!pm) return;
  if (pm.userData.heldGun) return;
  let hand = null;
  pm.traverse(o => { if (!hand && o.isBone && /hand_r|handR|hand_R/i.test(o.name)) hand = o; });
  if (!hand) return;
  const place = (src) => {
    try {
      const g = src.clone(true);
      g.traverse(o => { if (o.isMesh) {
        o.castShadow = true; o.frustumCulled = false;
        const n = (o.material && o.material.name) || '';
        o.material = wpnMat(n);
      } });
      const bb = new THREE.Box3().setFromObject(g);
      const sz = new THREE.Vector3(); bb.getSize(sz);
      const L = Math.max(sz.x, sz.y, sz.z) || 1;
      const ps = new THREE.Vector3(); pm.getWorldScale(ps);
      const pAvg = (Math.abs(ps.x) + Math.abs(ps.y) + Math.abs(ps.z)) / 3 || 1;
      const k = (0.78 / L) * GUN_TUNE.s / pAvg;
      g.scale.setScalar(k);
      const c = new THREE.Vector3(); bb.getCenter(c);
      // الماسورة في الموديل على -Z؛ اللاعب بيبص على +Z بتاع الموديل
      /* الدوران بقى على الـwrap من الكاميرا (aimHeldGun). اللي هنا تصحيح محاور الموديل بس:
       موديلات بعضها ماسورتها على +Z، فبنلفها ١٨٠° من المانيفست (yaw_fix). */
    g.rotation.set(0, (md && +md.yaw_fix) || 0, 0);
      /* الأوفست بيتلف بنفس لفّة الموديل: position = -k * R * center.
         من غير اللف، مع yaw_fix = π الإزاحة على X وZ تطلع بإشارة مقلوبة. */
      g.position.copy(c).multiplyScalar(-k).applyEuler(g.rotation);
      // الجروب بيحمل الأوفست كل فريم، والسنترة بتاعت السلاح جوّه تفضل مكانها
      const wrap = new THREE.Group();
      wrap.add(g); pm.add(wrap);
      pm.userData.heldGun = wrap; pm.userData.heldHand = hand;
      pm.userData.heldOff = new THREE.Vector3(GUN_TUNE.px, GUN_TUNE.py, GUN_TUNE.pz);
      if (heldModels.indexOf(pm) < 0) heldModels.push(pm);
      if (pm === playerModel) {
        window.__GUN = g; window.__GUNHAND = hand;
        window.__GUNINFO = { hand: hand.name, k: +k.toFixed(4), len: +L.toFixed(3), pAvg: +pAvg.toFixed(3), rot: [GUN_TUNE.rx, GUN_TUNE.ry, GUN_TUNE.rz] };
      }
    } catch (e) { console.warn('[gun]', e); }
  };
  if (heldSrc) { place(heldSrc); return; }
  gunWait.push(pm);
  if (heldLoading) return;
  heldLoading = true;
  new GLTFLoader().load('assets/wpn/weapons/wpn_m416.glb', gl => {
    heldSrc = gl.scene; heldLoading = false;
    const q = gunWait.splice(0, gunWait.length);
    for (const m of q) putGunInHandModel(m, heldSrc);
  }, undefined, e => { heldLoading = false; console.warn('[gun] load', e); });
}
function putGunInHandModel(pm, src) {
  // نسخة من place لموديل مستني التحميل: نفس المعادلة بالظبط
  try {
    if (!pm || !pm.userData) return;
    let hand = null;
    pm.traverse(o => { if (!hand && o.isBone && /hand_r|handR|hand_R/i.test(o.name)) hand = o; });
    if (!hand) return;
    const g = src.clone(true);
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
    try { styleGun(g, R); } catch (e) {}   // نفس خامات الموديل (PBR) مش wpnMat المسطّح
    const bb = new THREE.Box3().setFromObject(g);
    const sz = new THREE.Vector3(); bb.getSize(sz);
    const L = Math.max(sz.x, sz.y, sz.z) || 1;
    const ps = new THREE.Vector3(); pm.getWorldScale(ps);
    const pAvg = (Math.abs(ps.x) + Math.abs(ps.y) + Math.abs(ps.z)) / 3 || 1;
    const k = (0.78 / L) * GUN_TUNE.s / pAvg;
    g.scale.setScalar(k);
    const _yaw = (MAN && MAN[W.id] && +MAN[W.id].yaw_fix) || 0;
    g.rotation.set(0, _yaw, 0);
    /* نقطة القبضة كنسبة من طول السلاح (مش رقم ثابت): ٢٧٪ من ناحية الـstock،
       في نص العرض، وتحت المحور شوية. بنزحّها على أصل الإيد. */
    const grip = new THREE.Vector3(
      bb.min.x + sz.x * 0.5,
      bb.min.y + sz.y * 0.55,
      bb.max.z - Math.max(sz.z, 1e-4) * 0.27);   // ٢٧٪ من ناحية الـstock (الـstock عند max.z بعد التقليب)
    /* الأوفست لازم يتلف بنفس لفّة الموديل: position = -k * R * grip.
       قبل كده كان -k*grip من غير لف، فمع yaw_fix = π الإزاحة على X وZ
       كانت بإشارة مقلوبة → السلاح يعوم جنب الإيد مش فيها. */
    g.position.copy(grip).multiplyScalar(-k).applyEuler(g.rotation);
    const wrap = new THREE.Group();
    wrap.add(g); pm.add(wrap);
    pm.userData.heldGun = wrap; pm.userData.heldHand = hand; pm.userData.heldId = W.id;
    /* نقطة الحاضن في فراغ الـwrap — بتتحسب مرة عند التركيب، والمشغّل بيحوّلها
       لفراغ العالم كل فريم عشان IK الدراع الشمال (window.__HG). */
    try {
      const _hgi = handguardPoint(wrap);
      pm.userData.hgNone = !hasHandguard(W.id);
      pm.userData.hgLocal = (_hgi && !pm.userData.hgNone) ? _hgi.point : null;
      pm.userData.hgAxisLocal = (_hgi && !pm.userData.hgNone) ? _hgi.axis : null;
    } catch (e) {}
    pm.userData.heldOff = new THREE.Vector3(GUN_TUNE.px, GUN_TUNE.py, GUN_TUNE.pz);
    if (heldModels.indexOf(pm) < 0) heldModels.push(pm);
    if (pm === playerModel) { window.__GUN = wrap; window.__GUNHAND = hand; window.__GUNINFO2 = { id: W.id, k: +k.toFixed(5), L: +L.toFixed(3) }; }
  } catch (e) {}
}
/* السلاح بياخد اتجاهه من الكاميرا كل فريم، مش من راحة الإيد:
   gunLocalQ = inverse(parentWorldQ) * desiredWorldQ — عشان الماسورة تفضل قدّام
   في أي وضعية إيد (وقوف/جري/تصويب). الـhip: yaw الكاميرا + ميل ٢٢° لتحت. */
const _mq = new THREE.Quaternion(), _cq2 = new THREE.Quaternion(), _dq2 = new THREE.Quaternion();
const _eu2 = new THREE.Euler(0, 0, 0, 'YXZ');
const _DOWN_ADS = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.087, 0, 0));   // ٥°
const _DOWN_HIP = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.45, 0, 0));   // ٢٦° وضع حمل (٩ ديسمبر: كانت ٩° والسلاح كان أفقي تمامًا)
function aimHeldGun(m) {
  const g = m && m.userData && m.userData.heldGun;
  if (!g || !g.parent) return;
  /* تشخيص فقط (__AIMFIX): بيجمّد اتجاه السلاح في مكانه الصح عشان كاميرا تلف
     حواليه لفريم جانبي. مقفول افتراضيًا ومش بيتنادى في اللعب. */
  if (window.__AIMFIX && g.userData._fq) { g.quaternion.copy(g.userData._fq); return; }
  m.updateWorldMatrix(true, false);
  m.getWorldQuaternion(_mq);
  cam.getWorldQuaternion(_cq2);
  if (P.ads) _dq2.copy(_cq2).multiply(_DOWN_ADS);
  else { _eu2.setFromQuaternion(_cq2, 'YXZ'); _eu2.x = 0; _eu2.z = 0; _dq2.setFromEuler(_eu2).multiply(_DOWN_HIP); }
  g.quaternion.copy(_mq.invert().multiply(_dq2));
  if (window.__AIMFIX) g.userData._fq = g.quaternion.clone();
}
// كل موديل شايل سلاح: السلاح يفضل في إيده كل فريم
const _hgA = new THREE.Vector3();
function followHeldGuns() {
  for (let i = 0; i < heldModels.length; i++) {
    const m = heldModels[i];
    if (!m || !m.parent || !m.userData || !m.visible) continue;
    /* موديل اللاعب ممكن يبقى مسجل قبل ما يكون شايل سلاح (مفيش تحميل مسبق) —
       أول ما يبقى فيه سلاح مختار بنركّبه. */
    const _has = !!m.userData.heldGun;
    if (!_has && !(m === playerModel && W.model)) continue;
    /* السلاح في إيد اللاعب لازم يتبع السلاح المختار: قبل كده كان بيتبني مرة واحدة
       أول ما الموديل يتعمل، فلو غيّر سلاحه كان بيفضل شايل الأول. */
    if (m === playerModel && W.model && (!_has || (m.userData.heldId && m.userData.heldId !== W.id))) {
      /* التبديل: بنعيد التركيب بموديل السلاح الجديد، وبعد ما ينجح بنشيل القديم.
         قبل كده كان النداء لدالة مش موجودة (holdGun) والاستثناء بيتبلع في صمت،
         فالسلاح فضل موديل m416 الافتراضي مهما غيّرنا. */
      const _old = m.userData.heldGun;
      try { putGunInHandModel(m, W.model); }
      catch (e) { console.warn('[gun] remount', (e && e.stack) || e); }
      if (m.userData.heldGun && m.userData.heldGun !== _old && _old && _old.parent) _old.parent.remove(_old);
      if (m.userData.heldId !== W.id) console.warn('[gun] remount failed', m.userData.heldId, W.id);
      continue;
    }
    if (!m.userData.heldGun) continue;         // التركيب فشل — منكملش من غيره
    try {
      m.updateMatrixWorld(true);
      m.userData.heldHand.getWorldPosition(_hgA);
      _hgA.y += (+GUN_TUNE.lift || 0);          // رفع السلاح لمستوى الصدر (متر في فراغ العالم)
      m.worldToLocal(_hgA);
      m.userData.heldGun.position.copy(_hgA).add(m.userData.heldOff);
      aimHeldGun(m);
    } catch (e) {}
  }
}

window.__VIEW = { get: () => VIEW, set: m => { VIEW = m; try { localStorage.setItem('maydan_view', m); } catch (e) {} } };
window.__POSE_RESET = () => { try { window.__POSE = null; window.__POSE_FREEZE = false; } catch (e) {} return {pose:null, freeze:false}; };
window.__PMODEL = () => playerModel;
/* ---- نقطة الحاضن (handguard) للدراع الشمال — لايف كل فريم ----
   السلاح في الشخص الثالث لفّته بتتبع الكاميرا، فأوفست ثابت في فراغ hand_r بيغلط
   أول ما الكاميرا تتحرك. الحساب هنا بعد الرندر: لفّة السلاح ومصفوفاته بتبقى مثبتة. */
const NO_HANDGUARD = { knife: 1, grenade: 1, deagle: 1, p92: 1, p1911: 1, p18c: 1, skorpion: 1, r45: 1, r1895: 1, pistol: 1 };
function hasHandguard(id) {
  try { const md = MAN && MAN[id]; if (md && (md.kind === 'melee' || md.kind === 'throwable')) return false; } catch (e) {}
  return !NO_HANDGUARD[String(id)];
}
function hasGrip(id) {   /* المقبض: أي سلاح غير السكينة والقنبلة (المسدسات ليها مقبض) */
  try { const md = MAN && MAN[id]; if (md && (md.kind === 'melee' || md.kind === 'throwable')) return false; } catch (e) {}
  return true;
}
function updateHandguardPoint() {
  try {
    const pm = playerModel;
    if (!pm || !pm.userData) return;
    const w = pm.userData.heldGun;
    if (!w) return;
    /* نقطة القبض (grip) — نفس توقيت الحاضن بالظبط. أصل الـwrap هو نقطة القبضة بالبناء:
       putGunInHandModel بيحط position = -k*R*grip، فالمقبض بيقع على (0,0,0) في فراغ الـwrap. */
    if (hasGrip(pm.userData.heldId)) {
      if (!pm.userData.gripW) pm.userData.gripW = new THREE.Vector3();
      w.getWorldPosition(pm.userData.gripW);
      w.userData.gripWorld = pm.userData.gripW;
    } else { w.userData.gripWorld = null; pm.userData.gripW = null; }
    if (!pm.userData.hgLocal || pm.userData.hgNone) {
      /* سلاح ملهوش حاضن (سكينة/قنبلة/مسدس): لازم نمسح القيمة القديمة، وإلا هتفضل
         نقطة السلاح اللي قبله معلّقة — ده كان بيخلي المسدس يورّي نقطة AKM. */
      w.userData.hgWorld = null; w.userData.hgAxis = null;
      pm.userData.hgWorld = null; pm.userData.hgAxisW = null;
      if (window.__HGMARK_MESH) window.__HGMARK_MESH.visible = false;
      return;
    }
    if (!pm.userData.hgWorld) pm.userData.hgWorld = new THREE.Vector3();
    if (!pm.userData.hgAxisW) pm.userData.hgAxisW = new THREE.Vector3();
    pm.userData.hgWorld.copy(pm.userData.hgLocal).applyMatrix4(w.matrixWorld);
    if (pm.userData.hgAxisLocal) pm.userData.hgAxisW.copy(pm.userData.hgAxisLocal).transformDirection(w.matrixWorld).normalize();
    w.userData.hgWorld = pm.userData.hgWorld;
    w.userData.hgAxis = pm.userData.hgAxisW;
    /* علامة تشخيص على النقطة (مقفولة افتراضيًا) */
    if (window.__HGMARK) {
      let mk = window.__HGMARK_MESH;
      if (!mk) {
        mk = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 12), new THREE.MeshBasicMaterial({ color: 0xff00ff, depthTest: false, transparent: true, opacity: 0.95 }));
        mk.frustumCulled = false; mk.renderOrder = 999; scene.add(mk); window.__HGMARK_MESH = mk;
      }
      mk.position.copy(w.userData.hgWorld); mk.visible = true;
    } else if (window.__HGMARK_MESH) window.__HGMARK_MESH.visible = false;
  } catch (e) {}
}
window.__saqrHG = () => {
  /* ٩ ديسمبر: بقى بيرجّع كمان نقطة القبض (grip) للـIK بتاع الدراع اليمين.
     وبيترجع object طول ما فيه سلاح في الإيد — point/axis بتبقى null لو السلاح ملوش حاضن
     (سكينة/قنبلة/مسدس)، و grip بتبقى null لو ملوش مقبض (سكينة/قنبلة). */
  try {
    const pm = playerModel;
    if (!pm || !pm.userData) return null;
    const w = pm.userData.heldGun;
    if (!w) return null;
    const hp = pm.userData.hgWorld ? pm.userData.hgWorld.clone() : null;
    const ha = (hp && pm.userData.hgAxisW) ? pm.userData.hgAxisW.clone() : null;
    const gw = (w.userData && w.userData.gripWorld) ? w.userData.gripWorld.clone() : null;
    return { point: hp, axis: ha, right: new THREE.Vector3(1, 0, 0).transformDirection(w.matrixWorld).normalize(), id: pm.userData.heldId || null, grip: gw };
  } catch (e) { return null; }
};
window.__HG = () => { try { const pm = playerModel; const h = pm && pm.userData && pm.userData.hgWorld; if (!h) return null; const l = pm.userData.hgLocal; return { id: pm.userData.heldId || null, world: [+h.x.toFixed(4), +h.y.toFixed(4), +h.z.toFixed(4)], local: l ? [+l.x.toFixed(4), +l.y.toFixed(4), +l.z.toFixed(4)] : null }; } catch (e) { return null; } };   // 414: موديل اللاعب عشان العتاد يبان عليه
window.__PM = () => ({ h: (function(){try{const b=new THREE.Box3().setFromObject(playerModel);return +(b.max.y-b.min.y).toFixed(2)}catch(e){return null}})(), faceDot: (function(){try{const v=new THREE.Vector3(0,0,1).applyQuaternion(playerModel.quaternion);const t=new THREE.Vector3(cam.position.x-playerModel.position.x,0,cam.position.z-playerModel.position.z).normalize();return +v.dot(t).toFixed(2)}catch(e){return null}})(), idx: playerModelIdx, cur: playerModel && playerModel.userData && playerModel.userData.rig ? playerModel.userData.rig.cur : null, vis: playerModel ? playerModel.visible : null, rot: playerModel ? +playerModel.rotation.y.toFixed(2) : null, yaw: +P.yaw.toFixed(2), clips: (chars.clipNames ? chars.clipNames().length : -1) });
function surfaceAt(x,z){return worldSurfaceAt(boxes,GROUND_MAT,x,z)}
let prevAds=0;

// ---------------- movement ----------------
// ---------------- حجب كاميرا الشخص الثالث -------------
// الشعاع هنا كان بيمشي على كل مثلثات الماب كل فريم (intersectObjects على worldMeshes):
// 0.01ms على classic_falcon لكن 6.6ms على خريطة 1260م — التكلفة بتكبر مع حجم الماب.
// بقى شعاع تحليلي على صناديق التصادم عن طريق الـspatial hash (segmentBoxes بيرجّع مرشحين
// زيادة بس، فمستحيل يفوت حاجز). التكلفة بقت بعدد الخلايا اللي الشعاع بيعديها، مش بعدد المثلثات.
// بيرجّع مسافة أول حاجز على الشعاع، أو -1 لو مفيش.
/* ---- نقاط صلبة: هل النقطة جوّه صندوق؟ ---- */
function solidAt(x,y,z,pad){
  pad=pad||0;
  for(let i=0;i<boxes.length;i++){const b=boxes[i]; if(!b) continue;
    const hh=(b.h||3)+pad; if(y<-0.2 || y>hh) continue;
    const c=Math.cos(b.r||0), s=Math.sin(b.r||0);
    const dx=x-b.x, dz=z-b.z;
    const lx=dx*c-dz*s, lz=dx*s+dz*c;
    if(Math.abs(lx)<=(b.w||1)*.5+pad && Math.abs(lz)<=(b.d||1)*.5+pad) return b;
  }
  return null;
}
/* نقطة سبون مضمونة بره أي صندوق صلب. كان سبون ساحة صقر جوّه صخرة ٢٤م
   ⇒ اللاعب والكاميرا يبدأوا جوّه الحجر والشاشة كلها سطح بيج. */
function clearSpawn(x,z){
  for(let it=0; it<24; it++){
    const b=solidAt(x,0.9,z,0.45);
    if(!b) return [x,z];
    const c=Math.cos(b.r||0), s=Math.sin(b.r||0);
    const dx=x-b.x, dz=z-b.z;
    const lx=dx*c-dz*s, lz=dx*s+dz*c;
    const hw=(b.w||1)*.5+0.65, hd=(b.d||1)*.5+0.65;
    let nlx=lx, nlz=lz;
    if(Math.abs(lx)-hw >= Math.abs(lz)-hd) nlx=(lx<0?-hw:hw); else nlz=(lz<0?-hd:hd);
    x=b.x + nlx*c + nlz*s;
    z=b.z - nlx*s + nlz*c;
  }
  return [x,z];
}
/* أحسن نقطة من قايمة سبونات الخريطة: أول واحدة مش جوّه صندوق، وإلا نزيح الأولى */
function pickSpawn(list){
  if(list && list.length){
    for(const sp of list){ const p=sp&&sp.position; if(!p) continue;
      if(!solidAt(p[0],0.9,p[2],0.45)) return [p[0],p[2]];
    }
    const p=list[0].position; return clearSpawn(p[0],p[2]);
  }
  return null;
}

function camOccRay(x0,y0,z0, x1,y1,z1){
  const dx=x1-x0, dy=y1-y0, dz=z1-z0;
  const L=Math.hypot(dx,dy,dz);
  if(!(L>1e-4)) return -1;
  const cand=segmentBoxes(boxes, x0,z0, x1,z1);
  if(!cand.length) return -1;
  const nx=dx/L, ny=dy/L, nz=dz/L;
  let best=-1;
  for(let i=0;i<cand.length;i++){
    const b=cand[i]; if(!b) continue;
    const c=Math.cos(b.r||0), s=Math.sin(b.r||0);
    const px=x0-b.x, pz=z0-b.z;
    const ox=px*c-pz*s, oz=px*s+pz*c;      // الشعاع في محاور الصندوق
    const vx=nx*c-nz*s, vz=nx*s+nz*c;
    const hw=(b.w||1)*.5+0.04, hd=(b.d||1)*.5+0.04, hh=(b.h||3);
    let t0=0, t1=L;
    if(Math.abs(vx)<1e-6){ if(ox<-hw||ox>hw) continue; }
    else { let a=(-hw-ox)/vx, q=(hw-ox)/vx; if(a>q){const w=a;a=q;q=w;} if(a>t0)t0=a; if(q<t1)t1=q; if(t0>t1) continue; }
    if(Math.abs(vz)<1e-6){ if(oz<-hd||oz>hd) continue; }
    else { let a=(-hd-oz)/vz, q=(hd-oz)/vz; if(a>q){const w=a;a=q;q=w;} if(a>t0)t0=a; if(q<t1)t1=q; if(t0>t1) continue; }
    if(Math.abs(ny)<1e-6){ if(y0<0||y0>hh) continue; }
    else { let a=(0-y0)/ny, q=(hh-y0)/ny; if(a>q){const w=a;a=q;q=w;} if(a>t0)t0=a; if(q<t1)t1=q; if(t0>t1) continue; }
    if(t0>=0 && t0<L && (best<0||t0<best)) best=t0;
  }
  return best;
}
window.__CAMOCC=(a,b,c,d,e,f)=>camOccRay(a,b,c,d,e,f);
window.__CAM=()=>({x:+cam.position.x.toFixed(2),y:+cam.position.y.toFixed(2),z:+cam.position.z.toFixed(2),d:+Math.hypot(cam.position.x-P.x,cam.position.z-P.z).toFixed(2)});
// للتشخيص: نفس الشعاع بس على الميشات — للمقارنة والتحقق من إن التحليلي مش بيفوّت حاجز
const _mray=new THREE.Raycaster();
window.__MESHRAY=(x0,y0,z0,x1,y1,z1)=>{
  const d=new THREE.Vector3(x1-x0,y1-y0,z1-z0), L=d.length(); if(!(L>1e-4)) return {d:-1,i:-1,k:''};
  _mray.set(new THREE.Vector3(x0,y0,z0), d.normalize()); _mray.far=L;
  const h=_mray.intersectObjects(worldMeshes,false)[0];
  if(!h) return {d:-1,i:-1,k:''};
  const i=worldMeshes.indexOf(h.object), m=h.object;
  return {d:+h.distance.toFixed(3),i,k:(m&&m.userData&&m.userData.kind)||(m&&m.type)||''};
};

function step(dt){
  const now=performance.now();
  const _ox=P.x,_oz=P.z;
  /* __POSE_FREEZE: بيوقف حركة اللاعب بس (الميكسر والكاميرا شغالين) عشان الفريم يبقى ثابت */
  if (!(typeof window!=='undefined' && window.__POSE_FREEZE)) playerMove(dt,{keys,boxes,BND});
  const _md=(()=>{try{return modes.state()||{}}catch(e){return {}}})();
  // الكلاسيك كان بيوقف الريسبون: اللاعب يموت مرة ويقعد ميت للأبد — الحركة ميتة والنار شغالة (زر النار بينادي shoot مباشرة).
  // القرار: كل الأوضاع فيها ريسبون، والكلاسيك بتتحسم بالدايرة والنقاط.
  {if(tickRespawn(now,SPAWN))graceUntil=now+3000}
  if(!P.dead){if(P.firing)shoot();updateLootPanel()}
  if(botApi){ try{ botApi.update(dt,{x:P.x,z:P.z,y:P.y,hp:P.hp,dead:!!P.dead,team:0,isPlayer:true}); }catch(e){}
    syncBots(); dressBots(); }
  /* combat.tick كان ميت: محدش بيناديه، فالارتداد ماكانش بيرجع والزون ماكانش بيتحرك
     (كان بيرجع true/false عشوائي حسب أول نداء). النداء هنا كل فريم. */
  try{const _cb=get('combat');if(_cb&&_cb.tick)_cb.tick(dt,{scene,P,entities:()=>entities?entities():[]},now)}catch(e){}
  try{modes.update(dt,now)}catch(e){}
  try{updateTraining(now)}catch(e){}
  try{chars.update(dt)}catch(e){}
  const _ph=modePhase();
  if(_ph!==lastPhase){
    // المنيو لازم يقفل أول ما الماتش يبدأ (كان بيفضل فوق المشهد لما البداية تيجي من غير المنيو)
    if(_ph==='live'||_ph==='countdown'){ try{menu.close()}catch(e){} }
    if(_ph==='live'){graceUntil=now+3000; try{af.roundStart()}catch(e){}}
    if(_ph==='over'){try{showResultScreen()}catch(e){console.warn('[results]',e)}}
    lastPhase=_ph; }
  modes.setEntities([{id:'player',team:0,x:P.x,z:P.z,alive:!P.dead}].concat(
    bots.map((b,i)=>({id:'bot'+i,team:b.team,x:b.m.position.x,z:b.m.position.z,alive:!!b.m.visible}))));
  for(const it of loot){it.spin+=dt*1.6;it.m.rotation.y=it.spin;it.m.position.y=.34+Math.sin(it.spin)*.06}
  mix+=((P.ads?1:0)-mix)*Math.min(1,dt*11);
  const t=mix;
  // ٩٠٤: الـviewmodel بيتظبط على نسبة الشاشة — البورتريه (٠.٤٥) الـFOV الأفقي فيه ضيق
  // جدًا فالسلاح كان بياخد نص الشاشة. k بيصغّر السكيل والانزياح مع العرض.
  const _asp=cam.aspect||1.78;
  const kA=0.40;   // قياس: fracH بيتناسب مع السكيل ومستقل عن الـaspect — 0.56 = ~26% ارتفاع
  /* ٢٣:٠٥: انزياح الأفقي بيتناسب مع النسبة — نفس الموضع على الشاشة في البورتريه (٠٫٤٥)
     وفي ١٦:٩ (١٫٧٨) و٢٫٢٢. من غير كده السلاح بيقرب من النص في الكادر العريض. */
  const kAx=Math.min(3.0,Math.max(1,_asp/0.45));
  gun.position.lerpVectors(pH,pA,t);
  gun.position.x*=kA*(1+(kAx-1)*(1-t)); gun.position.y*=kA;
  gun.rotation.set(eH.x+(eA.x-eH.x)*t,eH.y+(eA.y-eH.y)*t,eH.z+(eA.z-eH.z)*t);
  /* تشخيص: بروفايل من الجنب — لف مجموعة السلاح حول نفسها بعد ما اللعبة تظبط زاويتها */
  if(typeof window!=='undefined'&&window.__GUNROT){const GR=window.__GUNROT;gun.rotation.set(+GR[0]||0,+GR[1]||0,+GR[2]||0);}
  if(typeof window!=='undefined'&&window.__HIDEGUN&&W.model)W.model.visible=false;   // تشخيص: جسم السلاح بس مخفي (الأذرع child للـgun فمينفعش نخفي الـgun كله)
  if(typeof window!=='undefined'&&!window.__ARMSTEST_NOW)window.__ARMSTEST_NOW=()=>{window.__ARMSTEST_MODE=true;try{return fpArmsTest(cam);}catch(e){return 'err '+((e&&e.message)||e);}};
  if(typeof window!=='undefined'&&window.__ARMSTEST_MODE){try{fpArmsTest(cam);}catch(e){}}   // تشخيص: كل فريم، عشان أي إعادة تركيب متلغي الاختبار
  gun.scale.setScalar((sH+(sA-sH)*t)*kA);
  /* ٩ ديسمبر: السلاح في الـADS كان على ٦ سم من الكاميرا فبياخد تلت الشاشة.
     التصغير حوالين الشعيرة مش بينفع (الشعيرة قريبة جدًا من الكاميرا فالأجزاء
     القريبة مش بتصغر). الحل الصح: بعّد السلاح على محور النظر نفسه — الشعيرة
     بتبقى على نفس المحور فتفضل في نص الشاشة، والسلاح بيصغر بمسافة أكبر. */
  try {
    if (t > 0.001) gun.position.z -= 0.055 * t;
  } catch (e) {}
  try{
    const bb=gun.userData&&gun.userData.bbLocal;
    if(bb){
      gun.updateMatrixWorld(true); cam.updateMatrixWorld(true);
      const V=cam.matrixWorldInverse.elements, Pm=cam.projectionMatrix.elements;
      const hw=cv.width||1, hh=cv.height||1;
      let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,behind=0;
      for(const cx of [bb.min.x,bb.max.x]) for(const cy of [bb.min.y,bb.max.y]) for(const cz of [bb.min.z,bb.max.z]){
        const e=gun.matrixWorld.elements;
        const wx=e[0]*cx+e[4]*cy+e[8]*cz+e[12], wy=e[1]*cx+e[5]*cy+e[9]*cz+e[13], wz=e[2]*cx+e[6]*cy+e[10]*cz+e[14];
        const vx=V[0]*wx+V[4]*wy+V[8]*wz+V[12], vy=V[1]*wx+V[5]*wy+V[9]*wz+V[13], vz=V[2]*wx+V[6]*wy+V[10]*wz+V[14];
        if(vz>=-cam.near){ behind++; continue; }
        const px=(Pm[0]*vx+Pm[8]*vz+Pm[12])/(-vz), py=(Pm[5]*vy+Pm[9]*vz+Pm[13])/(-vz);
        const sx=(px*0.5+0.5)*hw, sy=(1-(py*0.5+0.5))*hh;
        x0=Math.min(x0,sx); x1=Math.max(x1,sx); y0=Math.min(y0,sy); y1=Math.max(y1,sy);
      }
      window.__GUNINFO={id:W.id, scale:+gun.scale.x.toFixed(3),
        pos:[+gun.position.x.toFixed(3),+gun.position.y.toFixed(3),+gun.position.z.toFixed(3)],
        dist:+(-gun.position.z).toFixed(3), fov:+cam.fov.toFixed(1), aspect:+cam.aspect.toFixed(2),
        rot:[+gun.rotation.x.toFixed(3),+gun.rotation.y.toFixed(3),+gun.rotation.z.toFixed(3)],
        px:[Math.round(x1-x0),Math.round(y1-y0)],
        fracH:+((y1-y0)/hh).toFixed(3), fracW:+((x1-x0)/hw).toFixed(3), behind};
    }
  }catch(e){}
  if(W.reloading){const k=1-Math.max(0,(W.reloadEnd-now)/(W.reloadDur*1000||1));
    gun.position.y-=.09*Math.sin(k*Math.PI);gun.rotation.z+=.35*Math.sin(k*Math.PI)}
  const _opt=fittedOptic(W.id), _mag=opticMagnified(_opt);
  const _sc=scopes.isOpen();
  if(_sc&&!_mag)scopes.close();              // مفيش عدسة مكبّرة ⇒ مفيش سكوب، مهما اللي فتحه
  if(gun)gun.visible=!(_sc&&_mag) && !(VIEW==='tps' && !P.ads && !P.dead);
  if(!_sc){let _fv=FOVBASE-t*10;try{const CB=CBAPI();if(CB&&CB.adsFov)_fv=CB.adsFov(FOVBASE,t)}catch(e){}cam.fov=_fv;cam.updateProjectionMatrix();}
  // ---- كاميرا الشخص الثالث (زي ببجي): الكاميرا ورا اللاعب، والتصويب بيرجّعها أول شخص ----
  const tpsOn = VIEW === 'tps' && !P.ads && !(function(){try{return scopes.isOpen()}catch(e){return false}})() && !P.dead;
  const pm = tpsOn ? ensurePlayerModel() : playerModel;
  if (pm) {
    pm.visible = !!tpsOn;
    if (tpsOn) {
      /* ارتفاع العين: الانبطاح بس كان غلط — P.y = الأرض+0.55 فالجذر كان بينزل عند
         الأرض−1.15 والجسم مدفون. القعود مش بنلمسه: كليب القعود متصمّم على جذر −0.41
         (poses.js)، فنفس 1.7 بتاع الوقوف بيدي القعود الجذر الصح. والانبطاح بيترفع تحت. */
      const _rigP = pm.userData && pm.userData.rig;
      /* ٨ ديسمبر: خلوص الأرض في الانبطاح +٠٫٣٠ م — مقيس بالفريم من وكيل الشخصيات
         (hips −0.13 → +0.17، foot −0.22 → +0.08). لو character.js حط رقمه في
         rig.root.userData.baseY بنستخدمه، و__PRONE_LIFT بيغيّره من الكونسول للمقارنة. */
      const PRONE_LIFT = 0.30;
      const _rby = _rigP && _rigP.root && _rigP.root.userData ? _rigP.root.userData.baseY : undefined;
      const _lift = (typeof window !== 'undefined' && typeof window.__PRONE_LIFT === 'number') ? window.__PRONE_LIFT
                 : (typeof _rby === 'number' ? _rby : PRONE_LIFT);
      const _byProne = P.prone ? _lift : 0;
      const _eyeH = P.prone ? eyeHeight() : 1.7;   // القعود: الكليب متصمّم على جذر −0.41 (poses.js)
      pm.position.set(P.x, P.y - _eyeH + _byProne - (pm.userData.baseY || 0), P.z);
      pm.rotation.y = P.yaw + Math.PI;
      // الميل: الجسم بيلف حول رجليه (roll) فالصدر والراس يطلعوا من الغطا من غير ما القدمين تتزحلق
      pm.rotation.z = -(P.peekK || 0) * PEEK.roll;
      // الكليب حسب الحالة: قرفصاء / تصويب / جري / مشي / وقوف
      const rig = pm.userData && pm.userData.rig;
      if (rig && rig.mixer) {
        const spd = (pm.userData.spd = Math.hypot(P.x - _ox, P.z - _oz) / Math.max(dt, 1e-3));
        let want = 'idle';
        if (P.dead) want = 'death';
        else if (P.prone) want = 'prone_idle';
        else if ((P.slideT || 0) > 0 && rig.actions.slide_idle) want = 'slide_idle';
        else if (P.crouch) want = spd > 0.5 ? 'crouch_walk' : 'crouch_idle';
        else if (P.ads) want = 'aim';
        else if (spd > 3.2) want = 'run';
        else if (spd > 0.4) want = 'walk';
        // وقوف ثابت = كليب idle (وقفة حمل السلاح الحقيقية). قبل كده كان بيتبدّل
        // بكليب aim، وكليب aim مرسوم بذراع مفرودة على الجنب فالشخصية كانت بتبان
        // واقفة T-Pose وهي ثابتة — وده أول حاجة بتتشاف في اللعبة.
        if (want === 'idle' && rig.actions.aim && !P.dead && P.ads) want = 'aim';
        if (rig.actions[want] && rig.cur !== want) { try { pm.userData.play(want, 0.15); } catch (e) {} }
        // الميكسر بيتحدّث في chars.update بس — التحديث التاني هنا كان بيخلي كل
        // أنيميشن في المنظور التالت يمشي بضعف السرعة.
      }
    }
    // البوتات: وقفة حمل السلاح لما يقفوا، ومشي/جري عادي لما يتحركوا
    // (البوتات بتفضل على idle وهي واقفة — نفس سبب اللاعب فوق)
    followHeldGuns();
    /* شخصيات: ميكسر اللاعب مش بيتقدّم من chars.update (main.js شال ريج اللاعب منها
       بـforget عشان هو اللي بيختار الكليب)، فبيتقدّم هنا مرة واحدة في الفريم. */
    try { chars.tpsStep(pm, dt); } catch (e) {}
  }
  if (tpsOn) {
    const feet = P.y - (P.prone ? eyeHeight() : 1.7);
    const _cd = (window.__CAMDBG || {}), _yo = _cd.yaw || 0;
    /* كاميرا كتف (أرقام مقيسة من فريمات ببجي، طلب علي):
       - مسافة ٢٫٦م بدل ٣٫٤م → الشخصية ٤٢–٤٩٪ من ارتفاع الشاشة.
       - ارتفاع الكاميرا feet+1.95 (مقيس): عند 1.45 الراس بتطلع ٤٣٫٩٪ من فوق — أعلى من
         الهدف ٥١–٥٨٪؛ عند 1.95 الراس بتقع ~٥٤٪ والرجلين تخرج من الكادر (زي ببجي).
       - إزاحة ٠٫٤٥م يمين الكاميرا → اللاعب على ٤٢–٤٤٪ من العرض ونص الشاشة يفضل فاضي.
       - التصويب على نقطة بعيدة ٢٠م على محور اللاعب → اتجاه الكاميرا موازي لاتجاه التصويب
         (مش نقطة قريبة مزحزحة كانت بتلف الكاميرا ~١٠°). */
    const dist = 2.6 + (_cd.dist || 0), headY = feet + 1.55;
    // وقت الـADS/السكوب اللاعب يرجع للنص (شرط علي): الإزاحة بتتلاشى بـlerp مع نفس
    // معامل mix بتاع الـADS (مش قفزة) — في الـADS الكاميرا أول شخص أصلاً (tpsOn بيقفل)،
    // فالـlerp ده بيمسك لحظة الخروج من التصويب والرجوع للكاميرا الخلفية.
    const SIDE = 0.45 * (1 - Math.max(0, Math.min(1, mix || 0))) + (_cd.side || 0);
    const _sy = Math.sin(P.yaw + _yo), _cw = Math.cos(P.yaw + _yo);
    /* الميل: الكاميرا تتحرك مع الجسم يمين/شمال (نفس متجه يمين الكاميرا (_cw,-_sy))
       وهدف النظر بيتزح معاها بنفس المقدار ⇒ اتجاه التصويب يفضل موازي والطلقة تطلع
       من مكان الميل (shoot() بياخد الأصل والاتجاه من الكاميرا). */
    const _pk = P.peekK || 0, _pkOff = _pk * PEEK.off;
    let cx = P.x + _sy * dist * Math.cos(P.pitch) + _cw * (SIDE + _pkOff);
    let cz = P.z + _cw * dist * Math.cos(P.pitch) - _sy * (SIDE + _pkOff);
    let cy = feet + 1.95 + (_cd.up || 0) - Math.sin(P.pitch) * dist;
    if ((P.slideT || 0) > 0) cy -= 0.18;   // الكاميرا تنزل مع الزحلقة
    try {
      const hitD = camOccRay(P.x, headY, P.z, cx, cy, cz);
      if (hitD >= 0 && hitD < dist) {
        const k = Math.max(0.22, (hitD - 0.3) / dist);
        cx = P.x + (cx - P.x) * k; cy = headY + (cy - headY) * k; cz = P.z + (cz - P.z) * k;
      }
      // الكاميرا مش بتنزل تحت رجلين اللاعب (كانت الأرض بتحجبها في الشعاع القديم)
      if (cy < feet + 0.25) cy = feet + 0.25;
    } catch (e) {}
    /* الكاميرا لو وقعت جوّه صندوق (الشعاع بدأ جوّه الحجر) بنسحبها ناحية الراس */
    for (let _i = 0; _i < 6 && solidAt(cx, cy, cz, 0.12); _i++) {
      cx = P.x + (cx - P.x) * 0.6; cz = P.z + (cz - P.z) * 0.6; cy = headY + (cy - headY) * 0.6;
    }
    cam.position.set(cx, cy, cz);
    cam.lookAt(P.x - _sy * Math.cos(P.pitch) * 20 + _cw * _pkOff,
                feet + 1.90 + Math.sin(P.pitch) * 20,
                P.z - _cw * Math.cos(P.pitch) * 20 - _sy * _pkOff);
    // لف خفيف للكاميرا مع الميل (ببجي بتميل الشاشة شوية) — بعد lookAt عشان ميتلغي
    if (_pk) cam.rotateZ(-_pk * PEEK.camRoll);
    /* لزقت في اللاعب (حيطة وراه) ⇒ نخفي الموديل ونرجّع السلاح بدل ما الراس تغطي الشاشة */
    const _camD = Math.hypot(cx - P.x, cz - P.z);
    if (pm && _camD < 1.15) { pm.visible = false; if (gun && !_sc) gun.visible = true; }
  } else {
    cam.position.set(P.x,P.y,P.z);cam.rotation.set(P.pitch,P.yaw,0,'YXZ');
  }
  /* hook الكاميرا للتحقق البصري: __POSE.pos/__POSE.look بيحطوا الكاميرا ونقطة النظر
     كل فريم قبل الرندر (فبيغلب كاميرا اللاعب)، __POSE_FREEZE بيوقف حركة اللاعب،
     __POSE_RESET بيرجّع التحكم الطبيعي. إحداثيات عالمية. */
  try {
    const PS = (typeof window !== 'undefined') ? window.__POSE : null;
    if (PS && PS.pos && PS.pos.length === 3) {
      cam.position.set(+PS.pos[0], +PS.pos[1], +PS.pos[2]);
      if (PS.look && PS.look.length === 3) cam.lookAt(+PS.look[0], +PS.look[1], +PS.look[2]);
      cam.updateMatrixWorld(true);
    }
  } catch (e) {}
  sky.position.set(P.x,0,P.z);sun.target.position.set(P.x,0,P.z);
  const _mv=Math.hypot(P.x-_ox,P.z-_oz);
  /* ٩٦٢ (باج مسموع من وكيل الأوضاع): العدّاد المكرر اتشال من هنا.
     surfacesfx.update هي اللي بتعدّ المسافة وتنادي step(surface, running, 1, floor) — وmain.js
     كانت بتعدّ تاني بنفس الأرقام (1.7/2.1) وتنادي دالة surfacesfx.step من غير أي باراميتر، فكل خطوة كانت
     بتطلع مرتين ونصها صوت مشي وإنت بتجري. المسار الواحد بقى في surfacesfx بس.
     وعتبة +P.v>3.4 اللي كانت هنا كانت مساوية لـMOVE.crouch بالظبط (يعني القعود كان بيتحسب جري)،
     فمكانها الصح isRunning() في surfacesfx — الرقم الميت اتشال مش اتنسخ. */
  if((P.ads?1:0)!==prevAds){prevAds=P.ads?1:0;sfx.ads(W.id,!!P.ads);
    /* ٢١:١٠: السكوب يفتح بس لما يكون فيه عدسة مركّبة فعلاً. قبل كده كان بيفتح على طول
       (adsScope بيرجّع أول عدسة بيدعمها السلاح) وده كان بيخفي الموديل حتى من غير عدسة. */
    if(P.ads){const _fit=fittedOptic(W.id);if(_fit&&opticMagnified(_fit))scopes.open(_fit);else scopes.close()}else scopes.close()}
}

// ---------------- input ----------------
/* فتح الصوت: كان {once:true} — محاولة واحدة للأبد. لو أول لمسة حصلت قبل ما الصوت يجهز،
   اللمسة بتضيع والـAudioContext مايتعملش خالص = صمت تام من غير أي خطأ. بقى بيحاول مع كل لمسة
   وكل ١.٥ ثانية لحد ما يشتغل. */
let _audioTries=0, _audioIv=0;
function unlockAudio(){
  _audioTries++;
  try{initAudio();resumeAudio();}catch(e){}
  if(_audioTries===1){ try{preload(WARM)}catch(e){} }
  if(_audioTries>=10 && _audioIv){ try{clearInterval(_audioIv)}catch(e){} _audioIv=0; }
}
addEventListener('pointerdown',unlockAudio,{passive:true});
addEventListener('touchstart',unlockAudio,{passive:true});
addEventListener('keydown',unlockAudio);
addEventListener('click',unlockAudio,{passive:true});
try{ _audioIv=setInterval(unlockAudio,1500); setTimeout(function(){ if(_audioIv){clearInterval(_audioIv);_audioIv=0} },30000); }catch(e){}
addEventListener('touchstart',e=>{if(e.target&&e.target.closest&&e.target.closest('.btn,.row,#gear'))sfx.ui('click')},{capture:true,passive:true});
addEventListener('mousedown',e=>{if(e.target&&e.target.closest&&e.target.closest('.btn,.row,#gear'))sfx.ui('click')},{capture:true});
addEventListener('keydown',e=>{keys[e.code]=1;
  if(e.code==='KeyR')reload();
  if(e.code==='KeyQ'||e.code==='Digit1'||e.code==='Digit2')switchSlot()});
addEventListener('keyup',e=>keys[e.code]=0);
cv.addEventListener('click',()=>cv.requestPointerLock&&cv.requestPointerLock());
addEventListener('mousemove',e=>{if(document.pointerLockElement){
  const k=P.ads?.0016:.0022;
  P.yaw-=e.movementX*k;P.pitch=Math.max(-1.4,Math.min(1.4,P.pitch-e.movementY*k))}});
addEventListener('mousedown',e=>{if(e.button==0)P.firing=1;if(e.button==2)P.ads=1});
addEventListener('mouseup',e=>{if(e.button==0)P.firing=0;if(e.button==2)P.ads=0});
// ضربة بالإيد: combat.melee بياخد ctx الموديول بنفسه (631)
addEventListener('keydown',e=>{if(e.code==='KeyV'){try{get('combat').melee()}catch(_){}}});
addEventListener('contextmenu',e=>e.preventDefault());

let GFX=(()=>{try{return localStorage.getItem('maydan_gfx')||'mid'}catch(e){return 'mid'}})();
const GFXCAP={high:1.5,mid:1,low:.75};
/* تغيير الجودة بيتسجل فورًا وبيتطبق في الماتش الجاي. أي تبديل باسات وسط اللعب
   = قفزة في عدد الباسات = تقطيع. */
let GFX_NEXT=null;
function applyGfx(q){
  GFX=q;try{localStorage.setItem('maydan_gfx',q)}catch(e){}
  R.shadowMap.enabled=(q!=='low');
  sun.castShadow=(q!=='low');
  const sm=q==='high'?2048:1024;
  if(sun.shadow.mapSize.x!==sm){sun.shadow.mapSize.set(sm,sm);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
  /* البوست مابيكلّفش حاجة لو مفيش باس فعّال. لو GTAO والبلوم مقفولين والـSMAA مقفول
     (low) → الرسم المباشر أرخص بـ~٥٢٢ نداء. */
  POST=(q!=='low') && !!( (gtao&&gtao.enabled) || (bloom&&bloom.enabled) || (smaa&&smaa.enabled) );
  /* GTAO مقفول افتراضيًا: ١٥١١ نداء + ١.٥٧ مليون مثلث على المستوى الافتراضي.
     ببجي موبايل مفيهاش GTAO. بيتشغّل يدويًا بـ__VP({gtao:true}) للتشخيص بس. */
  if(gtao)gtao.enabled=false;
  if(bloom)bloom.enabled=false; // البلوم مقفول لحد ما يتحل موضوع شمس الـHDR
  if(smaa)smaa.enabled=(q!=='low');
  for(const m of worldMeshes){m.castShadow=(q!=='low');m.receiveShadow=(q!=='low')}
  R.shadowMap.needsUpdate=true;
  const qs=document.querySelectorAll('#set .q');
  for(const el of qs)el.classList.toggle('on',el.dataset.q===q);
  fit();
}
window.__DBG={scene,boxes,worldMeshes,loot,keys};
window.__BOTS=()=>bots.map(b=>({name:b.name,team:b.team,x:+b.x.toFixed(1),z:+b.z.toFixed(1),yaw:(b.m?+b.m.rotation.y.toFixed(2):0),gun:!!(b._ch&&b._ch.userData&&b._ch.userData.heldGun),vis:!!(b._ch&&b._ch.visible)}));
window.__GUNDIR=(i)=>{
  const b=bots[i|0]; if(!b||!b._ch) return null;
  const g=b._ch.userData&&b._ch.userData.heldGun; if(!g) return null;
  const f=new THREE.Vector3(0,0,1).applyQuaternion(b._ch.getWorldQuaternion(new THREE.Quaternion()));
  const gf=new THREE.Vector3(0,0,1).applyQuaternion(g.getWorldQuaternion(new THREE.Quaternion()));
  const bw=new THREE.Vector3(); b._ch.getWorldPosition(bw);
  const gw=new THREE.Vector3(); g.getWorldPosition(gw);
  return { botF:[+f.x.toFixed(2),+f.z.toFixed(2)], gunF:[+gf.x.toFixed(2),+gf.z.toFixed(2)],
           d:[+(gw.x-bw.x).toFixed(2),+(gw.y-bw.y).toFixed(2),+(gw.z-bw.z).toFixed(2)], cur:b._ch.userData.rig?b._ch.userData.rig.cur:null };
};
/* تشخيص للبوابة: مقاس الخريطة المحمّل فعلاً (سبانات + نص العرض) — قراءة بس */
window.__MAPINFO=()=>{try{const j=MAPJSON;if(!j)return null;return{variant:MAPCTX&&MAPCTX.mapVariant||0,scale:MAPCTX&&MAPCTX.mapScale,spawnsA:(j.spawns&&j.spawns.team_a||[]).length,spawnsB:(j.spawns&&j.spawns.team_b||[]).length,half:j.bounds&&j.bounds.max?+j.bounds.max[0]:null};}catch(e){return null}};
window.__CALLS=()=>({calls:R.info.render.calls,tris:R.info.render.triangles,meshes:scene.children.length,tex:R.info.memory.textures,geo:R.info.memory.geometries});
// ١٠٦٣: تقسيم المشهد ثابت/متحرك — عشان نعرف الـInstancedMesh هيفرق كام
window.__CALLSPLIT=()=>{try{
  const botRoots=new Set(bots.map(b=>b.m));
  const isDyn=o=>{let p=o;while(p){if(botRoots.has(p))return true;p=p.parent;}return false;};
  let stat=0,dyn=0,inst=0,statTris=0;
  scene.traverse(o=>{ if(!o.isMesh||!o.visible) return;
    if(o.isInstancedMesh) inst++;
    else if(isDyn(o)) dyn++;
    else { stat++; const g=o.geometry; if(g&&g.index) statTris+=g.index.count/3; else if(g&&g.attributes&&g.attributes.position) statTris+=g.attributes.position.count/3; }
  });
  return {staticMeshes:stat,dynamicMeshes:dyn,instanced:inst,staticTris:Math.round(statTris),calls:R.info.render.calls,tris:R.info.render.triangles};
}catch(e){return 'E '+e}};
window.__AF=af;
window.__GFX=()=>GFX;window.__GFXSET=(q)=>{applyGfx(q);return GFX};window.__SC=scopes;window.__DMG=damagePlayer;window.__HURT=hurt;window.__PLAYER={P,toggleCrouch,toggleProne,jump};
window.__HURT=(n)=>hurt(n);
window.__KF=(a,b,h)=>pushKill(a,b,h);
// كائنات البوتات الحقيقية (مش نسخ) + ضرر مباشر — الفرق محتاجاها للتحقق الحي
window.__BOTSOBJ=()=>bots;
window.__HURT_BOT=(id,dmg)=>{try{
  let b=null;
  if(typeof id==='number') b=bots[id];
  else if(typeof id==='string'&&id.indexOf('bot')===0) b=bots[parseInt(id.slice(3),10)];
  else b=bots.find(x=>x.name===id||x.id===id);
  if(!b) return null;
  const d=Math.max(0,Number(dmg)||0);
  b.hp-=d; b._dmg=(b._dmg||0)+d;
  if(b.hp<=0&&b.m){b.m.visible=false;try{const M=get('modes');if(M&&M.reportKill)M.reportKill('P','bot'+bots.indexOf(b),{damage:Math.round(b._dmg||d),head:false})}catch(e){}}
  return {name:b.name,hp:b.hp,dead:b.hp<=0};
}catch(e){return String(e)}};
window.__END=()=>{try{emit('end')}catch(e){return String(e)};return 1};
window.__FOV=()=>FOVBASE;
window.__CAMFOV=()=>cam.fov;
window.__VIB=VIB;
(function(){
  const setEl=document.getElementById('set'),btn=document.getElementById('setbtn'),cl=document.getElementById('setclose');
  if(!setEl||!btn)return;
  btn.addEventListener('click',()=>{setEl.style.display='flex';sfx.ui('menu_open')});
  if(cl)cl.addEventListener('click',()=>{setEl.style.display='none';sfx.ui('menu_close')});
  for(const el of setEl.querySelectorAll('.q'))el.addEventListener('click',()=>{
    /* بيتسجل دلوقتي وبيتطبق في الماتش الجاي — التبديل الفوري بيعمل قفزة باسات */
    GFX_NEXT=el.dataset.q; try{localStorage.setItem('maydan_gfx',GFX_NEXT)}catch(e){}
    const qs=document.querySelectorAll('#set .q'); for(const e2 of qs)e2.classList.toggle('on',e2.dataset.q===GFX_NEXT);
    sfx.ui('tab');
  });
})();
function fit(){const cap=GFXCAP[GFX]||1;const d=Math.min(devicePixelRatio||1,cap);R.setPixelRatio(d);
  R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
  try{composer.setPixelRatio(Math.min(devicePixelRatio||1,1));composer.setSize(innerWidth,innerHeight)}catch(e){}}
addEventListener('resize',fit);addEventListener('orientationchange',()=>setTimeout(fit,250));fit();
initTouch(P,keys,shoot,reload,switchSlot);

let last=performance.now();
register('scopes',{init(ctx){scopes.init({camera:ctx.camera,weapon:ctx.W,opticBase:'assets/',
    baseFov:()=>{let f=FOVBASE-10;try{const CB=CBAPI();if(CB&&CB.adsFov)f=CB.adsFov(FOVBASE,1)}catch(e){}return f}})},update(dt){scopes.update(dt)}});
Object.assign(game,{scene,camera:cam,renderer:R,sun,sky,P,W,keys,boxes,worldMeshes,bots,loot,ray,audio:null,strings:null});
/* ٨٨٠: هوكس التحكم للجيتكيبر (__CAMOBJ / __REN / __WS). كانت بتتحدد جوّه lighting.init
   وbuildMap بس، وأي دمج بيشيل السطر ده بيكسر كل تشغيل فريم. بتتحدد هنا من الكائن الحقيقي
   بعد التجميع، فمش معتمدة على ترتيب init ولا على موديول واحد. */
/* ٩١٩: الـcomposer كمان — أي لقطة بره حلقة الرسم كانت بتنادي R.render() فبتتخطى البوست
   (RenderPass/gtao/bloom/smaa/outPass) وبتطلع فريم مش موزون: mean ٥٦.٨ وسما ٢٩ في لقطة السطح.
   الريندر الرسمي هو renderFrame() → composer.render()، فلازم اللقطة تمشي من نفس الباب. */
try { window.__CAMOBJ = cam; window.__REN = R; window.__WS = scene; window.__COMPOSER = composer; } catch (e) {}
/* ctx.grenadeAt للوحدات: no-op لحد ما grenades.js يصدّر throwAt */
try{game.grenadeAt=(x,z,team)=>{const g=get('grenades');return !!(g&&typeof g.throwAt==='function'&&g.throwAt(x,z,team));}}catch(e){}
initAll(game);
modes.init({
  register:(n,m)=>register(n,m), t,
  player:{damage:(n)=>damagePlayer(n)},
  hud:{setTimer:hudSetTimer,setScore:hudSetScore,toast:(m)=>toast(m)},   // ٩٣٨: الوصلة الحقيقية بدل الفاضيين
  entities:()=>[{id:'player',team:0,x:P.x,z:P.z,alive:!P.dead}].concat(
    bots.map((b,i)=>({id:'bot'+i,team:b.team,x:b.m.position.x,z:b.m.position.z,alive:!!b.m.visible}))),
});
try{initPhud({onSlot:(i)=>switchSlot(i), onCrouch:()=>toggleCrouch(), onProne:()=>toggleProne(), onJump:()=>jump(), onUse:()=>pickup(), onThrow:()=>{
  // ٣٦١: «ارمِ» كان فاضي خالص — الزرار مش بيرمي حاجة (مقاس في المتصفح: thrown 0 → 0 بعد الدوس).
  // قاعد ورا ساتر واطي؟ يرمي وهو قاعد. ساتر عالي؟ لازم يقف الأول.
  try{
    const G=window.__GREN;
    if(!G||typeof G.throw!=='function')return;
    const n=typeof G.count==='function'?G.count():null;
    if(n===0){toast('مفيش قنابل');return;}
    let cv={ok:false,coverY:0};
    try{const cb=get('combat');if(cb&&typeof cb.canThrowFromCover==='function')cv=cb.canThrowFromCover(P,boxes);}catch(e){}
    if(P.crouch&&cv.coverY>1.3){toast('قف عشان ترمي من ورا الساتر');return;}
    G.throw();
  }catch(e){console.warn('throw',e)}
}})}catch(e){console.warn('hud',e)}
// مزامنة زر العين مع وضع الكاميرا الحقيقي (main.js هو المصدر)
try{localStorage.setItem('maydan_view',VIEW)}catch(e){}
try{window.dispatchEvent(new CustomEvent('saqr:view',{detail:{mode:VIEW}}))}catch(e){}
/* ضوء محيط خفيف: يمنع الظل إنه يبقى أسود تقريباً (كان بيخلي أرضية الحوش تبان زيتي غامق) */
const FILL_AMBIENT=new THREE.AmbientLight(0xd9c8b0,0.08);scene.add(FILL_AMBIENT);   /* ٨٦٨: ٠٫٣٢ ← ٠٫٠٨ — أرضية الحوش الزيتي كانت ألابيدو الرمل القديم (vis-57/58)، فمش محتاجين ٠٫٣٢؛ سقب صغير بس عشان مفيش حاجة تبقى أسود مطلق */
/* عدادات الجهاز (266/571/574/578): وقت الجلسة + البطارية + ذاكرة الجهاز */
const SESSION_START=(typeof performance!=='undefined'?performance.now():Date.now());
const BATT={level:null,charging:null};
try{
  if(typeof navigator!=='undefined'&&navigator.getBattery){
    navigator.getBattery().then(function(b){
      const upd=function(){BATT.level=Math.round((b.level||0)*100);BATT.charging=!!b.charging;};
      upd(); b.addEventListener('levelchange',upd); b.addEventListener('chargechange',upd); b.addEventListener('chargingchange',upd);
    }).catch(function(){});
  }
}catch(e){}
function devTxt(){
  let dm='-';
  try{ if(typeof navigator!=='undefined'&&navigator.deviceMemory) dm=navigator.deviceMemory+'GB'; }catch(e){}
  const secs=Math.max(0,Math.round(((typeof performance!=='undefined'?performance.now():Date.now())-SESSION_START)/1000));
  const mm=Math.floor(secs/60), ss=secs%60;
  return 'session='+mm+':'+(ss<10?'0':'')+ss+' batt='+(BATT.level===null?'-':BATT.level+'%')+' charging='+(BATT.charging===null?'-':(BATT.charging?'yes':'no'))+' devmem='+dm;
}
/* ذاكرة JS + ذاكرة الـGPU (570): الفريم لوحده مش كفاية — التسريب بيبان في الذاكرة */
function memObj(){
  try{
    const m=(typeof performance!=='undefined'&&performance.memory)?performance.memory:null;
    const inf=(R&&R.info)?R.info:null;
    return {heapMB:m?+(m.usedJSHeapSize/1048576).toFixed(1):null, limitMB:m?+(m.jsHeapSizeLimit/1048576).toFixed(1):null,
      geo:inf&&inf.memory?inf.memory.geometries:null, tex:inf&&inf.memory?inf.memory.textures:null, programs:inf&&inf.programs?inf.programs.length:null};
  }catch(e){return {}}
}
function memTxt(){const m=memObj();return 'heap='+(m.heapMB===null?'-':m.heapMB+'MB')+' geo='+(m.geo===null||m.geo===undefined?'-':m.geo)+' tex='+(m.tex===null||m.tex===undefined?'-':m.tex)+' prog='+(m.programs===null||m.programs===undefined?'-':m.programs)}
/* __PERF.report(): نص قصير قابل للنسخ — للتشخيص على جهاز اللاعب */
try{
  window.__PERF=window.__PERF||{};
  window.__PERF.setFpsCap=function(v){FPS_CAP=Math.max(0,+v||0);try{localStorage.setItem('maydan_fps_cap',String(FPS_CAP))}catch(e){}return FPS_CAP};
  window.__PERF.setScale=function(v){try{const sc=Math.max(.4,Math.min(1.5,+v||1));R.setPixelRatio(Math.min((typeof devicePixelRatio!=='undefined'?devicePixelRatio:1),2)*sc);return sc}catch(e){return null}};
  window.__PERF.memory=function(){return memObj()};

  /* التفصيل الطويل اتسمّى reportRaw — __PERF.report بقى سطر واحد قصير من perf.js
     (زرار «الأداء» في الإعدادات بيقرا السطر القصير ده). */
  window.__PERF.reportRaw=function(){
    try{
      const arr=FT.slice().sort((a,b)=>a-b);
      const q=p=>arr.length?+arr[Math.min(arr.length-1,Math.floor(arr.length*p))].toFixed(1):0;
      const worst=FT.slice().sort((a,b)=>b-a).slice(0,3).map(x=>+x.toFixed(1));
      const pv=(typeof window.__PERF.perf==='function'?window.__PERF.perf():null)||{};
      const inf=(typeof window.__PERF.info==='function'?window.__PERF.info():null)||{};
      const pick=(o,ks)=>{for(const k of ks){if(o&&o[k]!==undefined&&o[k]!==null)return o[k]}return '-'};
      return [
        'frames='+window.__FRAMES+' samples='+FT.length,
        'p50='+q(.5)+'ms p95='+q(.95)+'ms worst3='+worst.join('/'),
        'calls='+pick(pv,['calls'])+' tris='+pick(pv,['tris','triangles']),
        'mats='+pick(inf,['mats','materials','newMats'])+' tex='+pick(inf,['textures','tex','texture'])+' deferred='+pick(inf,['deferred']),
        'mem='+memTxt()+' cap='+(FPS_CAP||'off')+' skips='+CAP_SKIPS,
        devTxt(),
        'loopErr='+(window.__LOOP_ERR?String(window.__LOOP_ERR.msg).slice(0,120):'none')+' errs='+((window.__ERRORS||[]).length)
      ].join('\n');
    }catch(e){return 'report failed: '+e.message}
  };
}catch(e){}

/* ٥٨٠: تصغير بافرات الـcomposer لما البوست بروسيسنج شغال.
   applyScale في perf.js كانت بترفض أي تصغير طول ما البوست شغال، يعني أكبر مكسب على
   الموبايل (الرندر على دقة أقل) كان مقفول. هنا بنصغّر بافرات الـcomposer نفسها:
   الرندر بيحصل على دقة أقل والصورة بتتكبر للشاشة. */
window.__POSTSIZE=function(sc){
  try{
    const k=Math.max(.4,Math.min(1.5,+sc||1));
    composer.setPixelRatio(Math.min((typeof devicePixelRatio!=='undefined'?devicePixelRatio:1),1));
    composer.setSize(Math.max(1,Math.round(innerWidth*k)),Math.max(1,Math.round(innerHeight*k)));
    return true;
  }catch(e){return false}
};

/* ٥٨٠: شاشة «الأداء» — علي مش بيفتح كونسول، فالأرقام لازم تبان على الشاشة.
   الأرقام بالأرقام اللاتينية عشان تتصوّر وتتقري صح، والعناوين عربي. */
function perfScreenText(){
  try{
    const arr=FT.slice().sort((a,b)=>a-b);
    const q=p=>arr.length?+arr[Math.min(arr.length-1,Math.floor(arr.length*p))].toFixed(1):0;
    const worst=FT.slice().sort((a,b)=>b-a).slice(0,3).map(x=>+x.toFixed(1));
    const pv=(typeof window.__PERF.perf==='function'?window.__PERF.perf():null)||{};
    const inf=(typeof window.__PERF.info==='function'?window.__PERF.info():null)||{};
    const st=(typeof window.__PERF.state==='function'?window.__PERF.state():null)||{};
    const ft=(typeof window.__FT==='function'?window.__FT():null)||{};
    const pick=(o,ks)=>{for(const k of ks){if(o&&o[k]!==undefined&&o[k]!==null)return o[k]}return '-'};
    const m=memObj();
    let voices='-'; try{ voices=liveVoices(); }catch(e){}
    const secs=Math.max(0,Math.round(((typeof performance!=='undefined'?performance.now():Date.now())-SESSION_START)/1000));
    const mm=Math.floor(secs/60), ss=secs%60;
    let dm='-'; try{ if(typeof navigator!=='undefined'&&navigator.deviceMemory) dm=navigator.deviceMemory+' جيجا'; }catch(e){}
    return [
      'الإطارات: '+window.__FRAMES+'   العيّنات: '+arr.length,
      'المتوسط: '+q(.5)+' مللي   p95: '+q(.95)+' مللي',
      'أسوأ ٣ فريمات: '+(worst.length?worst.join(' / '):'-'),
      'المرحلة: '+(st.stage===undefined?0:st.stage)+'   التصغير: '+Math.round((st.scale===undefined?1:st.scale)*100)+'%',
      'البوست: '+(ft.post?'شغال':'مقفول')+'   GTAO: '+(ft.gtao?'شغال':'مقفول'),
      '',
      'نداءات الرسم: '+pick(pv,['calls'])+'   المثلثات: '+pick(pv,['tris','triangles']),
      'المواد: '+pick(inf,['mats','materials','newMats'])+'   التكستشرات: '+pick(inf,['textures','tex','texture']),
      'ذاكرة JS: '+(m.heapMB===null?'-':m.heapMB+' ميجا')+'   الجيومتري: '+(m.geo===null||m.geo===undefined?'-':m.geo)+'   البرامج: '+(m.programs===null||m.programs===undefined?'-':m.programs),
      '',
      'أصوات حية: '+voices,
      'الجلسة: '+mm+':'+(ss<10?'0':'')+ss+'   البطارية: '+(BATT.level===null?'-':BATT.level+'%')+(BATT.charging?' (بتتشحن)':''),
      'ذاكرة الجهاز: '+dm,
      'سقف الفريم: '+(FPS_CAP||'مفتوح')+'   فريمات متخطية: '+CAP_SKIPS,
      '',
      'أخطاء: '+((window.__ERRORS||[]).length),
      'خطأ اللوب: '+(window.__LOOP_ERR?String(window.__LOOP_ERR.msg).slice(0,120):'مفيش')
    ].join('\n');
  }catch(e){ return 'مشكلة في القراءة: '+((e&&e.message)||e); }
}
let PERF_OV_OPEN=false, PERF_OV_T=0;
function renderPerfOverlay(){
  const t=document.getElementById('perfovt');
  if(t) t.textContent=perfScreenText();
}
function installPerfButton(){
  try{
    if(document.getElementById('perfbtn')) return;
    const st=document.createElement('style');
    st.id='perfbtn-css';
    st.textContent=
      '#perfbtn{display:none;position:fixed;left:14px;bottom:16px;z-index:64;padding:11px 16px;border-radius:12px;'+
      'border:1px solid #ffffff33;background:#0b0d12e6;color:#fff;font:600 15px Cairo,system-ui,-apple-system,sans-serif;'+
      'direction:rtl;cursor:pointer;touch-action:manipulation}'+
      '#mset.on ~ #perfbtn{display:block}'+
      '#perfov{position:fixed;inset:0;z-index:80;display:none;background:#000000f2;color:#fff;direction:rtl;'+
      'font:14px/1.75 Cairo,system-ui,-apple-system,sans-serif;padding:14px 16px;overflow:auto}'+
      '#perfov.on{display:block}'+
      '#perfov h4{margin:0 0 10px;font-size:17px;color:#8ee6ff}'+
      '#perfov pre{margin:0;white-space:pre-wrap;font:inherit}'+
      '#perfov .x{position:fixed;top:12px;left:14px;padding:8px 14px;border-radius:10px;background:#ffffff1f;'+
      'border:1px solid #ffffff33;color:#fff;font:600 14px Cairo,system-ui,sans-serif;cursor:pointer}';
    document.head.appendChild(st);
    const ov=document.createElement('div'); ov.id='perfov';
    const h=document.createElement('h4'); h.textContent='الأداء';
    const x=document.createElement('button'); x.type='button'; x.className='x'; x.textContent='إغلاق';
    const pre=document.createElement('pre'); pre.id='perfovt';
    ov.appendChild(h); ov.appendChild(x); ov.appendChild(pre);
    ov.addEventListener('click',e=>{
      if(e.target===ov||e.target===x){ ov.classList.remove('on'); PERF_OV_OPEN=false; }
    });
    document.body.appendChild(ov);
    const b=document.createElement('button'); b.id='perfbtn'; b.type='button'; b.textContent='الأداء';
    b.addEventListener('click',()=>{
      ov.classList.add('on'); PERF_OV_OPEN=true; renderPerfOverlay();
      try{ sfx.ui('click'); }catch(e){}
    });
    document.body.appendChild(b);
  }catch(e){ /* ignore */ }
}
window.__PERFSCREEN=function(on){
  installPerfButton();
  const ov=document.getElementById('perfov');
  if(!ov) return false;
  PERF_OV_OPEN=!!on; ov.classList.toggle('on',!!on); if(on) renderPerfOverlay();
  return !!on;
};

window.__ERRORS=[];

window.__FRAMES=0;
window.__LOOP_ERR=null;
window.addEventListener('unhandledrejection',ev=>{try{logErr((ev&&ev.reason)||'rejection','promise')}catch(_){}});
function logErr(e,where){
  try{
    const msg=String((e&&e.message)||e||'err'), st=String((e&&e.stack)||'');
    window.__ERRORS.push({t:Date.now(),where:where,msg:msg,stack:st.slice(0,900)});
    if(window.__ERRORS.length>60)window.__ERRORS.shift();
    console.error('[maydan:'+where+']',msg,st);
  }catch(_){}
}
let HUD_T=0;
const FT=[];function ftPush(ms){try{FT.push(ms);if(FT.length>240)FT.shift();}catch(e){}}
/* سقف الإطارات (30/60/0=بدون سقف) — 566. يقلل الحرارة والبطارية على الموبايل. */
let FPS_CAP=0;try{FPS_CAP=Math.max(0,+(localStorage.getItem('maydan_fps_cap')||0)||0)}catch(e){}
let CAP_SKIPS=0;
let ACC=0; const FIXED=1/60;   // م Accumulator الخطوات الثابتة
// ٨٢٢: شاشة اختيار الشخصية أو الإعدادات مفتوحة = الحركة والإدخال بيقفوا، الرسم بيكمل
function uiPaused(){try{return !!((charselect.isCharSelectOpen&&charselect.isCharSelectOpen())||(settings.isSettingsOpen&&settings.isSettingsOpen()))}catch(e){return false}}
window.__PAUSED=()=>uiPaused();

/* ===== ١٩٥٥: ليزر أول شخص — شعاع أحمر رفيع (Line واحد) + raycast واحد كل ٣ فريمات ===== */
const LASER_MAX=120;
const laserGeo=new THREE.BufferGeometry();
laserGeo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));
const laserLine=new THREE.Line(laserGeo,new THREE.LineBasicMaterial({color:0xff2a18,transparent:true,opacity:0.9,depthWrite:false}));
laserLine.frustumCulled=false;laserLine.visible=false;laserLine.renderOrder=4;
const laserDot=new THREE.Mesh(new THREE.SphereGeometry(0.045,7,6),new THREE.MeshBasicMaterial({color:0xff4020}));
laserDot.frustumCulled=false;laserDot.visible=false;
scene.add(laserLine);scene.add(laserDot);
const _lray=new THREE.Raycaster();const _lmz=new THREE.Vector3();const _ldir=new THREE.Vector3();const _lhit=new THREE.Vector3();
let _ltick=0,_lhitDist=LASER_MAX;
function laserFitted(){try{const a=get('attach');const g=a&&a.get?a.get(W.id):null;return !!(g&&g.laser)}catch(e){return false}}
function updateLaser(force){
  const md=MAN&&MAN[W.id];
  /* ٩ ديسمبر: البوّابة كانت بتسأل إعداد اللاعب بس، فالشعاع كان بيظهر على سلاح مفيهوش ليزر. */
  const show=!!(laserOnFor(W.id)&&laserFitted()&&md&&W.id&&gun.visible&&!W.reloading);
  if(!show){laserLine.visible=false;laserDot.visible=false;return}
  gun.updateMatrixWorld(true);
  const ml=W.model&&W.model.userData&&W.model.userData.muzzleLocal;
  if(ml){ _lmz.copy(ml).applyMatrix4(W.model.matrixWorld); }
  else _lmz.fromArray(md.muzzle_point||[0,0,-0.6]).applyMatrix4(gun.matrixWorld);
  /* ٢٣:٠٥: الشعاع كان بياخد اتجاه الكاميرا — فكان بيطلع لفوق-شمال بدل ما يتبع الماسورة.
     دلوقتي اتجاهه من محور الماسورة نفسه (سالب Z في إطار الموديل). */
  _ldir.set(0,0,-1).transformDirection((W.model&&W.model.matrixWorld)||gun.matrixWorld).normalize();
  if(force||(_ltick++%3)===0){
    let best=LASER_MAX;
    try{_lray.set(_lmz,_ldir);_lray.far=LASER_MAX;
      const hs=_lray.intersectObjects(worldMeshes,false);
      if(hs&&hs.length&&hs[0].distance>0.05)best=hs[0].distance;}catch(e){}
    _lhitDist=best;
  }
  _lhit.copy(_ldir).multiplyScalar(_lhitDist).add(_lmz);
  const pos=laserGeo.attributes.position;
  pos.setXYZ(0,_lmz.x,_lmz.y,_lmz.z);pos.setXYZ(1,_lhit.x,_lhit.y,_lhit.z);
  pos.needsUpdate=true;laserGeo.computeBoundingSphere();
  laserLine.visible=true;laserDot.position.copy(_lhit);laserDot.visible=_lhitDist<LASER_MAX-0.05;
}
function laserState(){return{on:laserOnFor(W.id),fitted:laserFitted(),hit:+_lhitDist.toFixed(2),max:LASER_MAX}}
function setLaser(v){const r=setLaserOn(W.id,(v===undefined)?!laserOnFor(W.id):!!v);updateLaser(true);try{dispatchEvent(new CustomEvent('saqr:laser',{detail:laserState()}))}catch(e){}return r}
window.__LASER=laserState;   // زرار الواجهة بيقرا منه الحالة
window.__LASER_SET=setLaser;  // ويقلب منه
window.__LASER_STATE=laserState;
try{addEventListener('keydown',e=>{if(e.code==='KeyL'&&!e.repeat&&!uiPaused())setLaser()})}catch(e){}

/* ٩٨٣ (قرار المالك): إنترير المباني — كل نوع إنترير مجموعة InstancedMesh واحدة بتغطي
   مباني الخريطة كلها، فمفيش معنى لقرار إظهار لكل ميش. القرار واحد: لو مفيش أي قطعة
   إنترير قريبة من اللاعب، كل الـin_* بتختفي. على صقر ده ٦٥٬٧١٢ تراينجل.
   المبنى نفسه من برّه مش in_* (وشّه من world.js) فمش بيتأثر. */
const _IN_CELL = 7.5;
let _inMs = null, _inGrid = null;
function cullInteriors(){
  const P = window.__PLAYER && window.__PLAYER.P;
  if(!P) return;
  if(_inMs === null){
    _inMs = []; _inGrid = new Set();
    const v = new THREE.Vector3();
    const _root = (typeof window !== 'undefined' && window.__WS) || scene;
    _root.traverse(o => { if(o && o.isInstancedMesh && /^in_/.test(o.name || '')) _inMs.push(o); });
    for(let k = 0; k < _inMs.length; k++){
      const a = _inMs[k].instanceMatrix && _inMs[k].instanceMatrix.array;
      if(!a) continue;
      for(let i = 0; i < a.length; i += 16){
        v.set(a[i+12], a[i+13], a[i+14]).applyMatrix4(_inMs[k].matrixWorld);
        _inGrid.add(Math.floor(v.x/_IN_CELL) + ',' + Math.floor(v.z/_IN_CELL));
      }
    }
    if(!_inMs.length || !_inGrid.size){ _inMs = []; return; }
  }
  if(!_inMs.length) return;
  const cx = Math.floor(P.x/_IN_CELL), cz = Math.floor(P.z/_IN_CELL);
  let near = false;
  for(let i = -1; i <= 1 && !near; i++)
    for(let j = -1; j <= 1 && !near; j++)
      if(_inGrid.has((cx+i) + ',' + (cz+j))) near = true;
  for(let k = 0; k < _inMs.length; k++) if(_inMs[k].visible !== near) _inMs[k].visible = near;
  window.__INCULL = { meshes: _inMs.length, cells: _inGrid.size, near, hidden: near ? 0 : _inMs.length };
}
function loop(n){
  // التسجيل في أول الحلقة مش في آخرها: أي استثناء جوه الفريم ما يوقفش اللوب للأبد.
  requestAnimationFrame(loop);
  window.__FRAMES++;
  try{ if((window.__FRAMES & 7) === 0) cullInteriors(); }catch(e){}
  try{
    if(FPS_CAP>0 && (n-last) < (1000/FPS_CAP)-1.5){ CAP_SKIPS++; return; }
    // ١٣١٠: خطوات ثابتة (accumulator) بدل قص الـdt لـ0.05.
    // القص كان بيخلّي وقت اللعبة يمشي ٣٢ مرة أبطأ من الحقيقي على 0.6 فريم/ثانية،
    // وفي نفس الوقت تمرير dt كبير للفيزياء بيعمل tunnelling (اللاعب بيعدّي الحيطة).
    const real=Math.min(0.5,(n-last)/1000);last=n;
    let dt=real;
    if(!uiPaused()){
      ACC+=real;
      let steps=0;
      while(ACC>=FIXED && steps<8){ try{ step(FIXED); }catch(e){ logErr(e,'step'); break; } ACC-=FIXED; steps++; }
      if(steps>=8) ACC=0;                 // فريم أطول من ٨ خطوات: نرمي الباقي بدل حلقة طويلة
      dt=FIXED*Math.max(1,steps);
    }
    try{ updateAll(dt,n); }catch(e){ logErr(e,'step'); }
    try{ updateLaser(false); }catch(e){ logErr(e,'laser'); }
    try{ if(n-HUD_T>100){HUD_T=n;updateHUD(); if(PERF_OV_OPEN && n-PERF_OV_T>500){PERF_OV_T=n;renderPerfOverlay();}} }catch(e){ logErr(e,'hud'); }
    try{ sunFollow(); renderFrame(); perfTick(); }catch(e){ logErr(e,'render'); }
    ftPush(performance.now()-n);
  }catch(e){
    // أي حاجة فلتت: تتسجّل، والحلقة تكمّل.
    if(!window.__LOOP_ERR) window.__LOOP_ERR={msg:String((e&&e.message)||e),stack:String((e&&e.stack)||'').slice(0,900),at:n};
    logErr(e,'loop');
  }
}

const BOOT={map:null,wpn:null,err:null};
(async()=>{try{
  giveAmmo('5.56',90);giveAmmo('7.62',60);giveAmmo('9mm',60);giveAmmo('45',30);giveAmmo('12g',12);
  try{ NEXT_VARIANT=NEXT_VARIANT||1; }catch(e){}   // ٧٩٢: كان ٣ (وادي) — بقى ١ (الساحة/المستودع)
  BOOT.map=await loadMap('map_classic_falcon');
  try{af.setBasePath('assets/free/audio/');af.preload()}catch(e){}
  /* موديلات الشخصيات لازم تكون جاهزة قبل ما اللعبة تقول ready —
     قبل كده كانت بتتحمّل في الخلفية، فأول ٦٠-٨٠ ثانية من الماتش مفيش أجسام (وكيل القتال ٥:٥٤).
     حاجز ٢٥ ثانية عشان الشبكة الواقفة ما تقفلش اللعبة للأبد. */
  try{
    const _ch = await Promise.race([
      chars.preload(),
      new Promise(r=>setTimeout(()=>r({ok:false,timeout:true}),25000))
    ]);
    window.__CHARS=_ch; dressBots();
    if(_ch && _ch.timeout) console.warn('[boot] موديلات الشخصيات اتأخرت — اللعبة هتفتح من غيرها');
  }catch(e){ window.__CHARSERR=String((e&&e.message)||e); console.warn('[chars] preload failed',e); }
  {const _lo=(typeof get==='function')?get('loadout'):null;const _lw=(_lo&&_lo.weapon)?_lo.weapon():'m416';
   W.slots[0]=_lw;W.mags[0]=(WEAPONS[_lw]||WEAPONS.m416).mag;}
  await equip(0,true);
  BOOT.wpn=W.id;
  document.title='ready';
  if(loadEl)loadEl.style.display='none';
}catch(e){BOOT.err=String((e&&e.message)||e);document.title='err:'+BOOT.err;
  if(loadEl){loadEl.style.display='flex';loadEl.textContent='مشكلة في التحميل:\n'+BOOT.err}}})();
window.onerror=(m,s,l,c,e)=>{try{logErr(e||m,'window')}catch(_){}
  if(loadEl&&loadEl.style.display!=='none'){loadEl.textContent='خطأ: '+m}};

// نهاية المباراة: افتح شاشة النتيجة (modes بيبعت 'end') وبعدها الجولة التانية بتبدأ لوحدها
function showResultScreen(){ try {
    const r = modes.state().result || {};
    const rows = (r && r.scoreboard) || [];
    const me = rows.find(x => x.human) || {};
    // الترتيب: modes بتحسبه في result.rank — بنقراه الأول، والحساب من الصفوف fallback
    const _ri = rows.findIndex(x => x.human);
    const rank = (r && r.rank) || (_ri >= 0 ? _ri + 1 : 1);
    menu.showResults({
      win: r && r.draw ? null : (r && r.winner === 0),
      kills: (r && r.kills) || 0, damage: (me.damage != null ? me.damage : (r && r.damage)) || 0,
      accuracy: me.accuracy == null ? null : me.accuracy,
      headshots: me.headshots || 0, time: (r && r.duration) || 0,
      rank: rank || 0, score: (r && r.score) || 0,
      mode: r && r.mode, map: menu.cfg().map
    });
    emit(EV.MATCH_END, r);
  } catch (e) { console.warn('[results]', e); } }
on('end', () => { try { showResultScreen(); } catch (e) {} });
window.__T={loadMap,setWeapon,P,W,loot,
  probe:()=>{ // تشخيص: عدد ميشات الـviewmodel، عرضه على الشاشة، خاماته، والإيدين
    gun.updateMatrixWorld(true);const cam3=cam;
    let m=0,t=0;gun.traverse(o=>{if(o.isMesh){m++;const ix=o.geometry&&o.geometry.index;t+=ix?ix.count/3:(o.geometry&&o.geometry.attributes.position?o.geometry.attributes.position.count/3:0);}});
    const b=new THREE.Box3().setFromObject(gun);const cs=[];
    for(let i=0;i<8;i++){const v=new THREE.Vector3(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).project(cam3);cs.push(v);}
    const xs=cs.map(v=>v.x),ys=cs.map(v=>v.y);
    const w=Math.max(...xs)-Math.min(...xs);
    const mats=new Set();gun.traverse(o=>{if(o.isMesh){const mm=Array.isArray(o.material)?o.material:[o.material];mm.forEach(x=>x&&mats.add(x.name+':'+(x.color?x.color.getHexString():'-')));}});
    const hands=gun.children.filter(c=>c!==W.model&&c.isGroup).map(c=>({ch:c.children.length,pos:c.position.toArray().map(v=>+v.toFixed(3)),dist:+c.getWorldPosition(new THREE.Vector3()).distanceTo(cam3.getWorldPosition(new THREE.Vector3())).toFixed(2)}));
    return {m,t:Math.round(t),widthFrac:+w.toFixed(2),mats:[...mats],hands,ah:window.__AH||null,gunKids:gun.children.length};
  },
  dbg:()=>{gun.updateMatrixWorld(true);const p=v=>{const w=new THREE.Vector3().fromArray(v).applyMatrix4(gun.matrixWorld).project(cam);return [+w.x.toFixed(3),+w.y.toFixed(3)]};
    const md=MAN&&MAN[W.id];
    return {id:W.id,pos:gun.position.toArray().map(x=>+x.toFixed(2)),rot:[+gun.rotation.x.toFixed(2),+gun.rotation.y.toFixed(2),+gun.rotation.z.toFixed(2)],
      scale:+gun.scale.x.toFixed(2),rear:p(md.rear_sight_point),front:p(md.front_sight_point),muzzle:p(md.muzzle_point),
      stock:[0,0,md.bbox.max[2]]}},step:(n,dt)=>{for(let i=0;i<n;i++)step(dt);renderFrame()},
  ft:()=>window.__FT(),
  mapScale:()=>MAPCTX?{s:MAPCTX.mapScale,players:MAPCTX.maxPlayers,bnd:typeof BND==='number'?+BND.toFixed(1):null}:null,
  proj:()=>{const v=a=>{const w=a.clone().applyMatrix4(gun.matrixWorld).project(cam);return [w.x,w.y]};
    gun.updateMatrixWorld(true);return {rear:v(REAR),front:v(FRONT)}},
  shoot,reload,switchSlot,takeWeapon,giveAmmo,pickup,addLoot,bots,setBots:(n,l)=>{const k=spawnBotsNow(n,l);return k},
  botsState:()=>bots.map(b=>({n:b.name,team:b.team,hp:b.hp,vis:b.m.visible,pos:[+b.m.position.x.toFixed(1),+b.m.position.z.toFixed(1)]})),
  state:()=>({id:W.id,mag:W.mag,mags:W.mags.slice(),reserve:W.reserve,slots:W.slots.slice(),slot:W.slot,loot:loot.length,
    pos:[+P.x.toFixed(2),+P.z.toFixed(2)],reloading:!!W.reloading})};
window.__T.loadGLB=(u,x,z)=>new Promise(r=>new GLTFLoader().load(u,g=>{g.scene.position.set(x,0,z);scene.add(g.scene);r(g.scene.children.length)}));
window.__BOOT=()=>BOOT;
installPerfButton();
requestAnimationFrame(loop);

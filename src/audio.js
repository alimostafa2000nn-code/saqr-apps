// audio.js — كل أصوات ميدان صقر من ملفات محلية (assets/audio). مفيش أي طلب نت.
const BASE = 'assets/audio/';
let ctx = null, master = null, muted = false;
const cache = new Map();

export function initAudio() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try { ctx = new AC(); } catch (e) { return null; }
  master = ctx.createGain(); master.gain.value = 0.85; master.connect(ctx.destination);
  return ctx;
}
export function resumeAudio() { if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {}); }
export function setMuted(m) { muted = !!m; if (master) master.gain.value = m ? 0 : 0.85; }
export function isMuted() { return muted; }

function load(p) {
  if (!ctx) return Promise.resolve(null);
  if (cache.has(p)) return cache.get(p);
  const pr = fetch(BASE + p)
    .then(r => (r.ok ? r.arrayBuffer() : Promise.reject(0)))
    .then(b => new Promise((res, rej) => ctx.decodeAudioData(b, res, rej)))
    .catch(() => null);
  cache.set(p, pr);
  return pr;
}
export function preload(list) { if (!initAudio()) return; for (const p of list) load(p); }

export function play(p, { vol = 1, rate = 1, pan = 0, delay = 0 } = {}) {
  if (!ctx || muted) return;
  load(p).then(buf => {
    if (!buf || muted || !ctx) return;
    const s = ctx.createBufferSource(); s.buffer = buf;
    s.playbackRate.value = rate;
    const g = ctx.createGain(); g.gain.value = vol;
    let out = g;
    if (ctx.createStereoPanner) { const pn = ctx.createStereoPanner(); pn.pan.value = pan; g.connect(pn); out = pn; }
    s.connect(g); out.connect(master);
    s.start(ctx.currentTime + delay);
  });
}

// ---------------- weapon sound map ----------------
// 66 sounds ship in assets/audio/weapons; the primitives and the few ids whose
// audio name differs are mapped here (Beryl M762 -> beryl, Kar98k -> kar98, ...).
const WSFX = {
  rifle: 'm16a4', smg: 'mp5k', shotgun: 's686', sniper: 'm24', pistol: 'p92', lmg: 'm249',
  knife: 'machete', m762: 'beryl', scar_l: 'scarl', kar98k: 'kar98', pp19: 'bizon',
  r1895: 'r45', sawed_off: 's1897', qbz: 'qbu',
};
const CLASS = {
  rifle: 'rifle', m416: 'rifle', m16a4: 'rifle', scar_l: 'rifle', qbz: 'rifle', aug: 'rifle',
  m762: 'rifle', groza: 'rifle', smg: 'smg', ump45: 'smg', uzi: 'smg', vector: 'smg',
  pp19: 'smg', tommy: 'smg', lmg: 'lmg', m249: 'lmg', dp28: 'lmg', sniper: 'sniper',
  sks: 'sniper', mini14: 'sniper', mk14: 'sniper', kar98k: 'sniper', m24: 'sniper', awm: 'sniper',
  shotgun: 'shotgun', s686: 'shotgun', sawed_off: 'shotgun',
  pistol: 'pistol', p92: 'pistol', p1911: 'pistol', deagle: 'pistol', r1895: 'pistol',
  knife: 'pistol', grenade: 'pistol',
};
export function weaponClass(id) { return CLASS[id] || 'rifle'; }

export const sfx = {
  fire(id, suppressed, file) {
    const n = WSFX[id] || id;
    const c = weaponClass(id);
    const pan = (Math.random() - .5) * .12;
    if (suppressed) { play('suppressed/suppressed_shot_1.ogg', { vol: .8, pan }); return; }
    play(file || ('weapons/' + n + '.ogg'), { vol: c === 'pistol' ? .75 : .95, rate: .97 + Math.random() * .06, pan });
  },
  dryFire() { play('handling/rifle_bolt_release.ogg', { vol: .5 }); },
  reload(id, quick, file) { play(file || ('handling/' + weaponClass(id) + '_reload_' + (quick ? 'quick' : 'full') + '.ogg'), { vol: .85 }); },
  swap(id) { play('handling/' + weaponClass(id) + '_swap.ogg', { vol: .7 }); },
  ads(id, on) { play('handling/' + weaponClass(id) + '_ads_' + (on ? 'in' : 'out') + '.ogg', { vol: .55 }); },
  step(surface, running) {
    const s = SURF[surface] || 'concrete';
    const v = ['concrete', 'metal', 'asphalt', 'gravel'].includes(s);
    const n = 1 + Math.floor(Math.random() * 3);
    play('footsteps/' + (v ? 'step_' + s + '_' + n : s + (running ? '_run' : '_walk')) + '.ogg',
      { vol: running ? .55 : .35, rate: .95 + Math.random() * .12 });
  },
  hit(head) { play('hitmarkers/' + (head ? 'hit_headshot' : 'hit_body') + '.ogg', { vol: .8 }); },
  kill() { play('hitmarkers/kill_confirm.ogg', { vol: .8 }); },
  bullet(surface) { const m = { sand: 'sand', dirt: 'dirt', wood: 'wood', metal: 'metal', rock: 'concrete' }[surface] || 'concrete'; play('impacts/bullet_' + m + '.ogg', { vol: .5 }); },
  ui(name) { play('ui/ui_' + (name || 'click') + '.ogg', { vol: .5 }); },
  loot(open) { play('loot/crate_' + (open ? 'open' : 'close') + '.ogg', { vol: .7 }); },
  death() { play('ui/death_cue.ogg', { vol: .8 }); },
};
const SURF = { sand: 'sand', dirt: 'dirt', mud_brick: 'concrete', concrete: 'concrete', stone: 'gravel',
  rock: 'gravel', metal: 'metal', wood: 'wood', paving: 'asphalt', asphalt: 'asphalt' };

// preload the sounds the first minute of play needs
export const WARM = ['ui/ui_click.ogg', 'ui/ui_confirm.ogg', 'hitmarkers/hit_body.ogg',
  'hitmarkers/hit_headshot.ogg', 'hitmarkers/kill_confirm.ogg',
  'footsteps/step_concrete_1.ogg', 'footsteps/step_concrete_2.ogg', 'footsteps/step_concrete_3.ogg',
  'footsteps/sand_walk.ogg', 'footsteps/sand_run.ogg',
  'footsteps/step_metal_1.ogg', 'footsteps/step_gravel_1.ogg', 'footsteps/step_asphalt_1.ogg',
  'footsteps/step_wood_walk_1.ogg', 'impacts/bullet_concrete.ogg', 'impacts/bullet_sand.ogg',
  'loot/crate_open.ogg', 'loot/crate_close.ogg', 'ui/death_cue.ogg',
  'handling/rifle_reload_full.ogg', 'handling/rifle_swap.ogg', 'handling/rifle_ads_in.ogg',
  'handling/rifle_ads_out.ogg', 'handling/smg_reload_full.ogg', 'handling/pistol_reload_full.ogg',
  'handling/sniper_reload_full.ogg', 'handling/shotgun_reload_full.ogg', 'handling/lmg_reload_full.ogg',
  'weapons/m416.ogg', 'weapons/mp5k.ogg', 'weapons/s686.ogg', 'weapons/p92.ogg', 'weapons/m24.ogg', 'weapons/m249.ogg'];

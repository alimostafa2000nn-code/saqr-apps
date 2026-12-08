// src/modules/anim-map.js — جدول واحد بس: اسم الكليب في اللعبة ← الأسماء اللي
// بتيجي من برّه (UAL1 / Mixamo / ملف الموديل الحالي).
// ---------------------------------------------------------------------------
// ده الملف الوحيد اللي بتتعدّل فيه لو حزمة جديدة أسماء كليباتها مختلفة.
// اللعبة بتنادي: idle walk run aim fire reload crouch_idle crouch_walk prone_idle
// prone_crawl jump death death_headshot hit throw_grenade melee_knife heal
// enter_vehicle  — والجدول بيوصّل كل واحد للاسم اللي في الملف الجديد.
//
// المقارنة بعد `norm()` (حروف صغيرة، من غير بادئة mixamorig، ومن غير _ . - مسافات)
// فـ'Crouch Walk' و'crouch_walk' و'CrouchWalk' كلهم نفس الحاجة.
// سطر واحد لكل كليب — زوّد اسم في المصفوفة وخلاص.

export const ANIM_MAP = {
  idle: ['idle', 'idlerifle', 'rifleidle', 'idle01', 'breathingidle', 'standingidle', 'ual1idle'],
  walk: ['walk', 'walking', 'walkfwd', 'walkforward', 'riflewalk', 'ual1walk'],
  run: ['run', 'running', 'sprint', 'jog', 'riflerun', 'ual1run'],
  aim: ['aim', 'aimidle', 'rifleaim', 'ads', 'aimdownsights', 'aimingidle', 'rifleidleads'],
  fire: ['fire', 'shoot', 'firing', 'riflefire', 'firesingle'],
  reload: ['reload', 'reloading', 'riflereload', 'reloadrifle'],
  crouch_idle: ['crouchidle', 'crouch', 'crouchingidle', 'crouchidle01', 'ual1crouchidle'],
  crouch_walk: ['crouchwalk', 'crouchwalking', 'crouchwalkfwd', 'crouchmove', 'ual1crouchwalk'],
  prone_idle: ['proneidle', 'prone', 'lyingidle', 'proneidle01', 'proneaim'],
  prone_crawl: ['pronecrawl', 'crawl', 'pronecrawling', 'crawling'],
  jump: ['jump', 'jumping', 'jumpstart', 'jumpup', 'jumpidle', 'ual1jump'],
  death: ['death', 'dying', 'die', 'death01', 'deathback'],
  death_headshot: ['deathheadshot', 'headshotdeath', 'deathhead', 'deathfrontheadshot'],
  hit: ['hit', 'hitreact', 'hurt', 'damage'],
  throw_grenade: ['throwgrenade', 'grenadethrow', 'throw'],
  melee_knife: ['meleeknife', 'knifeattack', 'melee', 'stab'],
  heal: ['heal', 'healing', 'bandage', 'medic'],
  enter_vehicle: ['entervehicle', 'vehicleenter', 'enter'],
};

// Weapon stats + ammo types for حرب صقر. Manifest (assets/wpn/manifest.json) holds geometry
// and viewmodel poses; this holds gameplay numbers only.
export const AMMO = {
  '5.56': {ar:'٥.٥٦', color:0xc9a227, stack:180},
  '7.62': {ar:'٧.٦٢', color:0xb07b2a, stack:180},
  '9mm' : {ar:'٩ مم',  color:0x8fa63a, stack:180},
  '45'  : {ar:'.٤٥',  color:0xa8892f, stack:120},
  '12g' : {ar:'١٢',    color:0xb4462a, stack:40},
  '300' : {ar:'.٣٠٠', color:0x6f8fa8, stack:30},
};
// ar = Arabic display name, dmg = per pellet body damage, rpm = rounds/min,
// mag = magazine, reload = seconds, auto = full-auto, pellets = shots per trigger pull
export const WEAPONS = {
  // --- primitives (placeholders that ship in the repo) ---
  rifle:   {ar:'بندقية',        ammo:'5.56', dmg:31, rpm:660, mag:30, reload:2.2, auto:true,  tier:1},
  smg:     {ar:'رشاش',          ammo:'9mm',  dmg:24, rpm:820, mag:30, reload:1.9, auto:true,  tier:1},
  shotgun: {ar:'شوزن',          ammo:'12g',  dmg:18, rpm:120, mag:5,  reload:3.4, auto:false, pellets:8, tier:1},
  sniper:  {ar:'قناصة',         ammo:'7.62', dmg:78, rpm:50,  mag:5,  reload:3.6, auto:false, tier:2},
  pistol:  {ar:'مسدس',          ammo:'9mm',  dmg:30, rpm:400, mag:15, reload:1.6, auto:false, tier:0},
  lmg:     {ar:'مدفع رشاش',     ammo:'5.56', dmg:36, rpm:700, mag:75, reload:4.6, auto:true,  tier:2},
  knife:   {ar:'سكينة',         ammo:null,   dmg:55, rpm:120, mag:1,  reload:0,   auto:false, tier:0},
  grenade: {ar:'قنبلة',         ammo:null,   dmg:90, rpm:30,  mag:1,  reload:0,   auto:false, tier:1},
  // --- assault rifles ---
  m416:    {ar:'M416',          ammo:'5.56', dmg:32, rpm:690, mag:30, reload:2.1, auto:true,  tier:2},
  akm:     {ar:'AKM',           ammo:'7.62', dmg:47, rpm:600, mag:30, reload:2.5, auto:true,  tier:3},
  m16a4:   {ar:'M16A4',         ammo:'5.56', dmg:34, rpm:780, mag:30, reload:2.0, auto:false, tier:2},
  scar_l:  {ar:'SCAR-L',        ammo:'5.56', dmg:32, rpm:620, mag:30, reload:2.2, auto:true,  tier:2},
  qbz:     {ar:'QBZ',           ammo:'5.56', dmg:33, rpm:700, mag:30, reload:2.1, auto:true,  tier:2},
  aug:     {ar:'AUG',           ammo:'5.56', dmg:34, rpm:680, mag:30, reload:2.3, auto:true,  tier:3},
  m762:    {ar:'Beryl M762',    ammo:'7.62', dmg:44, rpm:700, mag:30, reload:2.4, auto:true,  tier:3},
  groza:   {ar:'Groza',         ammo:'7.62', dmg:39, rpm:750, mag:30, reload:2.6, auto:true,  tier:3},
  // --- SMGs ---
  ump45:   {ar:'UMP45',         ammo:'45',   dmg:35, rpm:620, mag:25, reload:2.4, auto:true,  tier:1},
  uzi:     {ar:'UZI',           ammo:'9mm',  dmg:23, rpm:1000,mag:25, reload:1.9, auto:true,  tier:1},
  vector:  {ar:'Vector',        ammo:'9mm',  dmg:31, rpm:1090,mag:19, reload:2.1, auto:true,  tier:2},
  pp19:    {ar:'PP-19 Bizon',   ammo:'9mm',  dmg:24, rpm:750, mag:53, reload:2.8, auto:true,  tier:1},
  tommy:   {ar:'Tommy Gun',     ammo:'45',   dmg:30, rpm:700, mag:30, reload:2.9, auto:true,  tier:1},
  // --- LMG ---
  m249:    {ar:'M249',          ammo:'5.56', dmg:40, rpm:700, mag:100,reload:5.2, auto:true,  tier:3},
  dp28:    {ar:'DP-28',         ammo:'7.62', dmg:47, rpm:600, mag:47, reload:4.4, auto:true,  tier:2},
  // --- DMR / snipers ---
  sks:     {ar:'SKS',           ammo:'7.62', dmg:55, rpm:600, mag:10, reload:3.0, auto:false, tier:2},
  mini14:  {ar:'Mini 14',       ammo:'5.56', dmg:48, rpm:700, mag:20, reload:2.8, auto:false, tier:2},
  mk14:    {ar:'Mk14',          ammo:'7.62', dmg:61, rpm:600, mag:10, reload:3.2, auto:false, tier:3},
  kar98k:  {ar:'Kar98k',        ammo:'7.62', dmg:79, rpm:55,  mag:5,  reload:3.8, auto:false, tier:2},
  m24:     {ar:'M24',           ammo:'7.62', dmg:84, rpm:55,  mag:5,  reload:3.9, auto:false, tier:3},
  awm:     {ar:'AWM',           ammo:'300',  dmg:105,rpm:40,  mag:5,  reload:4.4, auto:false, tier:3},
  // --- shotguns ---
  s686:    {ar:'S686',          ammo:'12g',  dmg:24, rpm:200, mag:2,  reload:2.6, auto:false, pellets:9, tier:1},
  sawed_off:{ar:'Sawed-off',    ammo:'12g',  dmg:22, rpm:180, mag:2,  reload:2.4, auto:false, pellets:9, tier:1},
  // --- pistols ---
  p92:     {ar:'P92',           ammo:'9mm',  dmg:35, rpm:400, mag:15, reload:1.7, auto:false, tier:0},
  p1911:   {ar:'P1911',         ammo:'45',   dmg:42, rpm:350, mag:7,  reload:1.9, auto:false, tier:0},
  deagle:  {ar:'Deagle',        ammo:'45',   dmg:62, rpm:300, mag:7,  reload:2.2, auto:false, tier:1},
  r1895:   {ar:'R1895',         ammo:'7.62', dmg:60, rpm:150, mag:7,  reload:3.4, auto:false, tier:0},
};
// Loot tables by map tier
export const LOOT = {
  common: ['p92','p1911','uzi','ump45','tommy','s686','smg','pistol','shotgun'],
  rare:   ['m416','scar_l','qbz','m16a4','sks','mini14','vector','pp19','ump45','m762','kar98k'],
  epic:   ['m249','awm','m24','mk14','groza','aug','m762','deagle'],
};
export const ammoFor = id => (WEAPONS[id] && WEAPONS[id].ammo) || null;

// ---- wpn_specs.json (فرع mod-wpnspecs) — الأرقام الواقعية لكل سلاح ----
import SPECS from '../www/assets/data/wpn_specs.json' with { type: 'json' };
const _S = {};
for (const w of (SPECS && SPECS.weapons) || []) _S[w.id] = w;
for (const id in WEAPONS) {
  const s = _S[id]; if (!s) continue;
  const d = WEAPONS[id];
  if (s.damage != null) d.dmg = s.damage;
  if (s.rpm != null) d.rpm = s.rpm;
  if (s.mag_size != null) d.mag = s.mag_size;
  if (s.reload_time != null) d.reload = s.reload_time;
  if (s.auto != null) d.auto = !!s.auto;
  d.hs = s.headshot_mult || 2;
  d.spreadHip = s.spread_hip; d.spreadAds = s.spread_ads; d.adsTime = s.ads_time;
  d.range = s.range_m; d.falloff = s.falloff;
  d.soundFire = s.sound_fire; d.soundReload = s.sound_reload; d.soundReloadEmpty = s.sound_reload_empty;
  d.nameEn = s.name_en;
}
export const SPEC = _S;

// ---- loot_tables.json (فرع mod-loot) — الندرة ونقاط اللوت ----
import TABLES from '../www/assets/data/loot_tables.json' with { type: 'json' };
export const TABLES_DATA = TABLES;
const _RAR = (TABLES && TABLES.rarity && TABLES.rarity.weapons) || {};
const _byRar = { common: [], rare: [], epic: [] };
for (const id in _RAR) { const t = _RAR[id].rarity; if (_byRar[t] && WEAPONS[id]) _byRar[t].push(id); }
// أي سلاح مش في جدول الندرة بيتحط في العادي بدل ما يختفي من اللعب
for (const id in WEAPONS) {
  if (_byRar.common.includes(id) || _byRar.rare.includes(id) || _byRar.epic.includes(id)) continue;
  if (!WEAPONS[id].ammo) continue;
  _byRar.common.push(id);
}
// الجداول النهائية: مفيش تكرار بين المستويات، وكل سلاح بيطلع
export const LOOT_T = {
  common: [...new Set(_byRar.common)],
  rare: [...new Set(_byRar.rare)],
  epic: [...new Set(_byRar.epic)],
};
export function epicPointsFor(mapId) {
  const pm = (TABLES && TABLES.ground_loot && TABLES.ground_loot.per_map) || {};
  return (pm[mapId] && +pm[mapId].proposed_epic_points) || 0;
}

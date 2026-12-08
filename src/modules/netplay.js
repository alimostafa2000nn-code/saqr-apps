/* =============================================================================
   netplay.js — اللعب الجماعي والميكروفون في «حرب صقر»

   الفكرة: اللعبة كلها شغالة أوفلاين. اللعب الجماعي بيشتغل على شبكة محلية
   (هوت سبوت من الموبايل أو نفس الواي فاي) — مفيش إنترنت ومفيش سيرفر برّه.
   الجهاز اللي بيعمل «استضافة» بيبقى هو السيرفر (Java بيفتح البورت)، والباقي
   بيدخلوا بعنوان IP.

   اللي الملف ده بيعمله:
     • لوحة الاستضافة/الدخول + قايمة اللاعبين + عنوان الجهاز.
     • رسم اللاعبين التانيين بموديلات الشخصيات + أسماء فوق راسهم.
     • مزامنة الحركة ١٥ مرة/ثانية مع تنعيم بين الباكدجات.
     • الطلقات والإصابات بين اللاعبين (اللي بيضرب بيحسب، اللي بيتضرب بيستقبل).
     • الميكروفون: زرار «تكلم» بالضغط، صوت ADPCM على نفس الوصلة.
     • البوتات بتتقفل في الماتش الجماعي وترجع تلقائي لما تخرج (زي ببجي).

   الملف مستقل: لو حاجة ناقصة (شخصيات/مشهد/ناقل) بيكمّل من غيرها ومبيكسرش اللعبة.
   ============================================================================= */

import * as THREE from 'three';
import { register, get, on, emit, EV, AD } from '../shared.js';
import * as chars from './character.js';
import { damage as damagePlayer } from './player.js';
import { WEAPONS } from '../data.js';
import { createHost, createClient, codeFromIp, ipFromCode } from '../net/room.js';
import { autoBridge, loopBridge, hasNative } from '../net/bridge.js';
import { createMic, createEar } from '../net/voice.js';
import { b64enc } from '../net/wire.js';
import * as af from './audio_free.js';
import * as menu from './menu.js';
import { toast as hudToast } from './hud.js';

const LS_KEY = 'maydan_net_v1';
/* ألوان الفرق — نفس ألوان البوتات (عدو أحمر / صديق أخضر) */
const TEAM_HEX = [0x2f7a3f, 0xb03426];
const TEAM_ACCENT = ['#66d07a', '#ff6a4a'];
const teamName = t => (t === 1 ? 'أحمر' : 'أخضر');

/* اسم اللاعب الحقيقي: اللي كتبه في شاشة «اسمك وصورتك» في القائمة */
function myName() {
  try {
    const p = menu.player ? menu.player() : null;
    const n = p && p.name ? String(p.name).trim() : '';
    if (n) return n.slice(0, 16);
  } catch (e) {}
  const c = cfg().name;
  return (c && String(c).trim()) ? String(c).trim().slice(0, 16) : 'لاعب';
}
const MAX_HARD = 20;
const DEF_PORT = 7777;

const S = {
  ready: false, role: null, room: null, bridge: null,
  ip: '', port: DEF_PORT, myId: -1, max: 10, count: 1, code: '', time: 30,
  remotes: new Map(),          // id -> {g, tag, tgt:{x,y,z,yaw}, anim, name, hp, dead, last}
  mic: null, ear: null, talking: false, micReady: false, micErr: '', openMic: false,
  anim: 'idle', px: 0, pz: 0, speed: 0,
  ui: {}, log: [], lastBadge: '', voiceIn: 0, voiceOut: 0, hits: 0, kills: 0,
  /* عدّادات القتل/الموت في اللعب الجماعي — كل جهاز بيحتفظ بعدّادات الكل */
  myKills: 0, myDeaths: 0, statsMap: new Map(), wasDead: false, lastHitFrom: -1,
  autoDone: false, botsBefore: null, roomName: 'maydan', joinedAt: 0,
  voiceMode: (() => {
    try {
      const v = localStorage.getItem('maydan_voice_mode');
      return v === 'all' ? 'all' : (v === 'pick' ? 'pick' : 'team');
    } catch (e) { return 'team'; }
  })(),
  teamPick: (() => {
    try {
      const v = localStorage.getItem('maydan_net_team');
      if (v === 'red') return 1;
      if (v === 'green') return 0;
    } catch (e) {}
    try { return menu.cfg().team === 'red' ? 1 : 0; } catch (e) {}
    return 0;
  })(),
  micMuted: (() => { try { return localStorage.getItem('maydan_mic_off') === '1'; } catch (e) { return false; } })(),
  micMenu: false,
  voicePicks: [],          // أرقام اللاعبين المختارين في الغرفة الحالية
  picksRestored: false,    // استرجاع الاختيار المحفوظ بيحصل مرة لكل غرفة
  fps: 0, netQ: 0,
};

function cfg() {
  try {
    const o = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
    return { name: String(o.name || 'لاعب'), port: +(o.port || DEF_PORT), max: +(o.max || 10) };
  } catch (e) { return { name: 'لاعب', port: DEF_PORT, max: 10 }; }
}
function saveCfg(p) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(Object.assign(cfg(), p || {}))); } catch (e) {}
}

/* ================================================================== */
/* واجهة اللعب الجماعي                                                 */
/* ================================================================== */
function el(tag, css, text) {
  const d = document.createElement(tag);
  if (css) d.style.cssText = css;
  if (text != null) d.textContent = text;
  return d;
}

function buildUI() {
  if (S.ui.root) return;
  const root = el('div');
  root.id = 'netui';
  root.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:7;font-family:"Cairo",sans-serif;direction:rtl';

  /* ---- زرار فتح اللوحة (فوق يمين، جنب الميني ماب) ---- */
  const btn = el('div', 'position:fixed;right:10px;top:52px;width:40px;height:40px;border-radius:50%;' +
    'background:#0009;border:1px solid #fff5;color:#fff;display:flex;align-items:center;justify-content:center;' +
    'pointer-events:auto;z-index:8');
  btn.innerHTML = peopleSvg(21);
  btn.id = 'netbtn';
  btn.addEventListener('click', () => togglePanel());

  /* ---- شريط الحالة وقت اللعب ---- */
  const badge = el('div', 'position:fixed;left:50%;transform:translateX(-50%);top:6px;padding:3px 12px;' +
    'border-radius:12px;background:#000000a8;border:1px solid #ffffff33;color:#fff;font-size:13px;' +
    'pointer-events:none;display:none;z-index:7;white-space:nowrap');
  badge.id = 'netbadge';

  /* ---- لوحة الاستضافة/الدخول ---- */
  const panel = el('div', 'position:fixed;inset:0;display:none;align-items:center;justify-content:center;' +
    'background:#000000cc;pointer-events:auto;z-index:9');
  panel.id = 'netpanel';
  const card = el('div', 'width:min(86vw,430px);max-height:86vh;overflow:auto;background:#12161bee;border:1px solid #ffffff2e;' +
    'border-radius:18px;padding:16px;color:#fff;display:flex;flex-direction:column;gap:10px');
  const title = el('div', 'font-size:19px;font-weight:700;text-align:center', 'لعب جماعي — شبكة محلية');
  const sub = el('div', 'font-size:12px;opacity:.7;text-align:center;line-height:1.6',
    'واحد يعمل هوت سبوت (أو الكل على نفس الواي فاي)، واحد يستضيف، والباقي يدخلوا بعنوان IP');

  const row = el('div', 'display:flex;gap:8px');
  const bHost = el('div', 'flex:1;text-align:center;padding:12px;border-radius:14px;background:#0a84ff;font-weight:700;cursor:pointer', 'استضافة');
  const bJoin = el('div', 'flex:1;text-align:center;padding:12px;border-radius:14px;background:#ffffff1a;border:1px solid #ffffff44;font-weight:700;cursor:pointer', 'دخول');
  row.appendChild(bHost); row.appendChild(bJoin);

  const hostBox = el('div', 'display:none;flex-direction:column;gap:8px;background:#0a84ff22;border:1px solid #0a84ff66;' +
    'border-radius:14px;padding:12px');
  const hostAddr = el('div', 'font-size:22px;font-weight:700;text-align:center;letter-spacing:1px;direction:ltr', '—');
  const hostHint = el('div', 'font-size:12px;opacity:.85;text-align:center;line-height:1.6', '');
  const copyBtn = el('div', 'text-align:center;padding:8px;border-radius:10px;background:#ffffff22;cursor:pointer;font-size:13px', 'انسخ الرمز');
  const hostIpLine = el('div', 'font-size:11px;opacity:.7;text-align:center;direction:ltr', '');
  const timeRow = el('div', 'display:flex;gap:6px;align-items:center;justify-content:center');
  timeRow.appendChild(el('span', 'font-size:12px;opacity:.8', 'وقت الماتش'));
  const timeBtns = {};
  for (const m of [15, 30, 45]) {
    const bb = el('div', 'padding:6px 12px;border-radius:10px;border:1px solid #ffffff44;font-size:13px;cursor:pointer', AD(m) + 'د');
    bb.addEventListener('click', () => { try { S.room.setTime(m); } catch (e) {} paintTime(); });
    timeBtns[m] = bb; timeRow.appendChild(bb);
  }
  hostBox.appendChild(hostAddr); hostBox.appendChild(hostIpLine); hostBox.appendChild(hostHint);
  hostBox.appendChild(timeRow); hostBox.appendChild(copyBtn);

  const joinBox = el('div', 'display:none;flex-direction:column;gap:8px');
  const ipIn = el('input', 'padding:12px;border-radius:12px;border:1px solid #ffffff40;background:#ffffff12;color:#fff;' +
    'font-size:17px;direction:ltr;text-align:center;outline:none');
  ipIn.placeholder = '192.168.43.1';
  ipIn.inputMode = 'decimal';
  const portIn = el('input', 'padding:10px;border-radius:12px;border:1px solid #ffffff30;background:#ffffff10;color:#fff;' +
    'font-size:15px;direction:ltr;text-align:center;outline:none');
  portIn.placeholder = String(DEF_PORT);
  portIn.value = String(cfg().port);
  portIn.inputMode = 'numeric';
  const bGo = el('div', 'text-align:center;padding:12px;border-radius:14px;background:#34c759;font-weight:700;cursor:pointer', 'اتصل');
  const bFind = el('div', 'text-align:center;padding:9px;border-radius:10px;background:#ffffff1c;border:1px solid #ffffff33;cursor:pointer;font-size:13px', 'دوّر عليّ غرفة على الشبكة');
  bFind.addEventListener('click', () => { discoverAndJoin(); });
  joinBox.appendChild(ipIn); joinBox.appendChild(portIn); joinBox.appendChild(bGo); joinBox.appendChild(bFind);

  const status = el('div', 'font-size:13px;text-align:center;min-height:18px;opacity:.9', '');

  /* ---- اختيار الفريق قبل الاستضافة أو الدخول ---- */
  const teamBox = el('div', 'display:flex;flex-direction:column;gap:6px');
  teamBox.appendChild(el('div', 'font-size:12px;opacity:.75;text-align:center', 'فريقك'));
  const trow = el('div', 'display:flex;gap:8px');
  const bGreen = el('div', 'flex:1;text-align:center;padding:9px 4px;border-radius:12px;border:1px solid #ffffff44;font-size:13px;cursor:pointer', '🟢 الأخضر');
  const bRed = el('div', 'flex:1;text-align:center;padding:9px 4px;border-radius:12px;border:1px solid #ffffff44;font-size:13px;cursor:pointer', '🔴 الأحمر');
  trow.appendChild(bGreen); trow.appendChild(bRed);
  teamBox.appendChild(trow);

  /* ---- الصوت: القناة (فريق / الكل) + مايك الساحة ---- */
  const voiceBox = el('div', 'display:none;flex-direction:column;gap:8px;background:#ffffff0f;border:1px solid #ffffff26;border-radius:14px;padding:10px');
  voiceBox.appendChild(el('div', 'font-size:13px;opacity:.8;text-align:center', 'الصوت — تكلم في الساحة أو في الماتش'));
  const vrow = el('div', 'display:flex;gap:8px');
  const bTeam = el('div', 'flex:1;text-align:center;padding:9px 4px;border-radius:12px;border:1px solid #ffffff44;font-size:12px;cursor:pointer', 'الفريق');
  const bAll = el('div', 'flex:1;text-align:center;padding:9px 4px;border-radius:12px;border:1px solid #ffffff44;font-size:12px;cursor:pointer', 'الكل');
  const bPick = el('div', 'flex:1;text-align:center;padding:9px 4px;border-radius:12px;border:1px solid #ffffff44;font-size:12px;cursor:pointer', 'مختار');
  vrow.appendChild(bTeam); vrow.appendChild(bAll); vrow.appendChild(bPick);
  const pickBox = el('div', 'display:none;flex-direction:column;gap:6px;max-height:30vh;overflow-y:auto');
  const bMic = el('div', 'padding:11px;border-radius:12px;background:#d94020aa;font-weight:700;font-size:14px;cursor:pointer;user-select:none;touch-action:none;display:flex;align-items:center;justify-content:center;gap:8px');
  bMic.innerHTML = micSvg('all', 18) + '<span>اضغط تتكلم</span>';
  voiceBox.appendChild(vrow); voiceBox.appendChild(pickBox); voiceBox.appendChild(bMic);

  const list = el('div', 'display:flex;flex-direction:column;gap:6px');
  const closeB = el('div', 'text-align:center;padding:11px;border-radius:14px;background:#ffffff1c;border:1px solid #ffffff33;cursor:pointer', 'اقفل');

  card.appendChild(title); card.appendChild(sub); card.appendChild(row);
  card.appendChild(teamBox); card.appendChild(hostBox); card.appendChild(joinBox); card.appendChild(status);
  card.appendChild(voiceBox); card.appendChild(list); card.appendChild(closeB);
  panel.appendChild(card);

  /* ---- زرار «تكلم» (PTT) ---- */
  const ptt = el('div', 'position:fixed;left:2vmin;bottom:34vmin;width:15vmin;height:15vmin;border-radius:50%;' +
    'background:#ffffff1c;border:2px solid #ffffff55;color:#fff;display:none;align-items:center;justify-content:center;' +
    'font-size:3.4vmin;font-weight:700;pointer-events:auto;z-index:7;user-select:none;touch-action:none', 'تكلم');
  ptt.id = 'ptt';

  /* ---- زرار المايك الواحد: حالته ظاهرة، والضغط بيفتح القايمة ---- */
  const micBtn = el('div', 'position:fixed;left:0;top:100px;width:44px;height:44px;border-radius:12px;' +
    'background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.55);color:#fff;display:none;' +
    'align-items:center;justify-content:center;pointer-events:auto;z-index:8;user-select:none;' +
    'box-shadow:0 2px 8px #0006');
  micBtn.id = 'netmic';
  micBtn.setAttribute('data-hud', 'mic');
  try { window.addEventListener('resize', () => applyMicPos(false)); } catch (e) {}
  const micMenu = el('div', 'position:fixed;left:0;top:150px;width:126px;background:#0d0d0fdd;border:1px solid #ffffff33;' +
    'border-radius:14px;padding:6px;display:none;flex-direction:column;gap:4px;pointer-events:auto;z-index:9;' +
    'max-height:calc(100vh - 24px);overflow-y:auto');
  const micRows = {};
  for (const k of ['team', 'all', 'enemy', 'pick', 'off']) {
    const row = el('div', 'position:relative;padding:8px 10px;border-radius:10px;color:#fff;cursor:pointer;display:flex;' +
      'align-items:center;gap:9px;min-height:40px');
    row.setAttribute('data-mic', k);
    row.innerHTML = micSvg(k, 22) +
      '<span style="font-size:13px;white-space:nowrap">' + MIC_LABEL[k] + '</span>' +
      '<span class="tick" style="position:absolute;right:5px;top:2px;font-size:13px;font-weight:700;opacity:.95"></span>';
    row.addEventListener('click', () => chooseMic(k));
    micRows[k] = row;
    micMenu.appendChild(row);
  }

  root.appendChild(btn); root.appendChild(badge); root.appendChild(panel); root.appendChild(ptt);
  root.appendChild(micBtn); root.appendChild(micMenu);
  document.body.appendChild(root);

  S.ui = { root, btn, badge, panel, hostBox, hostAddr, hostIpLine, hostHint, copyBtn, timeBtns, joinBox, ipIn, portIn, bGo, status, list, ptt,
    voiceBox, bTeam, bAll, bPick, pickBox, bMic, teamBox, bGreen, bRed, micBtn, micMenu, micRows };

  bHost.addEventListener('click', () => hostRoom());
  bJoin.addEventListener('click', () => {
    const on = S.ui.joinBox.style.display === 'flex';
    S.ui.joinBox.style.display = on ? 'none' : 'flex';
    S.ui.hostBox.style.display = 'none';
    if (!on) { try { S.ui.ipIn.focus(); } catch (e) {} }
  });
  bGo.addEventListener('click', () => joinRoom(S.ui.ipIn.value.trim(), +(S.ui.portIn.value || DEF_PORT)));
  copyBtn.addEventListener('click', () => {
    const t = S.ip ? S.ip + ':' + S.port : '';
    try {
      if (navigator.clipboard && t) navigator.clipboard.writeText(t);
      else { const ta = el('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
      toast('اتنسخ: ' + t);
    } catch (e) { toast(t); }
  });
  closeB.addEventListener('click', () => togglePanel(false));
  micBtn.addEventListener('click', e => { e.stopPropagation(); openMicMenu(!S.micMenu); });
  bGreen.addEventListener('click', () => setTeamPick(0));
  bRed.addEventListener('click', () => setTeamPick(1));
  bTeam.addEventListener('click', () => setVoiceMode('team'));
  bAll.addEventListener('click', () => setVoiceMode('all'));
  bPick.addEventListener('click', () => setVoiceMode('pick'));
  const mdown = e => { e.preventDefault(); e.stopPropagation(); pttDown(); };
  const mup = e => { e.preventDefault(); e.stopPropagation(); pttUp(); };
  bMic.addEventListener('pointerdown', mdown);
  bMic.addEventListener('pointerup', mup);
  bMic.addEventListener('pointercancel', mup);
  bMic.addEventListener('pointerleave', mup);
  paintVoice(); paintTeam();

  /* PTT: ضغط مستمر */
  const down = e => { e.preventDefault(); e.stopPropagation(); pttDown(); };
  const up = e => { e.preventDefault(); e.stopPropagation(); pttUp(); };
  ptt.addEventListener('pointerdown', down);
  ptt.addEventListener('pointerup', up);
  ptt.addEventListener('pointercancel', up);
  ptt.addEventListener('pointerleave', up);
  ptt.addEventListener('contextmenu', e => e.preventDefault());
}

/* ============ الرجوع من الخلفية: الصوت يرجع لوحده من غير ما اللاعب يعمل حاجة ============ */
function onAppVisible() {
  if (!S.room) return;
  try { if (S.ear && S.ear.resume) S.ear.resume(); } catch (e) {}
  if (!S.micMuted) {
    try {
      ensureMicLazy();
      if (!S.mic.running) {
        S.mic.start().then(r => { if (r && r.ok) { S.micReady = true; } }).catch(() => {});
      } else if (S.mic.resume) {
        const ok = S.mic.resume();
        if (!ok) S.mic.start().then(r => { if (r && r.ok) S.micReady = true; }).catch(() => {});
      }
    } catch (e) {}
  }
  try { paintMic(); paintMyTeamColor(); updateBadge(); } catch (e) {}
}

try {
  document.addEventListener('visibilitychange', () => { if (!document.hidden) onAppVisible(); });
  window.addEventListener('focus', onAppVisible);
  window.addEventListener('pageshow', onAppVisible);
  window.addEventListener('maydan_resume', onAppVisible);   // التطبيق بيبعت الحدث ده من onResume
} catch (e) {}

/* ============ المايك: زرار واحد + قايمة — أيقونات SVG، مفيش كلام ولا إيموجي ============ */
/* أيقونة «الناس» بتاعة زرار اللوحة — SVG بدل الإيموجي (الإيموجي بيطلع مربع فاضي على أجهزة كتير) */
function peopleSvg(size) {
  const s = size || 20;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="9" cy="8" r="3.1"/><path d="M3.4 19.2c0-3.1 2.5-5.2 5.6-5.2s5.6 2.1 5.6 5.2"/>' +
    '<path d="M16.2 5.6a3 3 0 0 1 0 5.6"/><path d="M17.4 14.4c2 .6 3.4 2.4 3.4 4.8"/></svg>';
}
const MIC_VB = '0 0 24 26';
const MIC_LABEL = { team: 'فريقك', all: 'الجميع', enemy: 'الخصم', pick: 'مختار', off: 'مقفول' };

function micSvg(kind, size) {
  const sz = size || 22;
  const h = Math.round(sz * 26 / 24);
  const cap = '<rect x="9" y="2.4" width="6" height="11.6" rx="3" fill="currentColor"/>';
  const stand = '<path d="M5.2 11.2a6.8 6.8 0 0 0 13.6 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' +
    '<path d="M12 18v2.4M8.6 20.4h6.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>';
  let extra = '';
  if (kind === 'team') {
    extra = '<rect x="6.6" y="22.4" width="10.8" height="2.8" rx="1.4" fill="#5ee08a"/>';
  } else if (kind === 'all') {
    extra = '<path d="M17.4 9.4a4.6 4.6 0 0 1 0 6.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M20 7a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
  } else if (kind === 'enemy') {
    /* سهمين في اتجاهين متعاكسين = بكلم الناحية التانية */
    extra = '<path d="M17.6 8.4h4.2m0 0l-1.8-1.8m1.8 1.8l-1.8 1.8" fill="none" stroke="#ff9b6a" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M21.8 17.6h-4.2m0 0l1.8-1.8m-1.8 1.8l1.8 1.8" fill="none" stroke="#ff9b6a" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>';
  } else if (kind === 'pick') {
    extra = '<circle cx="19.2" cy="20.6" r="3.6" fill="none" stroke="#c9a6ff" stroke-width="1.9"/>' +
      '<circle cx="19.2" cy="20.6" r="1.4" fill="#c9a6ff"/>';
  } else if (kind === 'off') {
    extra = '<path d="M4.4 21L19.8 3.4" stroke="#ff5b46" stroke-width="2.8" stroke-linecap="round"/>';
  }
  return '<svg width="' + sz + '" height="' + h + '" viewBox="' + MIC_VB + '" aria-hidden="true">' + cap + stand + extra + '</svg>';
}

function micTint(kind) {
  if (kind === 'off') return { bg: 'rgba(120,24,14,.72)', bd: '#ff5b46' };
  if (kind === 'team') return { bg: 'rgba(18,74,38,.72)', bd: '#5ee08a' };
  if (kind === 'pick') return { bg: 'rgba(70,42,110,.72)', bd: '#c9a6ff' };
  if (kind === 'enemy') return { bg: 'rgba(90,44,16,.72)', bd: '#ff9b6a' };
  return { bg: 'rgba(0,0,0,.55)', bd: 'rgba(255,255,255,.55)' };
}

/* موضع الزرار محفوظ عشان يتسحب في وضع تعديل الـHUD */
function micPos() {
  try {
    const o = JSON.parse(localStorage.getItem('maydan_mic_pos') || 'null');
    if (o && isFinite(o.l) && isFinite(o.t)) return { l: +o.l, t: +o.t };
  } catch (e) {}
  const w = (typeof window !== 'undefined' && window.innerWidth) || 400;
  return { l: Math.max(6, w - 58), t: 100 };
}
function applyMicPos(force) {
  const u = S.ui;
  if (!u.micBtn) return;
  if (!force && S.micPosApplied) return;      // لو وضع الـHUD حرّك الزرار، منسحبش عليه
  const p = micPos();
  const top = Math.max(100, p.t);            // مش فوق شريط النتيجة/النص
  u.micBtn.style.left = p.l + 'px';
  u.micBtn.style.top = top + 'px';
  S.micPosApplied = true;
}

/* وكيل الـHUD يقدر يحدّد مكان الزرار من هنا (أو يكتب maydan_mic_pos) */
function placeMic(l, t) {
  try { localStorage.setItem('maydan_mic_pos', JSON.stringify({ l: +l || 0, t: +t || 0 })); } catch (e) {}
  S.micPosApplied = false;
  applyMicPos(true);
  try {
    const p = micPos();
    if (S.ui.micMenu) { S.ui.micMenu.style.left = p.l + 'px'; S.ui.micMenu.style.top = (p.t + 50) + 'px'; }
  } catch (e) {}
  return micPos();
}
/* اسم الوضع للتشخيص/اللوج بس — الزرار نفسه أيقونة */
function micLabel() { return micKind(); }

function micKind() {
  if (S.micMuted) return 'off';
  const m = S.voiceMode;
  return (m === 'all' || m === 'pick' || m === 'enemy') ? m : 'team';
}

function paintMic() {
  const u = S.ui;
  if (!u.micBtn) return;
  const show = !!S.room;
  u.micBtn.style.display = show ? 'flex' : 'none';
  const kind = micKind();
  u.micBtn.innerHTML = micSvg(kind, 22);
  const t = micTint(kind);
  u.micBtn.style.background = t.bg;
  u.micBtn.style.borderColor = t.bd;
  applyMicPos(false);
  try {
    const p = micPos();
    const top0 = Math.max(100, p.t);
    if (u.micMenu) {
      const w = 126, vw = (typeof window !== 'undefined' && window.innerWidth) || 400;
      const left = (p.l + w + 6 > vw) ? Math.max(4, p.l - w - 6) : p.l + 4;   // شمال الزرار لو مفيش مكان يمينه
      u.micMenu.style.left = left + 'px';
      const mh = (u.micMenu.offsetHeight || 250);
      const vh = (typeof window !== 'undefined' && window.innerHeight) || 800;
      u.micMenu.style.top = Math.max(8, Math.min((top0 + 50), vh - mh - 10)) + 'px';
    }
  } catch (e) {}
  if (!show) openMicMenu(false);
  if (u.micRows) {
    for (const k of Object.keys(u.micRows)) {
      const tick = u.micRows[k].querySelector ? u.micRows[k].querySelector('.tick') : null;
      if (tick) tick.textContent = (k === kind) ? '✓' : '';
      u.micRows[k].style.background = (k === kind) ? 'rgba(255,255,255,.14)' : 'transparent';
    }
  }
}

function openMicMenu(on) {
  S.micMenu = !!on && !!S.room;
  try {
    if (S.ui.micMenu) {
      S.ui.micMenu.style.display = S.micMenu ? 'flex' : 'none';
      if (S.micMenu) { try { paintMic(); } catch (e) {} }   // نعيد ضبط المكان بعد ما الارتفاع الحقيقي يبان
    }
  } catch (e) {}
}

function chooseMic(kind) {
  openMicMenu(false);
  if (kind === 'off') return micMute();
  S.micMuted = false;
  try { localStorage.setItem('maydan_mic_off', '0'); } catch (e) {}
  if (kind === 'pick') {
    setVoiceMode('pick');
    try { togglePanel(true); } catch (e) {}
    toast('اختار مين يسمعك من اللوحة');
  } else {
    setVoiceMode(kind === 'all' ? 'all' : (kind === 'enemy' ? 'enemy' : 'team'));
  }
  ensureMicLazy();
  paintMic(); updateBadge();
  return kind;
}

/* كتم كامل: بنقفل المسار نفسه (track.stop) مش بس بنخفيه */
function micMute() {
  try { if (S.mic) S.mic.stop(); } catch (e) {}
  S.micMuted = true;
  S.micReady = false;
  S.talking = false;
  try { localStorage.setItem('maydan_mic_off', '1'); } catch (e) {}
  try { if (S.ui.ptt) S.ui.ptt.style.display = 'none'; } catch (e) {}
  paintMic(); updateBadge();
  toast('المايك مقفول');
  return true;
}

function micUnmute() {
  S.micMuted = false;
  try { localStorage.setItem('maydan_mic_off', '0'); } catch (e) {}
  ensureMicLazy();
  try { if (S.ui.ptt && S.room) S.ui.ptt.style.display = 'flex'; } catch (e) {}
  paintMic(); updateBadge();
  return false;
}

/* اختيار الفريق: بيتحفظ، وبيتبعت للغرفة لو احنا فيها */
function setTeamPick(t) {
  S.teamPick = (t === 1 || t === 'red') ? 1 : 0;
  try { localStorage.setItem('maydan_net_team', S.teamPick === 1 ? 'red' : 'green'); } catch (e) {}
  try {
    if (S.room) {
      if (S.role === 'host' && S.room.setTeam) S.room.setTeam(S.teamPick);
      else if (S.room.setTeamChoice) S.room.setTeamChoice(S.teamPick);
    }
  } catch (e) {}
  paintTeam(); paintMyTeamColor(); updateBadge(); renderList();
  toast('فريقك: ' + teamName(S.teamPick));
  return S.teamPick;
}

function paintTeam() {
  const u = S.ui;
  if (!u.bGreen || !u.bRed) return;
  const on = 'flex:1;text-align:center;padding:9px 4px;border-radius:12px;font-size:13px;cursor:pointer;background:#0a84ff;border:1px solid #0a84ff';
  const off = 'flex:1;text-align:center;padding:9px 4px;border-radius:12px;font-size:13px;cursor:pointer;border:1px solid #ffffff44';
  u.bGreen.style.cssText = S.teamPick === 0 ? on : off;
  u.bRed.style.cssText = S.teamPick === 1 ? on : off;
}

/* لون فريقي على موديلي (لو أنا في وضع الشخص الثالث وباين) */
function paintMyTeamColor() {
  if (!S.room) return;
  let pm = null;
  try { pm = window.__PMODEL ? window.__PMODEL() : null; } catch (e) { pm = null; }
  if (!pm) return;
  const hex = TEAM_HEX[(S.room.team === 1) ? 1 : 0];
  if (pm.userData && pm.userData.__netTeam === hex) return;
  try { if (chars.setTeam) chars.setTeam(pm, hex); if (pm.userData) pm.userData.__netTeam = hex; } catch (e) {}
}

function setVoiceMode(m) {
  S.voiceMode = (m === 'all' || m === 'pick' || m === 'enemy') ? m : 'team';
  try { localStorage.setItem('maydan_voice_mode', S.voiceMode); } catch (e) {}
  applyVoicePref();
  paintVoice(); updateBadge();
  if (S.voiceMode === 'all') toast('الصوت: الكل');
  else if (S.voiceMode === 'enemy') toast('الصوت: الخصم بس');
  else if (S.voiceMode === 'pick') {
    toast(S.voicePicks.length ? 'الصوت: ' + AD(S.voicePicks.length) + ' مختار' : 'اختار مين يسمعك من القايمة');
  } else toast('الصوت: الفريق بس');
  return S.voiceMode;
}

/* بنقول للغرفة وضعنا وقايمة المختارين — الفلترة بتحصل على المضيف */
function applyVoicePref() {
  try {
    if (S.room && S.room.setMode) S.room.setMode(S.voiceMode === 'enemy' ? 'enemy' : S.voiceMode, S.voicePicks);
  } catch (e) {}
}

/* تعليم/إلغاء لاعب في قايمة «مختار» */
function togglePick(id) {
  const i = S.voicePicks.indexOf(id);
  if (i >= 0) S.voicePicks.splice(i, 1);
  else S.voicePicks.push(id);
  savePickNames();
  if (S.voiceMode !== 'pick') S.voiceMode = 'pick';
  try { localStorage.setItem('maydan_voice_mode', S.voiceMode); } catch (e) {}
  applyVoicePref();
  paintVoice(); updateBadge();
  return S.voicePicks.slice();
}

/* بنحفظ الاختيار بالأسماء عشان يرجع لو دخلت غرفة فيها نفس الناس */
function savePickNames() {
  try {
    const names = [];
    for (const p of ((S.room && S.room.players && S.room.players()) || [])) {
      if (p.id === S.myId) continue;
      if (S.voicePicks.indexOf(p.id) >= 0) names.push(p.name);
    }
    localStorage.setItem('maydan_voice_picks', JSON.stringify(names));
  } catch (e) {}
}

function restorePicks(players) {
  if (S.picksRestored) return;
  S.picksRestored = true;
  if (S.voiceMode !== 'pick' || S.voicePicks.length) return;
  let names = [];
  try { names = JSON.parse(localStorage.getItem('maydan_voice_picks') || '[]') || []; } catch (e) { names = []; }
  if (!names.length) return;
  const ids = [];
  for (const p of players || []) {
    if (p.id === S.myId) continue;
    if (names.indexOf(p.name) >= 0 && ids.indexOf(p.id) < 0) ids.push(p.id);
  }
  if (ids.length) { S.voicePicks = ids; applyVoicePref(); }
}

function paintVoice() {
  const u = S.ui;
  if (!u.bTeam || !u.bAll) return;
  const on = 'flex:1;text-align:center;padding:9px 4px;border-radius:12px;font-size:12px;cursor:pointer;background:#0a84ff;border:1px solid #0a84ff';
  const off = 'flex:1;text-align:center;padding:9px 4px;border-radius:12px;font-size:12px;cursor:pointer;border:1px solid #ffffff44';
  u.bTeam.style.cssText = S.voiceMode === 'team' ? on : off;
  u.bAll.style.cssText = S.voiceMode === 'all' ? on : off;
  if (u.bPick) u.bPick.style.cssText = S.voiceMode === 'pick' ? on : off;
  paintPicks();
}

/* قايمة «مين يسمعك» — أسماء اللاعبين اللي في الغرفة */
function paintPicks() {
  const u = S.ui;
  if (!u.pickBox) return;
  if (S.voiceMode !== 'pick') { u.pickBox.style.display = 'none'; return; }
  u.pickBox.style.display = 'flex';
  const players = (S.room && S.room.players && S.room.players()) || [];
  restorePicks(players);
  const others = players.filter(p => p.id !== S.myId);
  u.pickBox.innerHTML = '';
  const hint = el('div', 'font-size:12px;opacity:.75;text-align:center', others.length
    ? 'علّم على اللي عايزهم يسمعوك (' + AD(S.voicePicks.length) + '/' + AD(others.length) + ')'
    : 'مفيش حد في الغرفة لسه — صوتك مش هيوصل لحد');
  u.pickBox.appendChild(hint);
  for (const p of others) {
    const on = S.voicePicks.indexOf(p.id) >= 0;
    const row = el('div', 'display:flex;align-items:center;justify-content:space-between;padding:9px 10px;border-radius:12px;cursor:pointer;' +
      (on ? 'background:#0a84ff33;border:1px solid #0a84ff' : 'background:#ffffff10;border:1px solid #ffffff26'));
    const nm = el('span', 'font-size:14px;display:flex;align-items:center;gap:6px');
    nm.appendChild(el('span', '', (p.name || 'لاعب')));
    nm.appendChild(el('span', 'font-size:11px;opacity:.55;direction:ltr', '#' + AD((p.id | 0) + 1)));
    row.appendChild(nm);
    row.appendChild(el('span', 'font-size:15px', on ? '✅' : '⬜'));
    row.addEventListener('click', () => { togglePick(p.id); paintPicks(); });
    u.pickBox.appendChild(row);
  }
}

function toast(m) {
  try { hudToast(m); return; } catch (e) {}
  try { const h = get('hud'); if (h && h.toast) return h.toast(m); } catch (e) {}
}

function togglePanel(on) {
  const p = S.ui.panel;
  if (!p) return;
  const show = on == null ? p.style.display !== 'flex' : !!on;
  p.style.display = show ? 'flex' : 'none';
  if (show) { renderList(); setStatus(''); }
}

function setStatus(msg, bad) {
  if (!S.ui.status) return;
  S.ui.status.textContent = msg || '';
  S.ui.status.style.color = bad ? '#ff7a6a' : '#ffffff';
}

function renderList() {
  const L = S.ui.list;
  if (!L) return;
  L.textContent = '';
  if (!S.room) return;
  const ps = S.room.players ? S.room.players() : [];
  const head = el('div', 'font-size:13px;opacity:.75;margin-top:4px',
    'اللاعبين: ' + AD(ps.length) + ' من ' + AD(S.max));
  L.appendChild(head);
  for (const p of ps) {
    const mine = (S.role === 'host' && p.id === 0) || (S.role === 'client' && p.id === S.myId);
    const r = el('div', 'display:flex;justify-content:space-between;padding:8px 12px;border-radius:10px;' +
      'background:#ffffff10;font-size:14px');
    const nm = el('span', 'display:flex;align-items:center;gap:7px');
    nm.appendChild(el('span', 'width:9px;height:9px;border-radius:50%;background:' + TEAM_ACCENT[p.team === 1 ? 1 : 0]));
    nm.appendChild(el('span', '', (mine ? 'أنت — ' : '') + (p.name || 'لاعب')));
    r.appendChild(nm);
    const mark = el('span', 'opacity:.6');
    if (mine) mark.innerHTML = micSvg('all', 15);
    r.appendChild(mark);
    L.appendChild(r);
  }
}

function updateBadge() {
  const b = S.ui.badge;
  if (!b) return;
  if (!S.room) { b.style.display = 'none'; S.lastBadge = ''; return; }
  b.style.display = 'block';
  const mic = S.micMuted ? 'المايك مقفول' : (S.talking ? 'يتكلم' : (S.micReady ? 'جاهز' : 'استنى'));
  const ch = S.voiceMode === 'all' ? 'الكل'
    : (S.voiceMode === 'pick' ? AD(S.voicePicks.length) + ' مختار'
      : (S.voiceMode === 'enemy' ? 'الخصم' : 'الفريق'));
  const myTeam = (S.room && S.room.team === 1) ? 1 : 0;
  const txt = (S.role === 'host' ? 'غرفة ' : '') + AD(S.count) + '/' + AD(S.max) + ' · ' + AD(S.time || 30) + 'د · ' + mic + ' · ' + ch;
  b.style.borderColor = myTeam === 1 ? '#ff6a4a' : '#66d07a';   // لون الفريق على إطار الشارة
  if (txt !== S.lastBadge) { b.textContent = txt; S.lastBadge = txt; }
}

/* ================================================================== */
/* الاستضافة والدخول                                                   */
/* ================================================================== */
async function hostRoom(opts) {
  const o = opts || {};
  if (S.room) return { err: 'busy' };
  buildUI();
  const useLoop = !!o.loop || (!hasNative() && typeof BroadcastChannel !== 'undefined');
  const bridge = useLoop ? loopBridge('host', o.room || S.roomName) : autoBridge('host', { room: o.room });
  if (!bridge) { setStatus('مفيش ناقل اتصال على الجهاز ده', true); return { err: 'no-bridge' }; }
  const room = createHost({
    bridge, max: Math.min(MAX_HARD, cfg().max | 0 || 10), name: myName(), team: S.teamPick,
    char: charIndex(), room: o.room || S.roomName, map: o.map || currentMap(), mode: currentMode(),
    time: S.time | 0 || 30, onEvent: onRoomEvent,
  });
  const r = await room.start(o.port || cfg().port || DEF_PORT);
  if (!r || r.err || !r.port) {
    setStatus('مش قادر أفتح البورت. جرّب رقم تاني.', true);
    try { bridge.close(); } catch (e) {}
    return { err: (r && r.err) || 'listen' };
  }
  S.room = room; S.role = 'host'; S.bridge = bridge; S.port = r.port; S.myId = 0;
  try { if (bridge.announce) bridge.announce(S.port); } catch (e) {}
  S.max = room.max; S.count = room.count(); S.joinedAt = Date.now();
  S.ip = (bridge.ip && bridge.ip()) || '127.0.0.1';
  S.code = codeFromIp(S.ip) || '4321';     // رمز الغرفة من عنوان المضيف (آخر أوكتيتين)
  S.voicePicks = []; S.picksRestored = false;   // اختيار جديد لكل غرفة (بيرجع من الأسماء لو محفوظ)
  startOwnLoop();
  showHostBox();
  enterMatch();
  return { ok: true, port: S.port, ip: S.ip };
}

async function joinRoom(ip, port, opts) {
  const o = opts || {};
  if (S.room) return { err: 'busy' };
  buildUI();
  if (!ip) { setStatus('اكتب رمز الغرفة اللي المضيف قاله (٤ أرقام)', true); return { err: 'no-ip' }; }
  const useLoop = !!o.loop || (!hasNative() && typeof BroadcastChannel !== 'undefined');
  const bridge = useLoop ? loopBridge('client', o.room || S.roomName) : autoBridge('client', { room: o.room });
  if (!bridge) { setStatus('مفيش ناقل اتصال على الجهاز ده', true); return { err: 'no-bridge' }; }
  /* لو اللي اتكتب ٤ أرقام يبقى رمز غرفة: نبني العنوان من رمز المضيف + أول أوكتيتين من عنواننا */
  if (/^\d{4}$/.test(String(ip).trim())) {
    const mine = (bridge.ip && bridge.ip()) || '';
    const real = ipFromCode(ip, mine);
    if (!real) { setStatus('مش عارف أطلع عنوان الغرفة من الرمز ده. جرّب تكتب العنوان كامل.', true); try { bridge.close(); } catch (e) {} return { err: 'bad-code' }; }
    ip = real;
  }
  const room = createClient({ bridge, onEvent: onRoomEvent });
  S.room = room; S.role = 'client'; S.bridge = bridge; S.port = port | 0 || DEF_PORT;
  S.joinedAt = Date.now();
  setStatus('بجرّب أتصل بـ ' + ip + ':' + S.port + ' …');
  const r = await room.connect(ip, S.port, { name: myName(), char: charIndex(), team: S.teamPick });
  if (!r || r.err) {
    setStatus('مش لاقي الجهاز. اتأكد إنكم على نفس الهوت سبوت والرقم صح.', true);
    S.room = null; S.role = null; S.bridge = null;
    try { bridge.close(); } catch (e) {}
    return { err: (r && r.err) || 'connect' };
  }
  saveCfg({ port: S.port });
  S.voicePicks = []; S.picksRestored = false;
  applyVoicePref();          // وضع الصوت + المختارين بيتقالوا للغرفة أول ما ندخل
  startOwnLoop();
  enterMatch();
  return { ok: true };
}

/* وقت الماتش: الزرار المختار بيبان ملوّن */
function paintTime() {
  const t = S.ui.timeBtns; if (!t) return;
  const cur = (S.room && S.room.time) || S.time || 30;
  for (const k of Object.keys(t)) {
    const on = (+k === +cur);
    t[k].style.background = on ? 'rgba(255,255,255,.28)' : 'transparent';
    t[k].style.borderColor = on ? '#ffffffaa' : '#ffffff44';
  }
}

/* الاكتشاف التلقائي: بندوّر على غرفة على الشبكة وندخل عليها لو لقيناها */
async function discoverAndJoin() {
  if (!hasNative()) { setStatus('الدوران التلقائي على الموبايل بس — هنا اكتب الرمز.', true); return { err: 'no-native' }; }
  const b = autoBridge('client', {});
  if (!b || !b.discover) { setStatus('الاكتشاف مش متاح', true); return { err: 'no-disc' }; }
  setStatus('بدوّر على غرفة على الشبكة… (١٥ ثانية)');
  b.discover();
  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 500));
    const f = (b.found && b.found()) || '';
    if (f) {
      const parts = String(f).split('|');
      const ip = parts[0], port = parseInt(parts[1], 10) || DEF_PORT;
      try { b.close(); } catch (e) {}
      setStatus('لقيت غرفة على ' + ip);
      return joinRoom(ip, port);
    }
  }
  try { b.close(); } catch (e) {}
  setStatus('مفيش غرفة ردّت. اكتب الرمز أو العنوان.', true);
  return { err: 'none' };
}

function showHostBox() {
  const u = S.ui;
  if (!u.hostAddr) return;
  u.hostBox.style.display = 'flex';
  u.joinBox.style.display = 'none';
  u.hostAddr.textContent = S.code || S.ip;
  try { paintTime(); } catch (e) {}
  if (u.hostIpLine) u.hostIpLine.textContent = S.ip + ':' + S.port;
  const loop = S.bridge && S.bridge.kind === 'loop';
  if (u.hostHint) u.hostHint.textContent = loop
    ? 'وضع التجربة على المتصفح (نفس الجهاز). على الموبايل هيظهر عنوان الهوت سبوت زي 192.168.43.1'
    : 'قول الرمز لأصحابك — نفس الهوت سبوت أو نفس الواي فاي، من غير نت.';
}

function leaveRoom(silent) {
  try { if (S.bridge && S.bridge.stopAnnounce) S.bridge.stopAnnounce(); } catch (e) {}
  try { if (S.room) S.room.close(); } catch (e) {}
  try { if (S.bridge) S.bridge.close(); } catch (e) {}
  S.room = null; S.role = null; S.bridge = null; S.myId = -1; S.count = 1; S.ip = '';
  S.voicePicks = []; S.picksRestored = false;
  for (const id of [...S.remotes.keys()]) dropAvatar(id);
  S.remotes.clear();
  S.talking = false;
  try { if (S.mic) S.mic.setTalking(false); } catch (e) {}
  if (S.ui.ptt) S.ui.ptt.style.display = 'none';
  paintMic(); openMicMenu(false);
  updateBadge(); renderList();
  restoreBots();
  try { window.dispatchEvent(new Event('charselect_change')); } catch (e) {}   // يرجّع موديلي للونه الأصلي
  if (!silent) toast('خرجت من الغرفة');
}

/* البوتات: بتتقفل في الماتش الجماعي وترجع زي ما كانت لما تخرج */
function killBots() {
  try {
    if (S.botsBefore != null) return;
    const T = window.__T;
    const n = (T && T.bots && T.bots.length) ? T.bots.length : 0;
    S.botsBefore = n;
    if (T && T.setBots) T.setBots(0, 0);
  } catch (e) {}
}
function restoreBots() {
  try {
    const T = window.__T;
    if (S.botsBefore == null || !T || !T.setBots) return;
    const n = S.botsBefore; S.botsBefore = null;
    if (n > 0) T.setBots(n, 0);
  } catch (e) {}
}

function enterMatch() {
  killBots();
  applyVoicePref();
  try { if (S.ui.voiceBox) S.ui.voiceBox.style.display = 'flex'; paintVoice(); } catch (e) {}
  try {
    paintMic();
    if (S.ui.ptt) S.ui.ptt.style.display = S.micMuted ? 'none' : 'flex';
    if (!S.micMuted) ensureMicLazy();
  } catch (e) {}
  S.count = S.room ? S.room.count() : 1;
  if (S.ui.ptt) S.ui.ptt.style.display = 'flex';
  if (S.ui.panel) S.ui.panel.style.display = 'none';
  updateBadge(); renderList();
  // مزامنة الخريطة والوضع: العميل ياخد خريطة الهوست ووضعه (٩٣٨)
  try {
    const map = S.room && S.room.map;
    if (map && window.__T && window.__T.loadMap && map !== currentMap()) {
      window.__T.loadMap(map).then(() => {}).catch(() => {});
    }
  } catch (e) {}
  try {
    const gm = S.room && S.room.gameMode;
    const M = window.__MODES || get('modes');
    if (gm && M && typeof M.setConfig === 'function') {
      const st = M.state && M.state();
      if (!st || st.mode !== gm) M.setConfig({ mode: gm });
    }
  } catch (e) {}
  ensureMicLazy();
}

function currentMode() {
  try { const m = get('modes'); const st = m && m.state && m.state(); return (st && st.mode) || 'classic'; }
  catch (e) { return 'classic'; }
}

function currentMap() {
  try { const m = get('modes'); const st = m && m.state && m.state(); return (st && st.map) || 'map_classic_falcon'; }
  catch (e) { return 'map_classic_falcon'; }
}

function charIndex() {
  try { return Math.max(0, Math.min(63, (get('charselect').selectedIndex() | 0))); } catch (e) { return 0; }
}

function onRoomEvent(ev) {
  if (!ev) return;
  switch (ev.type) {
    case 'time':
      S.time = ev.time | 0 || 30;
      updateBadge(); paintTime();
      break;
    case 'welcome':
      S.myId = ev.id | 0; S.max = ev.max || S.max;
      if (ev.time) S.time = ev.time | 0;
      S.statsMap.set(S.myId, { kills: S.myKills, deaths: S.myDeaths, name: myName(), team: 0 });
      S.count = (S.room && S.room.count()) || 1;
      setStatus('اتصلت. مستني باقي اللاعبين.');
      enterMatch();
      break;
    case 'join':
      S.count = ev.count || S.count;
      /* اللاعب الجديد بيبدأ بـ٠/٠ عشان يظهر في القايمة من أول لحظة */
      if (!S.statsMap.has(ev.id | 0)) S.statsMap.set(ev.id | 0, { kills: 0, deaths: 0, name: ev.name || 'لاعب', team: 0 });
      setStatus('دخل ' + (ev.name || 'لاعب') + ' (' + AD(S.count) + ')');
      renderList(); updateBadge();
      if (S.voiceMode === 'pick') paintPicks();     // قايمة «مين يسمعك» بتتحدّث مع كل داخل
      break;
    case 'leave':
      S.count = ev.count || 1;
      dropAvatar(ev.id | 0);
      renderList(); updateBadge();
      if (S.voiceMode === 'pick') {
        const i = S.voicePicks.indexOf(ev.id | 0);
        if (i >= 0) { S.voicePicks.splice(i, 1); applyVoicePref(); }   // اللي خرج بيتشال من الاختيار
        paintPicks();
      }
      break;
    case 'open': case 'snap': case 'pong': break;
    case 'closed':
      toast('الاتصال اتقطع');
      leaveRoom(true);
      break;
    case 'err':
      if (ev.code === 'full') { setStatus('الغرفة كاملة (' + AD(S.max) + ')', true); toast('الغرفة كاملة'); leaveRoom(true); }
      else if (ev.code === 'listen') setStatus('مش قادر أفتح البورت', true);
      else setStatus('خطأ في الشبكة: ' + ev.code, true);
      break;
    case 'team': {
      dropAvatar(ev.id | 0);          // اللون بيتغيّر → نعيد بناء الموديل واللافتة
      renderList(); updateBadge(); paintMyTeamColor();
      break;
    }
    case 'fire': remoteFire(ev); break;
    /* عدّادات لاعب: اللي مات هو اللي بيعلن، والرسالة بتحمل مين قتله
       consumed by: modes.netStats → scoreboard/شاشة النتيجة */
    case 'stats': applyStats(ev); break;
    case 'hit': if (ev.from !== S.myId) applyIncomingHit(ev); break;
    case 'voice':
      S.voiceRx = (S.voiceRx || 0) + 1;
      if (ev.id !== S.myId) {
        // الهوست بيوزّع بالفعل (فريق/كل/مختار)؛ الفلتر ده احتياط لو الصوت جه من غير تصنيف
        const myTeam = (S.room && S.room.team != null) ? S.room.team : 0;
        const sameTeam = ev.tm == null || ev.tm === myTeam;
        const allowed = (S.voiceMode === 'team') ? sameTeam : true;
        if (allowed) {
          try { S.voiceIn++; if (S.ear) S.ear.play(ev.id | 0, ev.b); } catch (e) {}
        }
      }
      break;
    case 'chat': toast((nameOf(ev.id)) + ': ' + ev.m); break;
    default: break;
  }
}

function nameOf(id) {
  try {
    const ps = S.room && S.room.players ? S.room.players() : [];
    const p = ps.find(x => x.id === id);
    return p ? p.name : 'لاعب';
  } catch (e) { return 'لاعب'; }
}

/* ================================================================== */
/* اللاعبين التانيين: موديل + اسم + تنعيم                              */
/* ================================================================== */
function makeTag(name, team) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 256, 64);
  g.font = 'bold 30px Cairo, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = 'rgba(0,0,0,.55)';
  const w = Math.min(240, g.measureText(name).width + 26);
  g.fillRect((256 - w) / 2, 12, w, 40);
  g.fillStyle = '#ffffff';
  g.fillText(name, 128, 33);
  g.fillStyle = TEAM_ACCENT[team === 1 ? 1 : 0];
  g.fillRect((256 - w) / 2, 46, w, 6);
  const tex = new THREE.CanvasTexture(c);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(1.7, 0.42, 1);
  return sp;
}

function ensureAvatar(p) {
  const ctx = S.ctx;
  if (!ctx || !ctx.scene) return null;
  let r = S.remotes.get(p.id);
  if (r && r.g) return r;
  if (!chars.ready || !chars.ready()) return null;
  let g = null;
  S.avTried = (S.avTried || 0) + 1;
  try { g = chars.make(p.char | 0, { height: 1.75 }); } catch (e) { S.makeErr = String((e && e.message) || e); g = null; }
  if (!g) { if (!S.makeErr) S.makeErr = 'make-null'; return null; }
  try { chars.forget(g); } catch (e) {}          // إحنا اللي بنحرّكه ونختار الكليب
  /* لون الفريق: عشان اللي بيشوفك يعرف انت أحمر ولا أخضر */
  try { if (chars.setTeam) chars.setTeam(g, TEAM_HEX[p.team === 1 ? 1 : 0]); } catch (e) {}
  g.position.set(p.x || 0, (p.y || 1.7) - 1.7, p.z || 0);
  ctx.scene.add(g);
  const tag = makeTag(p.name || 'لاعب', p.team === 1 ? 1 : 0);
  ctx.scene.add(tag);
  r = { g, tag, tgt: { x: p.x || 0, y: p.y || 1.7, z: p.z || 0, yaw: p.yaw || 0 }, anim: 'idle', dead: false, hp: 100, name: p.name, team: p.team === 1 ? 1 : 0 };
  S.remotes.set(p.id, r);
  return r;
}

function dropAvatar(id) {
  const r = S.remotes.get(id);
  if (!r) return;
  try { if (r.g && r.g.parent) r.g.parent.remove(r.g); } catch (e) {}
  try { if (r.tag && r.tag.parent) r.tag.parent.remove(r.tag); } catch (e) {}
  try { if (r.tag && r.tag.material) { r.tag.material.map && r.tag.material.map.dispose(); r.tag.material.dispose(); } } catch (e) {}
  S.remotes.delete(id);
}

function animFor(p, speed) {
  if (p.dead) return 'death';
  if (p.crouch) return speed > 0.4 ? 'crouch_walk' : 'crouch_idle';
  if (p.ads) return 'aim';
  if (speed > 3.4) return 'run';
  if (speed > 0.4) return 'walk';
  return 'aim';       // واقف وماسك سلاح زي اللاعب نفسه
}

function updateAvatars(dt) {
  const ctx = S.ctx;
  if (!ctx) return;
  const ps = (S.room && S.room.players) ? S.room.players() : [];
  const seen = new Set();
  for (const p of ps) {
    if (p.id === S.myId || (S.role === 'host' && p.id === 0)) continue;
    seen.add(p.id);
    const r = ensureAvatar(p);
    if (!r || !r.g) continue;
    const k = 1 - Math.exp(-12 * dt);
    const prevX = r.g.position.x, prevZ = r.g.position.z;
    r.tgt.x = p.x; r.tgt.y = p.y; r.tgt.z = p.z; r.tgt.yaw = p.yaw;
    r.g.position.x += (r.tgt.x - r.g.position.x) * k;
    r.g.position.z += (r.tgt.z - r.g.position.z) * k;
    r.g.position.y += ((r.tgt.y - 1.7) - r.g.position.y) * k;
    // دوران ناعم
    let dy = (r.tgt.yaw + Math.PI) - r.g.rotation.y;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    r.g.rotation.y += dy * Math.min(1, dt * 10);
    const spd = Math.hypot(r.g.position.x - prevX, r.g.position.z - prevZ) / Math.max(dt, 1e-3);
    const want = animFor(p, spd);
    const rig = r.g.userData && r.g.userData.rig;
    if (rig) {
      if (rig.actions[want] && rig.cur !== want) { try { r.g.userData.play(want, 0.15); } catch (e) {} }
      try { rig.mixer.update(dt); } catch (e) {}
    }
    r.dead = !!p.dead;
    r.hp = p.hp;
    // الاسم فوق الراس
    if (r.tag) {
      const d2 = Math.hypot(r.g.position.x - ctx.P.x, r.g.position.z - ctx.P.z);
      r.tag.visible = d2 < 45;
      r.tag.position.set(r.g.position.x, r.g.position.y + 2.05, r.g.position.z);
    }
    // قريب أوي: نخفي الموديل لو بعيد جدًا (أداء)
    const far = Math.hypot(r.g.position.x - ctx.P.x, r.g.position.z - ctx.P.z) > 140;
    r.g.visible = !far;
  }
  for (const id of [...S.remotes.keys()]) if (!seen.has(id)) dropAvatar(id);
}

/* ================================================================== */
/* الطلقات والإصابات                                                    */
/* ================================================================== */
const _ray = new THREE.Raycaster();
const _v0 = new THREE.Vector3(), _v1 = new THREE.Vector3();

function onLocalShot(d) {
  if (!S.room || !d) return;
  try {
    const o = d.origin, dir = d.dir;
    if (!o || !dir) return;
    // بعت الطلقة للباقي (شكل الرصاصة وصوتها عندهم)
    S.room.sendFire(d.weapon || '', [r2(o.x), r2(o.y), r2(o.z)], [r3(dir.x), r3(dir.y), r3(dir.z)]);
    // إصابة لاعب؟
    const groups = [];
    for (const r of S.remotes.values()) if (r.g && !r.dead) groups.push(r.g);
    if (!groups.length) return;
    _v0.set(o.x, o.y, o.z); _v1.set(dir.x, dir.y, dir.z).normalize();
    _ray.set(_v0, _v1);
    _ray.far = 400;
    const hits = _ray.intersectObjects(groups, true);
    if (!hits.length) return;
    const h = hits[0];
    let who = null;
    for (const [id, r] of S.remotes) {
      let p = h.object;
      while (p) { if (p === r.g) { who = id; break; } p = p.parent; }
      if (who != null) break;
    }
    if (who == null) return;
    if (d.hit && d.hit.distance && d.hit.distance < h.distance) return;   // الحيطة أقرب
    const w = WEAPONS[d.weapon] || { dmg: 30 };
    const feetY = (S.remotes.get(who).g.position.y) + 1.7;
    const head = h.point.y > feetY - 0.25;
    const dmg = Math.max(1, Math.round(w.dmg * (head ? (w.hs || 2) : 1)));
    S.room.sendHit(who, dmg, head);
    S.hits++;
    try { const hh = get('hud'); if (hh && hh.hitmarker) hh.hitmarker(); } catch (e) {}
    try { af.hit(); } catch (e) {}
  } catch (e) { /* الطلقة مبتكسرش اللعبة */ }
}

const r2 = v => Math.round((+v || 0) * 100) / 100;
const r3 = v => Math.round((+v || 0) * 1000) / 1000;

function remoteFire(ev) {
  if (!ev || !ev.o || !ev.d) return;
  try {
    const o = new THREE.Vector3(ev.o[0], ev.o[1], ev.o[2]);
    const d = new THREE.Vector3(ev.d[0], ev.d[1], ev.d[2]).normalize();
    const ctx = S.ctx;
    const near = ctx ? Math.hypot(o.x - ctx.P.x, o.z - ctx.P.z) < 70 : true;
    if (near) {
      try { emit(EV.SHOT, { origin: o, dir: d, weapon: ev.w, hit: null, remote: true }); } catch (e) {}
      try { af.shot(ev.w || 'm416'); } catch (e) {}
    }
  } catch (e) {}
}

function applyIncomingHit(ev) {
  const dmg = Math.max(0, Math.min(200, ev.dm | 0));
  if (!dmg) return;
  try { damagePlayer(dmg); } catch (e) {}
  S.lastHitFrom = ev.from | 0;
  /* متّ؟ ده «موت» مش «قتلة» — بنعلنه للغرفة عشان عدّادي وعدّاد اللي قتلني يزيدوا عند الكل */
  try {
    const P = S.ctx && S.ctx.P;
    if (P && P.hp <= 0 && !S.wasDead) {
      S.wasDead = true;
      S.myDeaths++;
      statsPush(S.myKills, S.myDeaths, S.lastHitFrom);
    }
  } catch (e) {}
}

/* ================================================================== */
/* عدّادات القتل/الموت بين اللاعبين                                    */
/* consumed by: modes.js (netStats) — الأرقام بتظهر في الـscoreboard    */
/* وشاشة النتيجة زي أي لاعب تاني                                       */
/* ================================================================== */
function applyStats(ev) {
  if (!ev) return;
  const id = ev.id | 0;
  const prev = S.statsMap.get(id) || { kills: 0, deaths: 0, name: nameOf(id), team: 0 };
  const st = {
    kills: Math.max(0, ev.kills | 0), deaths: Math.max(0, ev.deaths | 0),
    name: ev.name || prev.name, team: ev.team === 1 ? 1 : 0
  };
  S.statsMap.set(id, st);
  /* اللي قتلني أنا → قتلته زادت عندي كمان (كل الأجهزة بتحسب نفس الرقم) */
  const by = ev.by == null ? -1 : (ev.by | 0);
  if (by >= 0 && by === S.myId && st.deaths > prev.deaths) {
    S.myKills++;
    statsPush(S.myKills, S.myDeaths, -1);
  }
  statsFlush();
}

function statsPush(kills, deaths, by) {
  if (!S.room || typeof S.room.sendStats !== 'function') return;
  try { S.room.sendStats(kills, deaths, by); } catch (e) {}
}

function statsFlush() {
  const M = get('modes');
  if (!M || typeof M.netStats !== 'function') return;
  for (const [id, st] of S.statsMap) {
    try { M.netStats(id, st); } catch (e) {}
  }
}

/* ================================================================== */
/* الميكروفون                                                          */
/* ================================================================== */
function ensureMicLazy() {
  if (S.mic) return S.mic;
  S.ear = createEar();
  S.mic = createMic({
    onFrame: bytes => {
      if (!S.room) return;
      try {
        S.room.sendVoice(b64enc(bytes));
        S.voiceOut++;
      } catch (e) {}
    },
    onLevel: l => { S.level = l; },
    onState: st => {
      S.micErr = st === 'on' ? '' : st;
      if (st === 'on') { S.micReady = true; toast('الميكروفون شغال'); }
      if (st === 'denied') toast('محتاج إذن الميكروفون');
      if (st === 'unsupported') toast('الجهاز مش بيدعم الميكروفون هنا');
    },
  });
  return S.mic;
}

async function pttDown() {
  if (!S.room) return;
  if (S.micMuted) { toast('المايك مقفول — افتحه من الزرار'); return; }
  ensureMicLazy();
  if (!S.mic.running) {
    const r = await S.mic.start();
    if (!r || !r.ok) { S.micReady = false; return; }
  }
  S.micReady = true;
  S.mic.setTalking(true);
  S.talking = true;
  try { if (S.ui.ptt) S.ui.ptt.style.background = '#d94020aa'; } catch (e) {}
  updateBadge();
}
function pttUp() {
  S.talking = false;
  try { if (S.mic) S.mic.setTalking(false); } catch (e) {}
  try { if (S.ui.ptt) S.ui.ptt.style.background = '#ffffff1c'; } catch (e) {}
  updateBadge();
}

/* ================================================================== */
/* الوحدة                                                              */
/* ================================================================== */
function localState() {
  const P = S.ctx && S.ctx.P;
  if (!P) return null;
  const spd = Math.hypot(P.x - S.px, P.z - S.pz) / 0.016;
  S.px = P.x; S.pz = P.z;
  const a = animFor({ dead: P.dead, crouch: P.crouch, ads: P.ads }, Math.min(spd, 12));
  return { x: P.x, y: P.y, z: P.z, yaw: P.yaw, pitch: P.pitch, anim: a, hp: P.hp, dead: !!P.dead };
}

let _ownLoop = 0;
/* لوب خاص بالغرفة: بيشتغل من نفس النسخة اللي فتحت الغرفة، مش معتمد على
   updateAll. اتأكدنا إن الغرفة بتتقدّم حتى لو الوحدة اتسجلت متأخر. */
function startOwnLoop() {
  if (_ownLoop) return;
  _ownLoop = setInterval(() => { try { update(1 / 30); } catch (e) { S.lastErr = String((e && e.message) || e); } }, 33);
}

let _lastTick = 0;
let _lastTeamPaint = 0;
function update(dt) {
  if (!S.room) return;
  /* رجعت أحيا؟ نجهّز العدّاد لموتة جديدة */
  try { const P = S.ctx && S.ctx.P; if (P && P.hp > 0 && S.wasDead) { S.wasDead = false; S.lastHitFrom = -1; } } catch (e) {}
  const t = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  if (t - _lastTick < 6) return;          // نفس الفريم: متشتغلش مرتين
  _lastTick = t;
  S.upd = (S.upd || 0) + 1;
  try {
    const st = localState();
    if (st) S.room.setLocal(st);
    S.room.update(dt);
    updateAvatars(dt);
    S.count = S.room.count ? S.room.count() : S.count;
    updateBadge();
    if (t - _lastTeamPaint > 800) { _lastTeamPaint = t; paintMyTeamColor(); }   // موديلي ممكن يتعمل متأخر (شخص ثالث)
    // الميكروفون المفتوح (اختياري): يبعت طول ما فيه اتصال
    if (S.openMic && S.mic && !S.mic.running) { /* يتفتح من اللوحة */ }
  } catch (e) { S.lastErr = String((e && e.message) || e); }
}

function init(ctx) {
  S.ctx = ctx || {};
  try {
    buildUI();
    on(EV.SHOT, onLocalShot);
    // اختصارات: V مشغولة بالإيد — بنستخدم F للتكلم بالضغط على الكيبورد (للتجربة على المتصفح)
    try {
      addEventListener('keydown', e => { if (e.code === 'KeyT' && S.room && !S.talking) pttDown(); });
      addEventListener('keyup', e => { if (e.code === 'KeyT' && S.talking) pttUp(); });
    } catch (e) {}
    S.ready = true;
    // لوب خاص بالوحدة: مش معتمد على updateAll عشان اللعب الجماعي يشتغل
    // حتى لو وحدة تانية وقعت في نص الفريم.
    try {
      const self = () => {
        try { update(1 / 60); } catch (e) { S.lastErr = String((e && e.message) || e); }
        requestAnimationFrame(self);
      };
      requestAnimationFrame(self);
    } catch (e) {}
    autoFromQuery();
  } catch (e) { console.warn('[netplay] init', e); }
}

/* وضع التجربة: ?net=loop&role=host  /  ?net=loop&role=client&room=xxx */
function autoFromQuery() {
  let q = null;
  try { q = new URLSearchParams(location.search); } catch (e) { q = null; }
  if (!q || !q.get('net')) return;
  const room = q.get('room') || 'demo';
  const role = q.get('role') || 'host';
  const go = () => {
    if (S.autoDone) return;
    S.autoDone = true;
    if (role === 'host') hostRoom({ loop: true, room });
    else joinRoom(q.get('ip') || '127.0.0.1', +(q.get('port') || DEF_PORT), { loop: true, room });
  };
  // نستنى الشخصيات واللعبة تخلص تحميل
  let tries = 0;
  const iv = setInterval(() => {
    tries++;
    const ok = (() => { try { return window.__BOOT && window.__BOOT().map; } catch (e) { return false; } })();
    if (ok || tries > 120) { clearInterval(iv); go(); }
  }, 250);
}

register('netplay', {
  init,
  update,
});

/* واجهة للاختبار الآلي وللتشخيص */
try {
  window.__NET = {
    host: (o) => hostRoom(o || {}),
    join: (ip, port, o) => joinRoom(ip, port, o || {}),
    leave: () => leaveRoom(),
    state: () => ({
      role: S.role, myId: S.myId, count: S.count, max: S.max, ip: S.ip, port: S.port,
      talking: S.talking, micReady: S.micReady, micErr: S.micErr, voiceIn: S.voiceIn, voiceRx: S.voiceRx || 0,
      voiceMode: S.voiceMode, myId: S.myId,
      voiceOut: S.voiceOut, hits: S.hits, level: S.level || 0, bridge: S.bridge && S.bridge.kind,
      players: S.room && S.room.players ? S.room.players() : [],
      remotes: [...S.remotes.keys()],
    }),
    remotes: () => [...S.remotes.entries()].map(([id, r]) => ({
      id, team: r.team | 0, x: +(r.g ? r.g.position.x : 0).toFixed(2), z: +(r.g ? r.g.position.z : 0).toFixed(2),
      visible: !!(r.g && r.g.visible), anim: r.g && r.g.userData && r.g.userData.rig ? r.g.userData.rig.cur : null,
      name: r.name,
    })),
    talk: (on) => (on ? pttDown() : pttUp()),
    voiceMode: (m) => (m ? setVoiceMode(m) : S.voiceMode),
    picks: (ids) => (ids ? togglePick(ids | 0) : S.voicePicks.slice()),
    setPicks: (ids) => { S.voicePicks = (ids || []).map(x => x | 0); applyVoicePref(); paintVoice(); updateBadge(); return S.voicePicks.slice(); },
    team: () => (S.room && S.room.team != null ? S.room.team : 0),
    myName: () => myName(),
    teamPick: (t) => (t == null ? S.teamPick : setTeamPick(t)),
    mic: (k) => (k ? chooseMic(k) : (S.micMuted ? 'off' : S.voiceMode)),
    micState: () => ({
      muted: S.micMuted, mode: S.voiceMode, running: !!(S.mic && S.mic.running),
      tracks: (S.mic && S.mic.trackStates) ? S.mic.trackStates() : [],
      frames: (S.mic && S.mic.stats) ? S.mic.stats().frames : 0,
      kind: micKind(), ptt: !!(S.ui.ptt && S.ui.ptt.style.display !== 'none'),
      hud: !!(S.ui.micBtn && S.ui.micBtn.getAttribute('data-hud') === 'mic'),
    }),
    micMenu: (on) => (openMicMenu(on === undefined ? !S.micMenu : on), S.micMenu),
    micPlace: (l, t) => placeMic(l, t),
    resume: () => { onAppVisible(); return { mic: S.mic ? !!S.mic.running : false, ear: S.ear ? S.ear.state() : 'none' }; },
    discover: () => discoverAndJoin(),
    micNode: () => S.ui.micBtn || null,
    roomStats: () => (S.room && S.room.stats ? S.room.stats() : null),
    earPeek: (b64) => (S.ear ? S.ear.peek(b64) : 0),
    /* ٩٥٠ (طلب علي): مفتاح كتم السماع — كان فيه ear.state() بس، فزرار السماعة مكانش بيكتم حاجة.
       ear('off') = كتم كل صوت اللاعبين الواصل · ear('on') = فتح · من غير باراميتر = الحالة. */
    ear: (k) => {
      if (!S.ear) return k === 'off' ? 'none' : { muted: false, state: 'none' };
      if (k === 'off') { S.ear.setMuted(true); return { muted: true, state: S.ear.state() }; }
      if (k === 'on') { S.ear.setMuted(false); return { muted: false, state: S.ear.state() }; }
      return { muted: !!S.ear.muted, state: S.ear.state(), played: S.ear.stats ? S.ear.stats().played : 0 };
    },
    /* لون شريط الفريق المرسوم فعلاً في لافتة اللاعب (تشخيص) */
    tagPx: (id) => {
      const r = S.remotes.get(id | 0);
      const cv = r && r.tag && r.tag.material && r.tag.material.map && r.tag.material.map.image;
      if (!cv || !cv.getContext) return '';
      try {
        const d = cv.getContext('2d').getImageData(Math.round(cv.width / 2), 49, 1, 1).data;
        return '#' + [d[0], d[1], d[2]].map(v => v.toString(16).padStart(2, '0')).join('');
      } catch (e) { return ''; }
    },
    debug: () => ({
      charsReady: (() => { try { return !!chars.ready(); } catch (e) { return 'e'; } })(),
      hasCtx: !!S.ctx, hasScene: !!(S.ctx && S.ctx.scene), sceneKids: S.ctx && S.ctx.scene ? S.ctx.scene.children.length : -1,
      room: !!S.room, role: S.role, myId: S.myId, nPlayers: S.room && S.room.players ? S.room.players().length : -1,
      lastErr: S.lastErr || '', upd: S.upd || 0, avTried: S.avTried || 0, makeErr: S.makeErr || '',
    }),
    ui: () => S.ui,
    panel: (on) => togglePanel(on),
  };
} catch (e) {}

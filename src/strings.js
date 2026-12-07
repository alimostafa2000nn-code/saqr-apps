// strings.js — كل نصوص الواجهة من ملف واحد. المصدر: strings_ar.json (فرع mod-strings).
import RAW from '../www/assets/i18n/strings_ar.json' with { type: 'json' };
const S = RAW || {};
const missing = new Set();
export function t(key, vars) {
  let s = S[key];
  if (s == null) { missing.add(key); return key; }
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(String(vars[k]));
  return s;
}
export function has(key) { return S[key] != null; }
export function missingKeys() { return [...missing]; }
export const STRINGS = S;

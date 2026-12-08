// ٩٣٨: «بيجري ولا بيهرول؟» — بعد ما سرعات الحركة اتغيرت Shift بقى هرولة (٤٫٨) والجري ٦٫٠،
// فقراءة keys.Shift كانت بتقلب أصوات الخطو (صوت جري وانت بتهرول، وصوت هرولة وانت بتجري).
// المصدر الصح: P.sprint (١ لما السرعة ≥ ٩٥٪ من الجري). لو النسخة اللي شغالة مالهاش sprint،
// بنقرا السرعة الفعلية P.v. keys.Shift فاضل احتياطي أخير للنسخ القديمة بس.
export const RUN_SPEED = 5.2;    // بين الهرولة ٤٫٨ والجري ٦٫٠
export const SPRINT_ON = 0.5;    // P.sprint بيتقرا كعلم: ≥ ٠٫٥ = جري

export function isRunning(P, keys) {
  if (P && typeof P.sprint === 'number' && isFinite(P.sprint)) return P.sprint >= SPRINT_ON;
  const v = P && (typeof P.v === 'number' ? P.v
    : (P.v && typeof P.v.z === 'number' ? Math.hypot(P.v.x || 0, P.v.z || 0) : null));
  if (typeof v === 'number' && isFinite(v)) return v >= RUN_SPEED;
  return !!(keys && (keys.ShiftLeft || keys.ShiftRight));
}

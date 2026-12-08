// أيقونات SVG inline — ممنوع أي إيموجي/جليف في الواجهة (خطوط أندرويد بترسمها مربع فاضي)
const sv = (w, body, extra) => '<svg viewBox="0 0 24 24" width="' + w + '" height="' + w + '"'
  + (extra ? ' style="' + extra + '"' : '') + ' aria-hidden="true">' + body + '</svg>';

export const coin = sv('1em', '<circle cx="12" cy="12" r="9" fill="#ffd34d" stroke="#c99a1a" stroke-width="1.6"/>'
  + '<path d="M12 6.6v10.8M9.4 9.1h4a2 2 0 0 1 0 4h-2.8a2 2 0 0 0 0 4h4.2" stroke="#7a5a00" stroke-width="1.7" fill="none" stroke-linecap="round"/>',
  'vertical-align:-.14em');

export const bag = sv('1em', '<path d="M5 8.5h14l-1.2 11.2a1.6 1.6 0 0 1-1.6 1.4H7.8a1.6 1.6 0 0 1-1.6-1.4Z" fill="#fff" opacity=".92"/>'
  + '<path d="M9 8.5V6.2A3 3 0 0 1 15 6.2v2.3" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
  'vertical-align:-.14em');

export const swords = sv('100%', '<path d="M4 4h3.2L17 13.8l-1.6 1.6L4 6.2Z" fill="#fff"/><path d="M20 4h-3.2L7 13.8l1.6 1.6L20 6.2Z" fill="#fff" opacity=".85"/>'
  + '<path d="M6.2 17.4l2.6-2.6M17.8 17.4l-2.6-2.6" stroke="#fff" stroke-width="2" stroke-linecap="round"/>');

export const heart = sv('1em', '<path d="M12 20.3 4.6 13a4.6 4.6 0 1 1 7.4-5.3A4.6 4.6 0 1 1 19.4 13Z" fill="#fff"/>',
  'vertical-align:-.14em');

// أيقونات أسلحة بسيطة (شكل، مش صورة) — بتستخدم في خانات السلاح
export const rifle = sv('100%', '<path d="M2 11.4h15.2l2.6-1.1 1.4.9-2.1 1.5-1.2.5-2.4 2.2h-2.1l1.1-2.2H8.9l-1.9 3.4H5l1.2-3.4H2z" fill="#fff"/>'
  + '<path d="M9.6 14.6h3.4l-.5 2.1h-2.4z" fill="#fff" opacity=".85"/>');
export const pistol = sv('100%', '<path d="M6.6 8.8h11.2v2.6h-2.2l-.7 2.6h-2.2l-.4-2.6H9.4l-1.4 4.6H5.4l1.2-4.6H6.6z" fill="#fff"/>');

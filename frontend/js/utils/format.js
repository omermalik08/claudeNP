// Small presentation-only helpers (no business logic).
export const fmtK = (v) => '$' + Math.round(v / 1e3) + 'K';
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

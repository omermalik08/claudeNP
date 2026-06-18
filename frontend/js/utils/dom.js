// Tiny DOM helpers (no framework).
export const $ = (id) => document.getElementById(id);
export const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));
export const on = (el, ev, fn) => el && el.addEventListener(ev, fn);

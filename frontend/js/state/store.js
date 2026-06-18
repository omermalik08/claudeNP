// Minimal app state: the selected range label and the last-loaded payloads.
// Components read from here; main.js writes to it after each API load.
const state = { rangeLabel: 'Current pay period', data: {} };
const listeners = new Set();

export const store = {
  get: () => state,
  setRange(label) { state.rangeLabel = label; emit(); },
  setData(key, value) { state.data[key] = value; emit(); },
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
};
function emit() { listeners.forEach((fn) => fn(state)); }

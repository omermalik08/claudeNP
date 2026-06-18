# Insights — Provider Operations Intelligence

Production-organized version of the single-file dashboard prototype. Same
design, same sections, same behavior — the code is now split into a **front
end** (UI) and a **back end** (business logic + data), connected by a mock API
layer you can swap for the real one.

## Run it

This app uses native ES modules, so it must be served over **http** (opening
`index.html` from `file://` will not work — browsers block module loading
there). No build step, no install.

```bash
# from this folder, pick either:
npx serve .
# or
python3 -m http.server 8000
```

Then open the URL it prints (e.g. http://localhost:8000).

## How it's organized

```
index.html                     thin shell — markup only, no logic
assets/logo.png                brand mark
frontend/
  styles/  tokens.css          design tokens (colors, fonts)
           styles.css          layout + components (ported 1:1 from prototype)
           ui-states.css       loading / empty / error states
  js/
    main.js                    bootstrap: load data, render, wire events
    api/client.js              THE swap point — mock today, HTTP later
    state/store.js             selected range + cached payloads
    components/                one file per UI piece (ticker, hero, matrix, …)
    utils/                     formatting + DOM helpers
backend/                       portable to Node/Python as-is (pure, no DOM)
  config/  scoring.config.js   weights, targets, curves, grade + band scales
           cptRates.config.js  SNF E/M rate table + county locality factors
  services/ scoring | revenue | validation   the auditable business logic
  data/                        mock datasets (shape = real API responses)
  api/mockApi.js               assembles UI-ready payloads from the services
```

## The two seams

1. **Front end ⇄ back end:** the UI never computes a score, color, or dollar.
   It renders whatever `backend/api/mockApi.js` returns. All math lives in
   `backend/services/*` and is driven by `backend/config/*` — change a weight
   or target in one place and nothing else moves.

2. **Mock ⇄ live:** `frontend/js/api/client.js` has a single `USE_MOCK` flag.
   Flip it to `false`, set `API_BASE`, and every call becomes a `fetch()` to
   the real endpoint. The payload shapes are identical, so the UI is untouched.

See **HANDOFF-INTEGRATION.md** for connecting the real Tebra, Paychex, census,
schedule, and billing/claims feeds.

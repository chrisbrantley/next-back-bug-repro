# Next.js dev-mode bug: Back navigation after `notFound()` detaches the previous page

Minimal reproduction for an issue where the previous page becomes non-interactive after navigating to a route that calls `notFound()` and then pressing the browser Back button. **Dev mode only.** Production (`next build && next start`) is unaffected.

## Versions

- `next@16.2.4` (also reproduces on `16.3.0-canary.10` with a different symptom — see below)
- `react@19.2.4`, `react-dom@19.2.4`
- App Router
- Turbopack (default in Next 16)
- Reproduced in Chrome (latest stable)

## Repro

```bash
bun install
bun dev
```

Open http://localhost:3000.

1. Click the "Click me to test interactivity" button. It increments. Baseline confirmed.
2. Click the link "Go to /trigger?fail=1". The server component calls `notFound()` and the not-found page renders with HTTP 404.
3. Press the browser **Back** button.
4. Click the interactivity button again.

## Expected

The previous page restores cleanly. The interactivity button still works.

## Actual

### On `next@16.2.4` (stable)

The DOM of the home page restores from disk cache and looks correct, but the React tree is detached: clicking the button does nothing, no event handlers fire, and React DevTools shows components with mangled minified internal names (e.g. `ew`, `c8`, `eS`) that don't highlight DOM elements on hover. No console error. The page is silently broken until a manual hard reload.

### On `next@16.3.0-canary.10`

Same flow throws `Uncaught Error: Connection closed` (twice — StrictMode pair) and Next.js then auto-reloads the document. Final state is interactive. Canary recovers gracefully where stable silently breaks; the underlying state mismatch appears identical.

## Diagnostics

- **`Cache-Control: no-store, must-revalidate`** added via `next.config.ts` `headers()` on the document and `_next/static/chunks/*` responses (verified in Network tab). The bug **still reproduces** — Chrome's Back-navigation disk-cache reuse appears to ignore `no-store` here.
- **DevTools "Disable cache"** consistently makes the bug go away. This is the only fix found short of a hard reload.
- **bfcache:** the page is *not* bfcache-eligible (HMR WebSocket disqualifies it; confirmed via Application > Back/forward cache > "Test back/forward cache" — "Pages with WebSocket cannot enter back/forward cache"). The bug occurs on a normal Back-restoration, not via bfcache thaw.
- **Production build (`next build && next start`)** is unaffected.

## Files

```
app/
  layout.tsx                ← bare <html><body>{children}</body></html>
  page.tsx                  ← link to /trigger?fail=1 + InteractivityTest island
  InteractivityTest.tsx     ← "use client" useState button (the interactivity probe)
  trigger/page.tsx          ← server component, calls notFound() if fail=1
  not-found.tsx             ← static "404" page
```

No external dependencies beyond Next/React.

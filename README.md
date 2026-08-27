# IBVAP — Intelligent Border Video Analytics Platform

A frontend command-console UI for a software-defined border surveillance
platform: it turns existing CCTV feeds into an analytics dashboard with
live camera monitoring, a tactical map, a face/plate watchlist, and a
full alert log — built with **React 19 + TypeScript + Vite**.

This is a UI prototype: all camera feeds, alerts, and watchlist data are
mocked in `src/data/mockData.ts` so the interface can be explored and
demoed without a live video pipeline behind it. Swap that file for real
API calls to wire it up to an actual analytics backend.

## Screens

- **Grid** (`/`) — live camera grid with per-camera status, active
  analytics modes (human tracking, ANPR, virtual fence, etc.), and a
  real-time alert feed panel.
- **Map** (`/map`) — tactical overview with camera positions plotted
  along the border line, a radar-style sweep, and a sector breakdown.
- **Watch** (`/watchlist`) — searchable face/plate watchlist with recent
  match results.
- **Alerts** (`/alerts`) — full event log, filterable by severity.

## Getting started

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # type-check and produce a production build in dist/
npm run preview   # preview the production build locally
```

Requires Node.js 18+.

## Project structure

```
src/
  components/
    layout/       nav rail, top status ribbon
    dashboard/     camera grid, camera tile, alert feed
    map/           tactical map (signature visualization)
    watchlist/     watchlist search + match results
    alerts/        full event log table
  pages/           one page per route, composed from the components above
  data/            mock data — replace with real API integration
  types/           shared TypeScript types
  styles/          design tokens and global styles
```

## Design notes

The visual language is a dark operations-console aesthetic (deliberately,
not decoratively dark — real security operations centers run dark to cut
glare on video walls and keep alert colors legible). Three semantic
accent colors carry meaning throughout: moss green for nominal status,
amber for warnings, crimson for critical events. Data-heavy values
(camera IDs, timestamps, plate numbers) are set in a monospace face to
read as instrument readouts rather than prose.

## Next steps

- Replace `src/data/mockData.ts` with real API/WebSocket calls to your
  analytics backend.
- Wire the camera tiles to actual video (HLS/WebRTC players) in place of
  the stylized feed placeholder.
- Add authentication and role-based views for different command levels.

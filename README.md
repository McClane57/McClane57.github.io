# grishchenko.org

Static personal site, served by GitHub Pages. Plain HTML + JS; only the 3D scene on Home has a build step.

## Edit content
- `research.js` — papers, talks, teaching
- `index.html` — layout and page copy (home, three stories, CV)
- `site.js` — views, motion, loading of the 3D scene

## The 3D scene on Home
The portrait's sunglass lenses open into three rooms. The page is complete without it: without script, WebGL or with data saver on, the same text comes with still pictures; with reduced motion there is no flight.
- Source: `tools/lens/lens.js` (camera, portals) and `tools/lens/worlds.js` (rooms). Build: `cd tools/lens && npm i && npm run build`, then commit `assets/lens/lens.js`.
- `tools/lens/make_cards.py` draws the three cards into `index.html`.
- `assets/lens/me-*.webp`, `aisle.webp`, `gym.webp` and the three stills are AI-generated from a portrait; they are not photographs of real events.

## Deploy
Push to `master`. GitHub Pages serves the root. `.nojekyll` keeps Jekyll from touching anything.
`/files/` and `/img/` are inherited from the previous (Hugo) site and stay in place — slides and thesis PDFs are linked from Research.

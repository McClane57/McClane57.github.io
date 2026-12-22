# grishchenko.org

Static personal site, served by GitHub Pages. Plain HTML + JS; only the 3D scene on Home has a build step.

## Edit content
- `research.js` — papers, talks, teaching
- `index.html` — layout and page copy (home, three stories, CV)
- `site.js` — views, motion, loading of the 3D scene

## The 3D scene on Home
The portrait's sunglass lenses open into three rooms. The page is complete without it: without script, WebGL or with data saver on, the same text comes with still pictures; with reduced motion there is no flight.
- Source: `tools/lens/lens.js` (camera, portals, the glass), `tools/lens/portrait.js` (the portrait in depth: a relief of the head, the glitch strips as slices on springs, dust, the sun), `tools/lens/worlds.js` (rooms), `tools/lens/city.js` (the board city of the engineer: traffic, shadows, the N+1 round), `tools/lens/async.js` and `gnome.js` (the researcher's run and its riders), `tools/lens/light.js` (one evening sun and shade for the portrait and all rooms), `tools/lens/gym.js` (the gym story: he trains, he coaches, he writes the app; its extra frames load after the scene is up), `tools/lens/rig.js` (one skeleton per lift that moves the drawn layers) and `tools/lens/flow.js` (generated: small shifts that line up the outlines of neighbouring drawings). Build: `cd tools/lens && npm i && npm run build`, then commit `assets/lens/lens.js`. The build hashes the pictures, so build after changing one. `assets/lens/engineer.webp` is the room at `POSE`: redraw it when that moment changes.
- Quality is one ladder for the whole site (`STEPS` in `lens.js`): when frames come late it lowers the resolution step by step, and from the second step every room draws plainer (`lite`). The part of the canvas under a story is not drawn. What the first picture needs is compiled first, the rest after it; a direct link to a story starts with its room.
- At rest the canvas is the still picture, point for point, with reduced motion too; the motion fades in after it is up. Then the sunglasses stay black with one room as a faint reflection in both, and open on a card, on a lens or in flight (`look` in `lens.js`); a room behind the glass is never brighter than the skin beside it.
- Every room has one event and then calm: datacenter 2 goes dark and the taxis take the new road (`OUT`, `WAKE`, `GO` in `city.js`; the helmet is tipped when the first of them is in); the last rider arrives and a ring of light runs up all six tracks (`MET` in `worlds.js`); the bar sticks and the whole gym holds its breath (`HUSH` in `gym.js`). On a phone the camera follows the riders. After a minute without input Home stops drawing until the pointer moves; on Research and CV nothing is drawn.
- `tools/lens/make_relief.py` makes `portrait-m.webp` (who is in front) and `portrait-z.webp` (depth, hair, beard) from the portrait; run it again only if the portrait changes, and check `ROWS` and `LOOSE` in `portrait.js` then.
- `tools/lens/make_engineer.py` cuts `tools/lens/engineer-drawing.webp` into `me-engineer.webp` (the body, with the cloth behind the free arm painted in) and `me-engineer-arm.webp`, and draws one clean ink line round both. The arm bends as one piece in the vertex shader (`ARM` in `city.js`); keep the raised elbow inside the picture on a phone when changing the pose or the camera.
- `tools/lens/make_cards.py` draws the three cards into `index.html`, each with one small moment in CSS keyframes; `site.js` starts it on hover, on focus, when the lens with that room is pointed at, and once by itself on a touch screen.
- `assets/lens/me-*.webp`, `gym.webp`, the `gym-*.webp` frames and the three stills are AI-generated drawings, the main figure from a portrait; they do not show real events, and the athlete in the coaching scene is invented. `gym-icon.webp` and `gym-app.webp` are the PowerliftME icon and a screen of the app.

## Fonts
Self-hosted in `assets/fonts/`, declared at the top of the `<style>` block in `index.html`; no page asks Google Fonts for anything.
- The woff2 files are the ones Google Fonts serves, unmodified: Archivo v25, Oswald v57 and Caveat v23 (variable, one file for all weights), Space Mono v17 (one file per weight). All are under the SIL Open Font License; the texts are next to the files.
- Only the subsets the copy needs are here: Latin for every family, Latin Extended for Archivo (`č`) and Space Mono 400 (`ℓ`). Other scripts and Space Mono italic fall back to system fonts or a synthetic slant; add a file if the copy starts to need one.

## Deploy
Push to `master`. GitHub Pages serves the root. `.nojekyll` keeps Jekyll from touching anything.
`/files/` and `/img/` are inherited from the previous (Hugo) site and stay in place — slides and thesis PDFs are linked from Research.

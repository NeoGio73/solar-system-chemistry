# CLAUDE.md — Ocean Worlds (solar-system-chemistry)

Read this at the start of every session, before changing any code.

## Rules that hold throughout

1. **No science in `src/`.** Every number, unit and sentence of science comes from `data/worlds.json`
   (value, unit, source, url, status). A new value gets a real source; never invent one. Settings made for
   the simulation have status `model` and a `note` saying why.
2. **All interface text in `data/strings.en.json`**, so the tool can be translated. Keep `{placeholders}`.
3. **Units on every number shown.** No bare numbers in the interface.
4. **Not to scale, always said.** The "Not to scale" tag stays on every 3D view; cutaway layers are not
   given thicknesses.
5. **The author's name lives only in `data/config.json`.** `?review=1` (or `"review": true`) hides it for
   double-blind review.
6. **No student data.** No analytics, no network calls. `localStorage` holds the graphics choice only.
7. **Opens from a folder.** `app.js` is a classic script (esbuild `iife`) with the data inside, so a
   double-clicked `index.html` works. The surface maps are classic scripts too (`maps/`). Do not switch to ES
   modules, `fetch()` of data, or CDN links.
8. **Accessibility.** Everything works by keyboard with a visible focus ring; the Text view tab describes
   the 3D view; colour is never the only signal (salt-rich grains are diamonds, salt-poor grains are round);
   honour `prefers-reduced-motion`.
9. **Graphics tiers** (Ultra, High, Medium, Low) are one table in `src/engine.js`. Text and numbers are identical
   in all tiers. The start-screen check follows the owner's Daughter game (CHM1025 repository).
10. **Before every commit:** `npm run build`, `python3 tools/check.py`, and `python3 test/browser.py`.
    Commit `app.js` (and `acids/acids.js`, `acids/prelab/prelab.js`) with the change.
11. **Git:** author name `NeoGio73`, email as in the owner's other repositories. Keep the co-author and
    session lines at the end of each commit message. Do not change repository settings or enable hosting.

## three.js

Pinned at 0.187.0 (r187) in `package.json`. Check the installed source in `node_modules/three/` before
using an API from memory. Stay on `WebGLRenderer` (not WebGPU/TSL). Use `THREE.Timer`, not `THREE.Clock`.
After any change, the browser test must show no three.js warnings at any tier.

## Where things are

- `src/main.js`: start screen, graphics check, worlds, view controls, panel, dialogs, the close-up button on the cut
  face and its camera flight.
- `src/closeup.js`: the 2D close-ups of boundaries inside a moon (Enceladus: the seafloor and the crack where the spray starts; Europa: the ice–ocean
  boundary). Each close-up is one entry in the `ZOOMS` table in `main.js`, with its own button on the cut face. Words in `zoom` and
  `explain.<world>.<boundary>` of `strings.en.json`; every close-up lists its evidence as measured, inferred or not known yet.
- `src/enceladus.js`, `src/europa.js`: the two scenes. `src/common.js`: star field, surface maps drawn at
  start, giant planets, layered moon and cutaway, labels. `src/engine.js`: renderer, bloom, tiers.
- `data/`: `worlds.json` (science), `strings.en.json` (text), `config.json` (title, author, links).
- "About this value" boxes: `src/explain.js` (pictures drawn as SVG from the data, and the layout). Their words
  and formulas are in the `explain` section of `strings.en.json`; formulas are TeX with `[[path]]` for values,
  made into HTML with KaTeX by `tools/build.mjs`. Worked results live in `worlds.json` (`worked`, status
  `calculated`, with a `formula` that `tools/check.py` recomputes); numbers chosen for examples live in
  `examples` (status `model`). Dimensional analysis is always written out in full, units cancelled with `\cancel`.
- Sound: `src/sound.js`. Off at the start and never stored. Mood sound (drone, spray hiss, field hum) is made
  with Web Audio and is labelled as mood; real recordings (Cassini, Juno) are in `sounds/sounds.js`, built by
  `python3 tools/sounds.py <folder of downloaded files>`, and play only from the Listen card.
- `maps/maps-<tier>.js`: the NASA and USGS surface maps as data: URLs, one classic script per tier (Low uses
  Medium), loaded the first time a tier is used. Built by `python3 tools/maps.py <folder of downloaded images>`;
  the list of images and every change made to them is at the top of that script. Credits: THIRD-PARTY-NOTICES.md.
- Lesson 2, Acid Clouds and Alkaline Oceans (branch `lesson2-data` until it is shared): `acids/index.html` runs
  `acids/acids.js`, built from `src/acids.js` (start screen, four worlds, panel with Data, pH ladder, numbered
  Procedure and Text view; `?level=organic`, never stored). Scenes: `src/planets.js` (Venus with the cloud-deck
  cutaway, Mars with the Phoenix site, Earth) and `src/enceladus.js`. The ladder is `src/ladder.js`. The pre-lab is
  `acids/prelab/index.html` with `acids/prelab/prelab.js` from `src/prelab.js` and its own light style sheet, laid
  out like the owner's CHM1020 pre-labs. Words in `acids` of `strings.en.json`; maps in `maps/acids-<tier>.js`,
  built by `python3 tools/maps_acids.py <downloads> <lesson 1 images>`. Lesson 1 must stay unchanged while
  astroEDU reviews it.
- During the astroEDU review of lesson 1, `main` carries lesson 2 (`acids/acids.js`, `acids/prelab/prelab.js`) and
  lesson 3 (`redox/`, `maps/redox-*.js`) as built on the `lesson3` branch, whose sources (`src/shell.js` and the
  rest) are not on `main` yet. So `npm run build` on `main` would put back the older lesson 2: after building on
  `main` (for example, for a change astroEDU asks for in lesson 1), restore them with
  `git checkout lesson3 -- acids/acids.js acids/prelab/prelab.js` before committing. This ends when `lesson3` is
  merged into `main` after the review.

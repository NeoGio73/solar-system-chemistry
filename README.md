# Ocean Worlds: the chemistry of the solar system

<a href="https://neogio73.github.io/solar-system-chemistry/"><img src="images/enceladus-spray.jpg" alt="Enceladus in the 3D view, with the spray of ice grains rising from its south pole and Saturn behind; tagged Not to scale." width="100%"></a>

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25504594.svg)](https://doi.org/10.5281/zenodo.25504594)

Four free browser lessons that teach chemistry on other worlds with real mission data. Each is the material
for an astroEDU activity (ages 16–19, secondary and first-year university chemistry), and all four share this
one tool. Start at the landing page: <https://neogio73.github.io/solar-system-chemistry/>.

| Lesson | Chemistry | Worlds | Folder |
| --- | --- | --- | --- |
| 1. Salty Oceans Under Ice | Solutions: molarity, conductivity, solubility, dilution, freezing point | Enceladus, Europa | `salt/` |
| 2. Acid Clouds and Alkaline Oceans | Acids and bases: pH, neutralization, metals with acids | Venus, Mars, Earth, Enceladus | `acids/` |
| 3. Rust, Peroxide and Hydrogen | Oxidation and reduction: oxidation numbers, electron transfer | Mars, Europa, Io, Titan | `redox/` |
| 4. Fingerprints in the Light | Light and atomic spectra: photon energy, electron configurations, line spectra | Sun, Io, Europa, Jupiter, Titan | `light/` |

Each lesson has a pre-lab (`<folder>/prelab/`), a numbered procedure whose step numbers turn green as each step
is done, "About this value" boxes with a picture and full dimensional analysis, and close-ups at the scale of
atoms that list their evidence as measured, inferred or not known yet. Lessons 2 and 3 add an organic level
(`?level=organic`); lesson 4 adds a General chemistry level (`?level=general`).

### Lesson 1 in more detail

- **Enceladus, "Salt in the spray":** the spray of vapor and ice grains from the south-polar cracks,
  Cassini's results on the salt in the grains, practice readings to sample near the vents and in the E ring,
  and a cutaway of the ice shell, ocean and rocky core, on Cassini's color map of the moon.
- **Europa, "An ocean that conducts":** Jupiter's magnetic field sweeping past Europa, the field a
  conducting salty ocean makes in response (switch the inside between ocean and solid ice), a conductivity
  check (pure water, ice, salt water), and the sodium chloride Hubble found in young chaos terrain.
- **Close-ups inside the moons:** with the cutaway open, buttons on the cut face fly in to three boundaries,
  drawn at the scale of molecules: Enceladus's seafloor (silica grains and hydrogen from hot water and rock),
  the crack where Enceladus's spray starts (evaporation, salt-rich and salt-poor grains), and Europa's
  ice–ocean boundary (salt pushed out of freezing ice into brine). Each lists its evidence as measured,
  inferred or not known yet, and works a solutions problem with full dimensional analysis.

<p>
<a href="https://neogio73.github.io/solar-system-chemistry/"><img src="images/enceladus-cutaway.jpg" alt="Cutaway of Enceladus showing the ice shell, salty ocean and rocky core, with the two close-up buttons on the cut face." width="32%"></a>
<a href="https://neogio73.github.io/solar-system-chemistry/"><img src="images/seafloor-closeup.jpg" alt="The seafloor close-up: hot water dissolving silica from the rock, silica grains forming as it cools, and hydrogen gas, with the evidence tagged as measured." width="32%"></a>
<a href="https://neogio73.github.io/solar-system-chemistry/"><img src="images/europa-field.jpg" alt="Europa with Jupiter's magnetic field lines, the field made by its ocean, the Galileo spacecraft's path, and Jupiter behind." width="32%"></a>
</p>
<p><em>Screenshots from the tool (click to open it). Surface maps: NASA, JPL and USGS; see THIRD-PARTY-NOTICES.md.</em></p>

Every value shown comes from `data/worlds.json`, with its unit, source, link and status. The 3D views are
not to scale and say so. Nothing about the student is stored or sent; the only thing kept in the browser
is the graphics choice.

## Using it

- **Online:** <https://neogio73.github.io/solar-system-chemistry/>
- **Offline:** download a release ZIP (or the repository as a ZIP), unzip it, and double-click `index.html`.
  Everything is in the folder; nothing is fetched from the internet.

The start screen measures the device and picks a graphics setting (Ultra, High, Medium or Low), as in the author's
other tools; students can change it there or with the Graphics button. Address options: `?tier=low`
(or `medium`, `high`, `ultra`) skips the check; `?world=europa` (or another world of that lesson) skips the start
screen; `?review=1` hides the author's name. Lesson 1 lived at the top of the site until December 2026; old links
to it are sent on to `salt/`.

## Editing it

- Science values: `data/worlds.json`. Interface text: `data/strings.en.json` (copy it to translate).
  Title, author and links: `data/config.json` (the author's name appears nowhere else).
- "About this value" boxes: words and formulas (TeX) in the `explain` section of `data/strings.en.json`;
  worked results in `data/worlds.json` under `worked`, each with the formula `tools/check.py` recomputes.
- Code: `src/`. It holds no science values; `tools/check.py` fails if a number with a unit appears there.
- Build: `npm install`, then `npm run build` writes `home.js`, `salt/app.js`, `acids/acids.js`, `redox/redox.js`,
  `light/light.js` and each lesson's `prelab/prelab.js` (each one script with the code and the data inside, so the
  tool opens from a folder). Commit them with every change.
- Surface maps: real NASA and USGS maps of Enceladus, Europa, Jupiter and Saturn's rings live in `maps/`
  (one script per graphics tier, loaded when that tier is first used). To rebuild them, download the images
  listed at the top of `tools/maps.py` into one folder and run `python3 tools/maps.py <that folder>`
  (needs Pillow and NumPy). Credits are in `THIRD-PARTY-NOTICES.md`.
- Sound: off when the tool opens. The background is mood sound made in the browser; the Listen card plays
  real Cassini and Juno recordings from `sounds/sounds.js`. To rebuild it, download the two files listed at
  the top of `tools/sounds.py` and run `python3 tools/sounds.py <that folder>` (needs ffmpeg).
- Check before every commit: `python3 tools/check.py`. GitHub runs the same check on every push and pull
  request (`.github/workflows/check.yml`), and fails if a built script was not rebuilt.
- Browser test: `npm test` (or `python3 test/browser.py file <folder for screenshots>`) opens every view,
  saves screenshots, and fails on console errors, three.js warnings, or labels and buttons that are clipped or
  overlap at phone and tablet sizes. Needs Python Playwright; it uses Chrome if installed at
  `/usr/bin/google-chrome`, the browser named in `CHROME` if set, and otherwise Playwright's own Chromium
  (`python3 -m playwright install chromium`, on Windows, macOS or Linux).

## Citing it

Picione, J. *Ocean Worlds: four browser lessons on the chemistry of the solar system* (version 1.0.0), 2026.
Zenodo. <https://doi.org/10.5281/zenodo.25504594>

That DOI always leads to the newest version; version 1.0.0 alone is <https://doi.org/10.5281/zenodo.25504595>.
Each release is archived on Zenodo, with an offline ZIP of the whole tool attached to its
[GitHub release](https://github.com/NeoGio73/solar-system-chemistry/releases). The details are in `CITATION.cff`.

## Credits and licenses

Code: MIT license (`LICENSE`). Text and data: CC BY 4.0 (`LICENSE-CONTENT.md`). Third-party parts are listed
in `THIRD-PARTY-NOTICES.md`. The code and drafts of the text were developed with the help of generative AI
tools; the author checked every scientific value against the cited sources and is responsible for all
content.

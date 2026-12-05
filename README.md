# Ocean Worlds: the chemistry of the solar system

<a href="https://neogio73.github.io/solar-system-chemistry/"><img src="images/enceladus-spray.jpg" alt="Enceladus in the 3D view, with the spray of ice grains rising from its south pole and Saturn behind; tagged Not to scale." width="100%"></a>

A browser tool for learning solution chemistry from the hidden oceans of Saturn's moon Enceladus and
Jupiter's moon Europa. It is the materials for the astroEDU activity "Salty Oceans Under Ice" (ages 16–19,
secondary and first-year university chemistry), and is built to carry later lessons on other worlds.

- **Enceladus, "Salt in the spray":** the spray of vapour and ice grains from the south-polar cracks,
  Cassini's results on the salt in the grains, practice readings to sample near the vents and in the E ring,
  and a cutaway of the ice shell, ocean and rocky core, on Cassini's colour map of the moon.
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

## Lesson 2: Acid Clouds and Alkaline Oceans

Four worlds on one pH scale: the sulfuric-acid clouds of Venus, the soil the Phoenix lander tested on Mars,
Earth's ocean and the alkaline ocean of Enceladus. Open `acids/index.html` (pre-lab: `acids/prelab/index.html`).
It has an intro level and an organic level (`?level=organic`: Hammett acidity, charge states, organic molecules
found beyond Earth), a pH ladder drawn from the data, and a numbered procedure whose step numbers turn green as
each step is done.

## Using it

- **Online:** <https://neogio73.github.io/solar-system-chemistry/>
- **Offline:** download the repository as a ZIP, unzip it, and double-click `index.html`. Everything is in
  the folder; nothing is fetched from the internet.

The start screen measures the device and picks a graphics setting (Ultra, High, Medium or Low), as in the author's
other tools; students can change it there or with the Graphics button. Address options: `?tier=low`
(or `medium`, `high`, `ultra`) skips the check; `?world=europa` (or `enceladus`) skips the start screen;
`?review=1` hides the author's name for double-blind review.

## Editing it

- Science values: `data/worlds.json`. Interface text: `data/strings.en.json` (copy it to translate).
  Title, author and links: `data/config.json` (the author's name appears nowhere else).
- "About this value" boxes: words and formulas (TeX) in the `explain` section of `data/strings.en.json`;
  worked results in `data/worlds.json` under `worked`, each with the formula `tools/check.py` recomputes.
- Code: `src/`. It holds no science values; `tools/check.py` fails if a number with a unit appears there.
- Build: `npm install`, then `npm run build` writes `app.js`, `acids/acids.js` and `acids/prelab/prelab.js` (each
  one script with the code and the data inside, so the tool opens from a folder). Commit them with every change.
- Surface maps: real NASA and USGS maps of Enceladus, Europa, Jupiter and Saturn's rings live in `maps/`
  (one script per graphics tier, loaded when that tier is first used). To rebuild them, download the images
  listed at the top of `tools/maps.py` into one folder and run `python3 tools/maps.py <that folder>`
  (needs Pillow and NumPy). Credits are in `THIRD-PARTY-NOTICES.md`.
- Sound: off when the tool opens. The background is mood sound made in the browser; the Listen card plays
  real Cassini and Juno recordings from `sounds/sounds.js`. To rebuild it, download the two files listed at
  the top of `tools/sounds.py` and run `python3 tools/sounds.py <that folder>` (needs ffmpeg).
- Check before every commit: `python3 tools/check.py`. GitHub runs the same check on every push and pull
  request (`.github/workflows/check.yml`), and fails if `app.js` was not rebuilt.
- Browser test: `npm test` (or `python3 test/browser.py file <folder for screenshots>`) opens every view,
  saves screenshots, and fails on console errors, three.js warnings, or labels and buttons that are clipped or
  overlap at phone and tablet sizes. Needs Python Playwright; it uses Chrome if installed at
  `/usr/bin/google-chrome`, the browser named in `CHROME` if set, and otherwise Playwright's own Chromium
  (`python3 -m playwright install chromium`, on Windows, macOS or Linux).

## Credits and licences

Code: MIT licence (`LICENSE`). Text and data: CC BY 4.0 (`LICENSE-CONTENT.md`). Third-party parts are listed
in `THIRD-PARTY-NOTICES.md`. The code and drafts of the text were developed with the help of generative AI
tools; the author checked every scientific value against the cited sources and is responsible for all
content.

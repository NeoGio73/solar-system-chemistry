// Lesson 2, Acid Clouds and Alkaline Oceans (acids/index.html): four worlds on one pH scale. The start screen with
// the graphics check, the worlds, the view controls, the panel (data, pH ladder, numbered procedure, text view)
// and the dialogs. It shares the engine, the tiers, the labels and the source boxes with lesson 1 (src/main.js).
// Address options:
//   ?tier=ultra|high|medium|low     start on a tier (skips the check)
//   ?world=venus|mars|earth|enceladus  start in a world (skips the start screen)
//   ?level=organic                  the organic-chemistry level (default: intro); never stored
//   ?review=1                       hide the author's name (copy for double-blind review)
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TIERS, ORDER, BENCH, ADAPT, webglAvailable, createRenderer, createPost } from './engine.js';
import { t, val, fmt, esc, numText, reviewMode, CONFIG } from './text.js';
import { makeStars, makeClipPlanes, createLabels, loadMaps } from './common.js';
import { createEnceladus } from './enceladus.js';
import { createVenus, createMars, createEarth } from './planets.js';
import { explainHTML } from './explain.js';
import { ladderSVG } from './ladder.js';
import { createDroplet } from './droplet.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const WORLDS = ['venus', 'mars', 'earth', 'enceladus'];
const A = (k, vars) => t('acids.' + k, vars);

// the level comes from the address only; nothing about the student is kept
let level = params.get('level') === 'organic' ? 'organic' : 'intro';

// ---------------------------------------------------------------- preferences (graphics only)
function loadPrefs() { try { return JSON.parse(localStorage.getItem(CONFIG.storage_key)) || {}; } catch (e) { return {}; } }
function savePrefs(p) { try { localStorage.setItem(CONFIG.storage_key, JSON.stringify(p)); } catch (e) { /* storage blocked: fine */ } }
const prefs = loadPrefs();

// ---------------------------------------------------------------- static text
document.title = `${A('title')} · ${CONFIG.title}`;
$('brand-title').textContent = A('title');
$('brand-sub').textContent = A('subtitle');
$('start-eyebrow').textContent = A('start.eyebrow');
$('start-title').textContent = A('title');
$('start-lead').textContent = A('start.lead');
$('start-choose').textContent = A('start.choose');
$('start-graphics').textContent = t('start.graphics');
$('start-level').textContent = A('start.level');
$('btn-graphics').textContent = t('top.graphics');
$('btn-about').textContent = t('top.about');
$('btn-prelab').textContent = A('top.prelab');
$('start-prelab').textContent = A('start.prelab');
$('dlg-graphics-title').textContent = t('top.graphics');
$('dlg-graphics-close').textContent = t('about.close');
$('dlg-about-close').textContent = t('about.close');
$('dlg-source-close').textContent = t('about.close');
$('scale-tag').textContent = t('view.not_to_scale');
$('scale-tag').title = t('view.not_to_scale_note');
$('world-pick').setAttribute('aria-label', t('top.world'));
$('view-controls').setAttribute('aria-label', t('view.controls'));

function prelabHref() { return `prelab/index.html${level === 'organic' ? '?level=organic' : ''}`; }
function setLevel(k) {
  level = k;
  const u = new URL(location.href);
  if (k === 'organic') u.searchParams.set('level', 'organic'); else u.searchParams.delete('level');
  try { history.replaceState(null, '', u); } catch (e) { /* a page opened from a folder may refuse: fine */ }
  levelButtons();
  if (started) { renderData(); renderLadder(); describe(); }
}
function levelButtons() {
  for (const id of ['level-start', 'level-top']) {
    const bar = $(id);
    bar.setAttribute('aria-label', A('level.label'));
    if (!bar.childElementCount) {
      for (const k of ['intro', 'organic']) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'chip'; b.dataset.level = k; b.textContent = A('level.' + k);
        b.addEventListener('click', () => setLevel(k));
        bar.append(b);
      }
    }
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.level === level)));
  }
  $('level-note').textContent = A('start.level_note_' + level);
  $('btn-prelab').href = prelabHref(); $('start-prelab').href = prelabHref();
}

if (!webglAvailable()) {
  $('fallback-text').textContent = t('start.no_webgl');
  $('fallback').hidden = false;
  $('start').hidden = true;
  throw new Error('WebGL not available');
}

// ---------------------------------------------------------------- 3D setup
const viewport = $('viewport');
const renderer = createRenderer($('gl'));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 2000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 1.8;
controls.maxDistance = 9;
const SUN = new THREE.Vector3(6, 1.5, 2.4).normalize();
const sunLight = new THREE.DirectionalLight(0xfff6ea, 2.6);
sunLight.position.copy(SUN).multiplyScalar(50);
scene.add(sunLight, new THREE.HemisphereLight(0x9fb8d0, 0x101418, 0.22));
const planes = makeClipPlanes();
const post = createPost(renderer, scene, camera);
const labels = createLabels($('labels'), camera);

viewport.tabIndex = 0;
viewport.setAttribute('role', 'img');
viewport.setAttribute('aria-label', t('view.rotate_help'));
viewport.addEventListener('keydown', (e) => {
  const off = camera.position.clone().sub(controls.target);
  const step = 0.08;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') off.applyAxisAngle(new THREE.Vector3(0, 1, 0), e.key === 'ArrowLeft' ? -step : step);
  else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    const axis = new THREE.Vector3().crossVectors(off, camera.up).normalize();
    off.applyAxisAngle(axis, e.key === 'ArrowUp' ? step : -step);
  } else if (e.key === '+' || e.key === '=') off.multiplyScalar(0.92);
  else if (e.key === '-' || e.key === '_') off.multiplyScalar(1.08);
  else return;
  e.preventDefault();
  off.setLength(THREE.MathUtils.clamp(off.length(), controls.minDistance, controls.maxDistance));
  camera.position.copy(controls.target).add(off);
  controls.update();
});

// ---------------------------------------------------------------- state
const view = { cut: false, labels: true, plume: true, paused: reducedMotion, trueScale: false };
let worldKey = 'venus', world = null, stars = null;
let tierKey = null, auto = true, renderScale = 1, busy = false, maps = null, oceanMaps = null;
let started = false;
// the numbered procedure: which steps are done in this visit (kept in memory only)
const done = { s1: false, s2: false, s3: false, s4: false, s5: false, s6: false };
let seenTrue = false;   // step 1 also asks for the true thickness

// ---------------------------------------------------------------- worlds
function buildWorld(key, keepCamera) {
  const T = TIERS[tierKey];
  if (!world) keepCamera = false;
  if (world) { scene.remove(world.root); world.dispose(); }
  labels.clear();
  worldKey = key;
  if (key === 'venus') world = createVenus({ T, sun: SUN, planes, maps, reducedMotion });
  else if (key === 'mars') world = createMars({ T, maps });
  else if (key === 'earth') world = createEarth({ T, maps });
  else world = createEnceladus({ T, sun: SUN, planes, maps: maps ? { ...(oceanMaps || {}), ...maps } : oceanMaps });
  const credit = key === 'venus' && world.cloudMap ? 'map_credit_clouds' : 'map_credit';
  $('map-credit').textContent = world.realMap ? A(`worlds.${key}.${credit}`) : t('view.map_drawn');
  scene.add(world.root);
  world.setCut(view.cut);
  if (world.setTrueScale) world.setTrueScale(view.trueScale, true);
  if (world.setPlume) world.setPlume(view.plume);
  if (!keepCamera) {
    camera.position.fromArray(world.camera.pos);
    controls.target.fromArray(world.camera.target);
    controls.update();
  }
  addLabels();
}

function addLabels() {
  const An = world.anchors, cut = () => view.cut;
  if (worldKey === 'venus') {
    labels.add(A('labels.venus'), An.planet, { flat: true });
    const drawn = () => view.cut && !view.trueScale;
    labels.add(A('labels.clouds'), An.clouds, { when: drawn });
    labels.add(A('labels.air'), An.air, { when: drawn });
    labels.add(A('labels.rim', { km: fmt(val('venus.cloud_altitude')) }), An.rim, { when: () => view.cut && view.trueScale });
    labels.add(A('labels.ground'), An.ground, { when: cut });
  } else if (worldKey === 'mars') {
    labels.add(A('labels.mars'), An.planet, { flat: true });
    labels.add(A('labels.phoenix'), An.site, { normal: An.siteNormal });
  } else if (worldKey === 'earth') {
    labels.add(A('labels.earth'), An.planet, { flat: true });
    labels.add(A('labels.ocean'), An.ocean, { normal: An.oceanNormal });
  } else {
    labels.add(t('labels.enceladus'), An.moon, { flat: true });
    labels.add(t('labels.stripes'), An.stripes, { normal: An.stripesNormal, when: () => !view.cut });
    labels.add(t('labels.plume'), An.plume, { when: () => view.plume && !view.cut });
    labels.add(t('labels.ice'), An.ice, { when: cut });
    labels.add(t('labels.ocean'), An.ocean, { when: cut });
    labels.add(t('labels.core'), An.core, { when: cut });
  }
}

// ---------------------------------------------------------------- tiers (method from Daughter, CHM1025 repository)
function applySize() {
  const T = TIERS[tierKey];
  const w = viewport.clientWidth, h = viewport.clientHeight;
  const pr = Math.min(devicePixelRatio, T.maxDpr) * renderScale;
  renderer.setPixelRatio(pr);
  renderer.setSize(w, h, false);
  camera.aspect = w / Math.max(1, h);
  if (!started && w > 900) camera.setViewOffset(w, h, -w * 0.2, 0, w, h); else camera.clearViewOffset();
  camera.updateProjectionMatrix();
  post.resize(w, h, pr);
  if (stars) stars.material.uniforms.uScale.value = pr;
}
new ResizeObserver(() => tierKey && applySize()).observe(viewport);

async function setTier(key) {
  if (busy) return;
  busy = true;
  // lesson 2's maps, and lesson 1's for Saturn behind Enceladus, the first time a tier is used
  [maps, oceanMaps] = await Promise.all([loadMaps(key, { set: 'acids', base: '../' }), loadMaps(key, { base: '../' })]);
  const T = TIERS[key];
  tierKey = key;
  renderScale = T.scale;
  if (stars) { scene.remove(stars); stars.geometry.dispose(); stars.material.dispose(); }
  stars = makeStars(T.stars); scene.add(stars);
  buildWorld(worldKey, true);
  post.build(T);
  applySize();
  refreshTierButtons();
  busy = false;
}

function refreshTierButtons() {
  for (const id of ['tier-bar-start', 'tier-bar-run']) {
    const bar = $(id);
    bar.setAttribute('aria-label', t('top.graphics'));
    if (!bar.childElementCount) {
      for (const k of ['auto', 'ultra', 'high', 'medium', 'low']) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'chip'; b.dataset.tier = k;
        b.textContent = k === 'auto' ? t('start.auto') : t('tiers.' + k);
        b.addEventListener('click', () => pickTier(k));
        bar.append(b);
      }
    }
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(auto ? b.dataset.tier === 'auto' : b.dataset.tier === tierKey)));
  }
  $('run-status').textContent = statusText;
}

let statusText = '';
function setStatus(s) {
  statusText = s;
  const shown = pendingStart ? `${s} ${t('start.queued', { world: A(`worlds.${pendingStart}.name`) })}` : s;
  $('start-status').textContent = shown; $('run-status').textContent = s;
}

function pickTier(k) {
  if (k === 'auto') {
    auto = true; savePrefs({ ...prefs, tier: 'auto' });
    setTier('medium').then(() => runBenchmark(false));
    return;
  }
  auto = false; savePrefs({ ...prefs, tier: k });
  setTier(k);
  setStatus(t('start.status_chosen', { tier: t('tiers.' + k) }));
}

const frameTimes = [];
let benchmarking = false;
async function measure(frames) {
  while (document.hidden) await new Promise((r) => document.addEventListener('visibilitychange', r, { once: true }));
  frameTimes.length = 0;
  benchmarking = true;
  const t0 = performance.now();
  while (frameTimes.length < frames) {
    if (performance.now() - t0 > BENCH.timeout) break;
    await sleep(50);
  }
  benchmarking = false;
  if (frameTimes.length < BENCH.minFrames) return null;
  const s = [...frameTimes].sort((a, b) => a - b);
  return s[Math.floor(s.length * 0.5)] * 0.5 + s.reduce((a, b) => a + b, 0) / s.length * 0.5;
}

let startLocked = true, pendingStart = null;
function lockStart(locked) {
  startLocked = locked;
  if (locked) setStatus(t('start.checking'));
  else if (pendingStart) { const k = pendingStart; pendingStart = null; start(k); }
}
function chooseStart(k) {
  if (!startLocked) { start(k); return; }
  pendingStart = k;
  for (const b of $('start-worlds').querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.world === k));
  setStatus(statusText);
}

async function runBenchmark(first) {
  if (first) lockStart(true);
  setStatus(t('start.status_measuring', { tier: t('tiers.' + tierKey) }));
  await sleep(600);
  let ms = await measure(BENCH.frames);
  if (ms !== null && ms < BENCH.fast) {
    while (ORDER.indexOf(tierKey) < ORDER.length - 1) {
      const prev = tierKey;
      await setTier(ORDER[ORDER.indexOf(tierKey) + 1]);
      await sleep(800);
      const ms2 = await measure(BENCH.frames);
      if (ms2 === null || ms2 > BENCH.keepHigh) { await setTier(prev); break; }
      ms = ms2;
      if (ms2 >= BENCH.fast) break;
    }
  } else if (ms !== null && ms > BENCH.slow && ORDER.indexOf(tierKey) > 0) {
    await setTier(ORDER[ORDER.indexOf(tierKey) - 1]);
    await sleep(800);
    const ms2 = await measure(BENCH.frames);
    if (ms2 !== null) ms = ms2;
  }
  setStatus(ms === null
    ? t('start.status_unmeasured', { tier: t('tiers.' + tierKey) })
    : t('start.status_result', { tier: t('tiers.' + tierKey), fps: Math.round(1000 / ms) }));
  refreshTierButtons();
  lockStart(false);
}

// ---------------------------------------------------------------- top bar and view controls
function worldButtons() {
  const pick = $('world-pick');
  pick.innerHTML = '';
  for (const k of WORLDS) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = A(`worlds.${k}.name`);
    b.setAttribute('aria-current', String(k === worldKey));
    b.addEventListener('click', () => { if (k !== worldKey) enterWorld(k); });
    pick.append(b);
  }
  const sw = $('start-worlds');
  if (!sw.childElementCount) {
    for (const k of WORLDS) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn primary'; b.dataset.world = k;
      b.innerHTML = `<span class="w">${esc(A(`worlds.${k}.name`))}</span><span class="h">${esc(A(`worlds.${k}.pick`))}</span>`;
      b.addEventListener('click', () => chooseStart(k));
      sw.append(b);
    }
  }
}

function toggle(label, key, onChange) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'chip'; b.textContent = label; b.dataset.view = key;
  b.setAttribute('aria-pressed', String(view[key]));
  b.addEventListener('click', () => {
    view[key] = !view[key];
    b.setAttribute('aria-pressed', String(view[key]));
    onChange && onChange(view[key]);
    describe();
  });
  return b;
}

function viewControls() {
  const box = $('view-controls');
  box.innerHTML = '';
  if (worldKey === 'venus' || worldKey === 'enceladus') box.append(toggle(t('view.cutaway'), 'cut', (on) => { world.setCut(on); progress(); }));
  // True thickness opens the cutaway too: the thin rim is only seen on the cut face
  if (worldKey === 'venus') box.append(toggle(A('true_scale.button'), 'trueScale', (on) => {
    world.setTrueScale(on);
    if (on && !view.cut) {
      view.cut = true; world.setCut(true);
      box.querySelector('[data-view="cut"]').setAttribute('aria-pressed', 'true');
    }
    if (on) seenTrue = true;
    progress();
  }));
  box.append(toggle(t('view.labels'), 'labels'));
  if (worldKey === 'enceladus') box.append(toggle(t('view.plume'), 'plume', (on) => world.setPlume(on)));
  box.append(toggle(t('view.pause'), 'paused'));
}

// ---------------------------------------------------------------- panel
const TABS = ['data', 'ladder', 'procedure', 'describe'];
let selectTab = () => {};
function tabs() {
  const list = $('tabs');
  list.innerHTML = '';
  const btns = TABS.map((id, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.id = `tab-btn-${id}`; b.textContent = A('tabs.' + id);
    b.setAttribute('aria-controls', `tab-${id}`);
    $(`tab-${id}`).setAttribute('aria-labelledby', b.id);
    b.addEventListener('click', () => select(i));
    b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const j = (i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length;
        select(j); btns[j].focus();
      }
    });
    list.append(b);
    return b;
  });
  function select(i) {
    btns.forEach((b, j) => { b.setAttribute('aria-selected', String(i === j)); b.tabIndex = i === j ? 0 : -1; $(`tab-${TABS[j]}`).hidden = i !== j; });
    if (TABS[i] === 'ladder') { done.s6 = true; renderProcedure(); }
  }
  selectTab = select;
  select(0);
}

function card(title, valuePath, text, onSource) {
  const v = val(valuePath);
  const el = document.createElement('div');
  el.className = 'card';
  el.innerHTML = `<h3>${esc(title)}</h3>` + (text ? `<p class="txt">${esc(text)}</p>` : `<p class="val">${esc(fmt(v))}</p>`);
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'src'; b.textContent = t('panel.show_source');
  b.addEventListener('click', () => { showSource(title, valuePath, v); onSource && onSource(); });
  el.append(b);
  return el;
}
function showSource(title, path, v) {
  $('dlg-source-title').textContent = title;
  $('source-body').innerHTML = explainHTML(path, v);
  $('source-body').scrollTop = 0;
  $('dlg-source').showModal();
}
const minus = (s) => String(s).replace(/^-/, '−');   // a true minus sign
const num = (path) => { const v = val(path); return `${numText(v)}${v.unit ? ' ' + v.unit : ''}`; };
const pct = (path, n = 2) => `${Number((val(path).value * 100).toPrecision(n))} %`;

function renderData() {
  const box = $('tab-data');
  box.innerHTML = '';
  const p = document.createElement('p'); p.className = 'intro'; p.textContent = A('intro.' + worldKey); box.append(p);
  const C = (k) => A('cards.' + k);
  const org = level === 'organic';
  const list = [];
  if (worldKey === 'venus') {
    list.push(card(C('venus_acid'), 'venus.cloud_acid', null, () => { done.s2 = true; renderProcedure(); }),
      card(C('venus_altitude'), 'venus.cloud_altitude'),
      card(C('venus_thickness'), 'worked.venus_air_height_pct', A('cards.venus_thickness_text', {
        top: num('venus.cloud_top'), r: num('venus.radius'), pct: num('worked.venus_air_height_pct'),
        f: val('worked.venus_drawn_factor').value, m: val('worked.venus_air_mass_ratio').value,
        p: num('venus.surface_pressure'), pe: num('earth.surface_pressure'), sh: val('worked.venus_scale_height_ratio').value })),
      card(C('venus_how'), 'venus.acid_how_known', val('venus.acid_how_known').value, () => { done.s2 = true; renderProcedure(); }),
      card(C('venus_no_ph'), 'worked.venus_molality', A('cards.venus_no_ph_text', { pct: `${val('examples.venus_acid_g').value / val('examples.droplet_basis_g').value * 100} %`, m: num('worked.venus_molality') })));
    if (org) list.push(card(C('venus_h0'), 'chemistry.h0_98', A('cards.venus_h0_text', { h75: minus(numText(val('chemistry.h0_75'))), h98: minus(numText(val('chemistry.h0_98'))), h100: minus(numText(val('chemistry.h0_100'))) })),
      card(C('venus_amino'), 'venus.amino_acids_in_acid', val('venus.amino_acids_in_acid').value));
    list.push(card(C('venus_debate'), 'venus.acid_debate', val('venus.acid_debate').value),
      card(C('metals_dilute'), 'chemistry.activity_series', A('cards.metals_dilute_text', { g: num('examples.zinc_part_g'), h: num('worked.zn_h2_g') })),
      card(C('metals_steel'), 'chemistry.iron_conc_acid', val('chemistry.iron_conc_acid').value),
      card(C('metals_copper'), 'chemistry.copper_conc_acid', val('chemistry.copper_conc_acid').value),
      card(C('vega'), 'venus.vega_balloons', A('cards.vega_text', { text: val('venus.vega_balloons').value, alt: fmt(val('venus.vega_altitude')) })));
    if (org) list.push(card(C('organic_char'), 'chemistry.sugar_dehydration', val('chemistry.sugar_dehydration').value));
  } else if (worldKey === 'mars') {
    const ph = val('mars.soil_ph');
    list.push(card(C('mars_ph'), 'mars.soil_ph', `${ph.value} ± ${ph.uncertainty}`),
      card(C('mars_how'), 'mars.soil_ratio', A('cards.mars_how_text', { ratio: val('mars.soil_ratio').value.split(':')[1].trim(), temp: num('mars.soil_temperature') })),
      card(C('mars_buffer'), 'mars.soil_ph_buffer', val('mars.soil_ph_buffer').value),
      card(C('mars_perchlorate'), 'mars.perchlorate', A('cards.mars_perchlorate_text', { mm: num('mars.perchlorate'), mass: fmt(val('mars.perchlorate_mass')) })));
    if (org) list.push(card(C('mars_organics'), 'mars.organics', val('mars.organics').value),
      card(C('acetate'), 'worked.acetate_fraction_mars', A('cards.acetate_text', { ph: numText(ph), f: pct('worked.acetate_fraction_mars', 3) })));
  } else if (worldKey === 'earth') {
    list.push(card(C('earth_ph'), 'earth.ocean_ph'),
      card(C('earth_1860'), 'earth.ocean_ph_preindustrial'),
      card(C('earth_change'), 'worked.acidification_percent', A('cards.earth_change_text', { then: numText(val('earth.ocean_ph_preindustrial')), now: numText(val('earth.ocean_ph')), pct: num('worked.acidification_percent') })),
      card(C('earth_2024'), 'earth.ocean_ph_2024'));
    if (org) list.push(card(C('glycine'), 'worked.glycine_nh3_earth', A('cards.glycine_earth_text', { f: pct('worked.glycine_nh3_earth') })),
      card(C('bennu'), 'bennu.amino_acids', `${fmt(val('bennu.amino_acids'))}; ${fmt(val('bennu.protein_amino_acids'))}; ${fmt(val('bennu.nucleobases'))}`));
  } else {
    const best = val('enceladus.ocean_ph_2025_best');
    list.push(card(C('enc_best'), 'enceladus.ocean_ph_2025_best'),
      card(C('enc_2025'), 'enceladus.ocean_ph_2025'),
      card(C('enc_2015'), 'enceladus.ocean_ph_2015'),
      card(C('enc_range'), 'enceladus.ocean_ph_range'),
      card(C('enc_carbonate'), 'worked.carbonate_ratio_enceladus', A('cards.enc_carbonate_text', { ph: numText(best), enc: numText(val('worked.carbonate_ratio_enceladus')), earth: numText(val('worked.carbonate_ratio_earth')) })));
    if (org) list.push(card(C('glycine'), 'worked.glycine_nh3_enceladus', A('cards.glycine_enc_text', { ph: numText(best), f: pct('worked.glycine_nh3_enceladus') })),
      card(C('enc_organics'), 'enceladus.organics_fresh', val('enceladus.organics_fresh').value));
  }
  box.append(...list);
}

function renderLadder() {
  const box = $('tab-ladder');
  box.innerHTML = `<h3 class="section-head">${esc(A('ladder.head'))}</h3><p class="small muted">${esc(A('ladder.help'))}</p>` + ladderSVG(level);
  if (level === 'organic') {
    box.insertAdjacentHTML('beforeend', `<h3 class="section-head">${esc(A('ladder.organics_head'))}</h3>`);
    box.append(card(A('cards.bennu'), 'bennu.amino_acids', `${fmt(val('bennu.amino_acids'))}; ${fmt(val('bennu.protein_amino_acids'))}; ${fmt(val('bennu.nucleobases'))}`),
      card(A('cards.enc_organics'), 'enceladus.organics_fresh', val('enceladus.organics_fresh').value),
      card(A('cards.mars_organics'), 'mars.organics', val('mars.organics').value),
      card(A('cards.venus_amino'), 'venus.amino_acids_in_acid', val('venus.amino_acids_in_acid').value));
  }
}

// the numbered procedure beside the 3D view: each step number turns green, with a tick, when its step is done
function progress() {
  if (worldKey === 'venus' && view.cut && seenTrue) done.s1 = true;
  if (worldKey === 'mars') done.s3 = true;
  if (worldKey === 'earth') done.s4 = true;
  if (worldKey === 'enceladus') done.s5 = true;
  renderProcedure();
}
function renderProcedure() {
  const box = $('tab-procedure');
  const keys = Object.keys(done);
  const vars = { link: t('panel.show_source'), year: val('earth.ocean_ph_preindustrial').date, button: A('true_scale.button') };
  // the number itself turns green; a tick and the word "done" say the same without colour
  const items = keys.map((k, i) => `<li class="step${done[k] ? ' done' : ''}"><span class="n" aria-hidden="true">${i + 1}</span>`
    + `<span class="what">${esc(A('procedure.' + k, vars))}${done[k] ? ` <span class="sr-done">✓ ${esc(A('procedure.done'))}</span>` : ''}</span></li>`).join('');
  const all = keys.every((k) => done[k]);
  box.innerHTML = `<h3 class="section-head">${esc(A('procedure.head'))}</h3><p class="small muted">${esc(A('procedure.help'))}</p>`
    + `<ol class="procedure">${items}</ol>` + (all ? `<p class="response match" role="status">${esc(A('procedure.end'))}</p>` : '');
}

function describe() {
  const parts = [A('describe.' + worldKey)];
  if (worldKey === 'venus' || worldKey === 'enceladus') parts.push(A(`describe.${worldKey}_${view.cut ? 'cut_on' : 'cut_off'}`));
  if (worldKey === 'venus' && view.cut && view.trueScale) parts.push(A('describe.venus_true_on', { pct: num('worked.venus_air_height_pct'), f: val('worked.venus_drawn_factor').value }));
  if (worldKey === 'venus' && view.cut && !view.trueScale) parts.push(A('zoom.describe_hint', { label: A('zoom.open') }));
  parts.push(t('view.not_to_scale_note'));
  $('describe').textContent = parts.join(' ');
}

function about() {
  const rev = reviewMode();
  const made = rev ? t('about.made_by_review') : t('about.made_by', { author: CONFIG.author, affiliation: CONFIG.affiliation });
  $('dlg-about-title').textContent = A('about.title');
  const para = (list) => list.map((s) => `<p>${esc(s)}</p>`).join('');
  const leaves = `<h3>${esc(A('about.leaves_head'))}</h3><ul class="leaves">`
    + ['scale', 'venus', 'mars', 'temperature'].map((k) => `<li>${esc(A('about.leaves.' + k, { t: num('chemistry.reference_temperature') }))}</li>`).join('') + '</ul>';
  $('about-body').innerHTML = para([A('about.what'), t('about.scale')]) + leaves
    + para([A('about.maps'), made, t('about.ai'), t('about.licence')]) + (rev ? '' : `<p class="small"><a href="${esc(CONFIG.repository)}" target="_blank" rel="noopener">${esc(CONFIG.repository)}</a> · <a href="${esc(CONFIG.orcid)}" target="_blank" rel="noopener">ORCID</a> · v${esc(CONFIG.version)}</p>`);
}
$('btn-about').addEventListener('click', () => { about(); $('dlg-about').showModal(); });
$('btn-graphics').addEventListener('click', () => { refreshTierButtons(); $('dlg-graphics').showModal(); });

// what the 3D labels must not cover
const AVOID = ['.world-title', '#scale-tag', '#map-credit', '#view-controls'].map((q) => document.querySelector(q));
function labelAvoid() {
  const v = viewport.getBoundingClientRect(), out = [];
  for (const el of AVOID) {
    if (!el || el.hidden || !el.offsetParent || !el.textContent.trim()) continue;
    const r = el.getBoundingClientRect();
    if (r.width && r.height && r.bottom > v.top && r.top < v.bottom) out.push({ x: r.left - v.left, y: r.top - v.top, r: r.right - v.left, b: r.bottom - v.top });
  }
  return out;
}


// ---------------------------------------------------------------- the close-up inside a Venus cloud droplet
// A button sits on the cut face in the cloud deck while the cutaway is open. It flies the camera in and opens the
// close-up, drawn at the scale of molecules, with its evidence and its chemistry, as lesson 1's close-ups do.
const shape = (svg) => `<svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true">${svg}</svg>`;
const ZOOM = {
  anchor: 'droplet', normal: 'dropletNormal', path: 'venus.droplet', offset: [0.25, 0.05, 0.85],
  evidence: [['ev_m1', 'measured'], ['ev_m2', 'measured'], ['ev_i1', 'inferred'], ['ev_i2', 'inferred'], ['ev_u1', 'unknown'], ['ev_u2', 'unknown']],
  legend: [
    ['<path d="M11 1.5l5.5 5.5-5.5 5.5-5.5-5.5z" fill="#e8c64a" stroke="#1a1406"/>', 'legend_h2so4'],
    ['<path d="M6 2l5 5-5 5-5-5z" fill="#e8c64a" stroke="#1a1406"/><path d="M4 7L8 7" stroke="#1a1406" stroke-width="1.4"/><path d="M15 2.5L20 10.5L10 10.5Z" fill="#7cc4ef" stroke="#0c2233"/>', 'legend_pair'],
    ['<circle cx="11" cy="7" r="3.2" fill="#eef4f8"/>', 'legend_water'],
  ],
};
const pctText = (path, sig) => `${numText(val(path), sig)} %`;
function zoomVars() {
  const R2 = val('venus.droplet_r2');
  const mixOf = (k) => {
    const pairs = Math.round(val(`worked.venus_${k}_pairs`).value / 100 * 24);
    return { pairs, water: Math.max(0, Math.round(val(`worked.venus_${k}_ratio`).value * 24) - 2 * pairs) };
  };
  return {
    upper: pctText('venus.cloud_acid_upper'), base: pctText('venus.cloud_acid_base'),
    r1: num('venus.droplet_r1'), r2: num('venus.droplet_r2'), d: `${2 * R2.value} ${R2.unit}`,
    pu: pctText('worked.venus_upper_pairs'), pb: pctText('worked.venus_base_pairs', 1),
    ru: numText(val('worked.venus_upper_ratio')), rb: numText(val('worked.venus_base_ratio')),
    mix: { upper: mixOf('upper'), base: mixOf('base') },
  };
}
const hot = document.createElement('button');
hot.type = 'button'; hot.className = 'hotspot'; hot.hidden = true; hot.textContent = A('zoom.open');
hot.addEventListener('click', () => openZoom());
viewport.append(hot);
AVOID.push(hot);
const hsPos = new THREE.Vector3(), hsN = new THREE.Vector3(), hsTo = new THREE.Vector3();
let zoomOpen = false, closeup = null, fly = null, saved = null;
function updateHotspot() {
  const An = world && world.anchors;
  let show = started && !zoomOpen && view.cut && !view.trueScale && worldKey === 'venus' && !!An && !!An[ZOOM.anchor];
  if (show) {
    An[ZOOM.anchor](hsPos); An[ZOOM.normal](hsN);
    if (hsN.dot(hsTo.copy(camera.position).sub(hsPos).normalize()) < 0.1) show = false;
    hsPos.project(camera);
    if (hsPos.z > 1 || Math.abs(hsPos.x) > 1 || Math.abs(hsPos.y) > 1) show = false;
  }
  hot.hidden = !show;
  if (show) {
    const Wd = viewport.clientWidth, x = (hsPos.x + 1) / 2 * Wd;
    hot.classList.toggle('flip', x - 13.5 + hot.offsetWidth > Wd - 6);
    hot.style.left = x.toFixed(1) + 'px';
    hot.style.top = ((1 - hsPos.y) / 2 * viewport.clientHeight).toFixed(1) + 'px';
  }
}
function flyTo(pos, target, seconds, done) {
  if (reducedMotion || seconds <= 0) { camera.position.copy(pos); controls.target.copy(target); controls.update(); done && done(); return; }
  fly = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos.clone(), t1: target.clone(), s0: performance.now(), d: seconds * 1000, done };
}
function stepFly() {
  if (!fly) return;
  const k = Math.min(1, (performance.now() - fly.s0) / fly.d), e = k * k * (3 - 2 * k);
  camera.position.lerpVectors(fly.p0, fly.p1, e);
  controls.target.lerpVectors(fly.t0, fly.t1, e);
  if (k >= 1) { const d = fly.done; fly = null; d && d(); }
}
function openZoom() {
  if (zoomOpen || !world || !world.anchors[ZOOM.anchor]) return;
  zoomOpen = true; hot.hidden = true;
  saved = { pos: camera.position.clone(), target: controls.target.clone(), min: controls.minDistance };
  controls.minDistance = 0.4;
  const pt = new THREE.Vector3(); world.anchors[ZOOM.anchor](pt);
  flyTo(pt.clone().add(new THREE.Vector3(...ZOOM.offset)), pt, 1.2, showZoom);
}
function showZoom() {
  const vars = zoomVars();
  const Z = (k, v) => esc(A('zoom.' + k, v));
  $('dlg-zoom-title').textContent = A('zoom.title');
  const ev = ([k, kind]) => `<li><span class="ev-tag ev-${kind}">${esc(t('zoom.' + kind))}</span> ${esc(t(`explain.${ZOOM.path}.${k}`, vars))}</li>`;
  const mixBtn = (k) => `<button type="button" class="btn" data-mix="${k}" aria-pressed="${k === 'upper'}">${Z(k, { pct: vars[k] })}</button>`;
  $('zoom-body').innerHTML =
    `<div class="zoom-stage" tabindex="0" role="group" aria-label="${Z('title')}"><canvas id="zoom-canvas" role="img" aria-label="${Z('describe')}"></canvas></div>`
    + `<p class="small muted zoom-swipe">${esc(t('zoom.swipe'))}</p>`
    + `<div class="zoom-row" role="group" aria-label="${Z('mix_label')}"><span class="small">${Z('mix_label')}</span>${mixBtn('upper')}${mixBtn('base')}</div>`
    + `<p class="small" id="zoom-readout" aria-live="polite"></p>`
    + `<div class="zoom-row"><button type="button" class="btn" id="zoom-play"></button><p class="small muted">${Z('scale', { d: vars.d })}</p></div>`
    + `<ul class="zoom-legend">${ZOOM.legend.map(([svg, key]) => `<li>${shape(svg)}${Z(key)}</li>`).join('')}</ul>`
    + `<h3 class="ex-head">${esc(t('zoom.evidence_head'))}</h3><ul class="zoom-evidence">${ZOOM.evidence.map(ev).join('')}</ul>`
    + `<div class="exbox zoom-explain">${explainHTML(ZOOM.path, val(ZOOM.path), vars)}</div>`;
  closeup = createDroplet($('zoom-canvas'), vars, reducedMotion || view.paused);
  const readout = () => {
    const k = closeup.mix;
    $('zoom-readout').textContent = A('zoom.readout', { where: A('zoom.' + k, { pct: vars[k] }), ratio: k === 'upper' ? vars.ru : vars.rb, pairs: k === 'upper' ? vars.pu : vars.pb });
  };
  document.querySelectorAll('#zoom-body [data-mix]').forEach((b) => b.addEventListener('click', () => {
    closeup.setMix(b.dataset.mix);
    document.querySelectorAll('#zoom-body [data-mix]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    readout();
  }));
  readout();
  const play = $('zoom-play');
  const setPlay = () => { play.textContent = closeup.running ? t('zoom.pause') : t('zoom.play'); };
  play.addEventListener('click', () => { closeup.running ? closeup.pause() : closeup.play(); setPlay(); });
  setPlay();
  $('dlg-zoom').showModal();
}
$('dlg-zoom-close').textContent = A('zoom.close');
$('dlg-zoom').addEventListener('close', () => {
  if (closeup) { closeup.dispose(); closeup = null; }
  $('zoom-body').innerHTML = '';
  if (saved) {
    const s = saved; saved = null;
    flyTo(s.pos, s.target, 1.0, () => { controls.minDistance = s.min; zoomOpen = false; updateHotspot(); hot.focus(); });
  } else zoomOpen = false;
});

// ---------------------------------------------------------------- entering a world
function enterWorld(k) {
  if (view.cut && k !== 'venus' && k !== 'enceladus') view.cut = false;
  buildWorld(k, false);
  $('world-name').textContent = A(`worlds.${k}.name`);
  $('world-host').textContent = A(`worlds.${k}.host`);
  worldButtons(); viewControls(); renderData(); renderLadder();
  progress(); describe();
}

function start(k) {
  started = true;
  document.body.classList.remove('starting');
  $('start').hidden = true;
  applySize();
  tabs();
  enterWorld(k);
  $('world-name').tabIndex = -1;
  $('world-name').focus();
}

// ---------------------------------------------------------------- loop
const timer = new THREE.Timer();
timer.connect(document);
let fpsAcc = 0, fpsN = 0, fps = 0, lowSince = 0;
function frame(ts) {
  timer.update(ts);
  const dt = Math.min(timer.getDelta(), 0.1);
  if (benchmarking && !document.hidden) frameTimes.push(dt * 1000);
  stepFly();
  controls.update();
  const moving = !view.paused || !started;
  if (!world) return;
  world.update(dt, moving, renderer.getPixelRatio());
  if (!started) camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), reducedMotion ? 0 : dt * 0.02);
  updateHotspot();
  labels.update(view.labels && started, viewport.clientWidth, viewport.clientHeight, labelAvoid());
  post.render();
  fpsAcc += dt; fpsN++;
  if (fpsAcc > 0.5) { fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; }
  if (auto && started && !benchmarking && !busy) {
    if (fps > 0 && fps < ADAPT.fps) lowSince += dt; else lowSince = 0;
    if (lowSince > ADAPT.seconds) {
      lowSince = 0;
      const T = TIERS[tierKey];
      if (renderScale - ADAPT.step >= T.minScale - 1e-6) { renderScale -= ADAPT.step; applySize(); }
      else if (ORDER.indexOf(tierKey) > 0) setTier(ORDER[ORDER.indexOf(tierKey) - 1]);
    }
  }
}

// ---------------------------------------------------------------- go
const urlTier = TIERS[params.get('tier')] ? params.get('tier') : null;
const savedTier = TIERS[prefs.tier] ? prefs.tier : null;
const startTier = urlTier || savedTier || 'medium';
auto = !urlTier && !savedTier;
const urlWorld = WORLDS.includes(params.get('world')) ? params.get('world') : null;

worldButtons();
levelButtons();
renderer.setAnimationLoop(frame);
setStatus(t('start.checking'));
setTier(startTier).then(() => {
  refreshTierButtons();
  if (urlWorld) { startLocked = false; pendingStart = null; start(urlWorld); }
  else if (auto) runBenchmark(true);
  else { setStatus(t('start.status_chosen', { tier: t('tiers.' + tierKey) })); lockStart(false); }
  window.__ssc.ready = true;
});

// for automated checks
window.__ssc = { setTier, openZoom: () => openZoom(), zoomShown: () => !hot.hidden, enterWorld: (k) => (started ? enterWorld(k) : start(k)), view, done, ready: false, setLevel, selectTab: (i) => selectTab(i),
  get tier() { return tierKey; }, get fps() { return fps; }, get trueScale() { return !!(world && world.trueScale); }, get realMaps() { return !!(world && world.realMap); }, get level() { return level; } };

// The tool: start screen with the graphics check, the two worlds, view controls, the data panel, samples,
// the text view and the dialogs. Address options:
//   ?tier=ultra|high|medium|low  start on a tier (skips the check)
//   ?world=enceladus|europa start in a world (skips the start screen)
//   ?review=1               hide the author's name (copy for double-blind review)
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TIERS, ORDER, BENCH, ADAPT, webglAvailable, createRenderer, createPost } from './engine.js';
import { t, val, fmt, esc, reviewMode, CONFIG } from './text.js';
import { makeStars, makeClipPlanes, createLabels, loadMaps } from './common.js';
import { createEnceladus } from './enceladus.js';
import { createEuropa } from './europa.js';
import { explainHTML } from './explain.js';
import { sound, loadRecordings } from './sound.js';
import { createSeafloor, createIceOcean, createSpray } from './closeup.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------- preferences (graphics only; nothing about the student)
function loadPrefs() { try { return JSON.parse(localStorage.getItem(CONFIG.storage_key)) || {}; } catch (e) { return {}; } }
function savePrefs(p) { try { localStorage.setItem(CONFIG.storage_key, JSON.stringify(p)); } catch (e) { /* storage blocked: fine */ } }
const prefs = loadPrefs();

// ---------------------------------------------------------------- static text
document.title = CONFIG.title;
$('brand-title').textContent = CONFIG.title;
$('brand-sub').textContent = CONFIG.subtitle;
$('start-eyebrow').textContent = t('start.eyebrow');
$('start-title').textContent = CONFIG.title;
$('start-lead').textContent = t('start.lead');
$('start-choose').textContent = t('start.choose');
$('start-graphics').textContent = t('start.graphics');
$('btn-graphics').textContent = t('top.graphics');
$('btn-about').textContent = t('top.about');
$('dlg-graphics-title').textContent = t('top.graphics');
$('dlg-graphics-close').textContent = t('about.close');
$('dlg-about-close').textContent = t('about.close');
$('dlg-source-close').textContent = t('about.close');
$('scale-tag').textContent = t('view.not_to_scale');
$('scale-tag').title = t('view.not_to_scale_note');
$('world-pick').setAttribute('aria-label', t('top.world'));
$('view-controls').setAttribute('aria-label', t('view.controls'));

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
scene.add(sunLight, new THREE.HemisphereLight(0x9fb8d0, 0x101418, 0.16));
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
const view = { cut: false, labels: true, plume: true, field: true, ocean: true, paused: reducedMotion, sound: false };
const samples = [];
let worldKey = 'enceladus', world = null, stars = null;
let tierKey = null, auto = true, renderScale = 1, busy = false, maps = null;
let started = false;

// ---------------------------------------------------------------- worlds
function buildWorld(key, keepCamera) {
  const T = TIERS[tierKey];
  if (!world) keepCamera = false;
  if (world) { scene.remove(world.root); world.dispose(); }
  labels.clear();
  worldKey = key;
  world = key === 'enceladus'
    ? createEnceladus({ T, sun: SUN, planes, maps })
    : createEuropa({ T, sun: SUN, planes, maps, period: val('europa.field_reversal').value });
  $('map-credit').textContent = world.realMap ? t(`worlds.${key}.map_credit`) : t('view.map_drawn');
  scene.add(world.root);
  world.setCut(view.cut);
  if (world.setPlume) world.setPlume(view.plume);
  if (world.setField) world.setField(view.field);
  if (world.setInside) world.setInside(view.ocean);
  if (!keepCamera) {
    camera.position.fromArray(world.camera.pos);
    controls.target.fromArray(world.camera.target);
    controls.update();
  }
  addLabels();
}

function addLabels() {
  const A = world.anchors, cut = () => view.cut;
  if (worldKey === 'enceladus') {
    labels.add(t('labels.enceladus'), A.moon, { flat: true });
    labels.add(t('labels.saturn'), A.saturn);
    labels.add(t('labels.stripes'), A.stripes, { normal: A.stripesNormal, when: () => !view.cut });
    labels.add(t('labels.plume'), A.plume, { when: () => view.plume && !view.cut });
    labels.add(t('labels.ice'), A.ice, { when: cut });
    labels.add(t('labels.ocean'), A.ocean, { when: cut });
    labels.add(t('labels.core'), A.core, { when: cut });
  } else {
    labels.add(t('labels.europa'), A.moon, { flat: true });
    labels.add(t('labels.jupiter'), A.jupiter);
    labels.add(t('labels.chaos'), A.chaos, { normal: A.chaosNormal, when: () => !view.cut });
    labels.add(t('labels.galileo'), A.galileo);
    labels.add(t('labels.induced'), A.induced, { when: () => view.ocean && view.field });
    labels.add(t('labels.ice'), A.ice, { when: cut });
    labels.add(view.ocean ? t('labels.ocean') : t('labels.no_ocean'), A.ocean, { when: cut });
    labels.add(t('labels.interior'), A.core, { when: cut });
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
  // the surface maps for this tier are loaded the first time it is used
  maps = await loadMaps(key);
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
  const shown = pendingStart ? `${s} ${t('start.queued', { world: t(`worlds.${pendingStart}.name`) })}` : s;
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
  // a page in a background tab or a hidden window draws few or no frames; wait until it can be seen
  while (document.hidden) await new Promise((r) => document.addEventListener('visibilitychange', r, { once: true }));
  frameTimes.length = 0;
  benchmarking = true;
  const t0 = performance.now();
  while (frameTimes.length < frames) {
    if (performance.now() - t0 > BENCH.timeout) break;
    await sleep(50);
  }
  benchmarking = false;
  // A slow device may not reach 90 frames in the time allowed; its first frames are enough to show it is slow.
  // (Daughter gives up here; this tool uses what it has, so a weak Chromebook still drops to Low.)
  if (frameTimes.length < BENCH.minFrames) return null;
  const s = [...frameTimes].sort((a, b) => a - b);
  return s[Math.floor(s.length * 0.5)] * 0.5 + s.reduce((a, b) => a + b, 0) / s.length * 0.5;
}

// While the first world loads and the graphics are checked, the world buttons still take a click: the choice is
// marked and announced, and the world opens as soon as the check is done (no click is lost, none is needed twice).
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
    // fast: try each higher tier in turn, keeping it only if it stays fast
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
    const ms2 = await measure(BENCH.frames);   // report the speed of the tier it settled on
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
  for (const k of ['enceladus', 'europa']) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = t(`worlds.${k}.name`);
    b.setAttribute('aria-current', String(k === worldKey));
    b.addEventListener('click', () => { if (k !== worldKey) enterWorld(k); });
    pick.append(b);
  }
  const sw = $('start-worlds');
  if (!sw.childElementCount) {
    for (const k of ['enceladus', 'europa']) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn primary'; b.dataset.world = k;
      b.innerHTML = `<span class="w">${esc(t(`worlds.${k}.name`))}</span><span class="h">${esc(t(`worlds.${k}.pick`))}</span>`;
      b.addEventListener('click', () => chooseStart(k));
      sw.append(b);
    }
  }
}

function toggle(label, key, onChange) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'chip'; b.textContent = label;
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
  box.append(toggle(t('view.cutaway'), 'cut', (on) => world.setCut(on)));
  box.append(toggle(t('view.labels'), 'labels'));
  if (worldKey === 'enceladus') box.append(toggle(t('view.plume'), 'plume', (on) => { world.setPlume(on); sound.plume(on); }));
  else {
    box.append(toggle(t('view.field'), 'field', (on) => world.setField(on)));
    box.append(insideGroup('view'));
  }
  // a toggle chip like the others: a fixed label, ticked (aria-pressed) while motion is paused
  box.append(toggle(t('view.pause'), 'paused'));
  // sound starts off every time; the About box and the Listen card say what is real and what is mood
  const snd = toggle(t('view.sound'), 'sound', (on) => { sound.set(on); if (on) { sound.setWorld(worldKey); sound.plume(view.plume); } renderListen(); });
  snd.title = t('view.sound_note');
  box.append(snd);
}

// "Inside: Salty ocean / Solid ice only", in the view controls and in the Try it tab, kept in step
const insideGroups = [];
function insideGroup(where) {
  const g = document.createElement('div');
  g.className = 'grp'; g.setAttribute('role', 'radiogroup');
  const lab = document.createElement('span');
  lab.className = 'grp-label'; lab.textContent = t('view.inside'); lab.id = `inside-lbl-${where}`;
  g.setAttribute('aria-labelledby', lab.id);
  g.append(lab);
  for (const [isOcean, key] of [[true, 'view.inside_ocean'], [false, 'view.inside_ice']]) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.setAttribute('role', 'radio'); b.textContent = t(key);
    b.dataset.ocean = String(isOcean);
    b.addEventListener('click', () => setInside(isOcean));
    g.append(b);
  }
  insideGroups.push(g);
  syncInside();
  return g;
}
function syncInside() {
  for (const g of insideGroups) g.querySelectorAll('[role=radio]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.ocean === String(view.ocean))));
}
function setInside(isOcean) {
  view.ocean = isOcean;
  world.setInside(isOcean);
  labels.clear(); addLabels();
  syncInside();
  renderTry();
  describe();
}

// ---------------------------------------------------------------- panel
function tabs() {
  const list = $('tabs');
  list.innerHTML = '';
  const defs = [['data', t('panel.tabs.data')], ['samples', worldKey === 'enceladus' ? t('panel.tabs.samples') : t('panel.tabs.try')], ['describe', t('panel.tabs.describe')]];
  const btns = defs.map(([id, label], i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.id = `tab-btn-${id}`; b.textContent = label;
    b.setAttribute('aria-controls', `tab-${id}`);
    $(`tab-${id}`).setAttribute('aria-labelledby', b.id);
    b.addEventListener('click', () => select(i));
    b.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const j = (i + (e.key === 'ArrowRight' ? 1 : defs.length - 1)) % defs.length;
        select(j); btns[j].focus();
      }
    });
    list.append(b);
    return b;
  });
  function select(i) {
    btns.forEach((b, j) => { b.setAttribute('aria-selected', String(i === j)); b.tabIndex = i === j ? 0 : -1; $(`tab-${defs[j][0]}`).hidden = i !== j; });
  }
  select(0);
}

function card(title, valuePath, text) {
  const v = val(valuePath);
  const el = document.createElement('div');
  el.className = 'card';
  el.innerHTML = `<h3>${esc(title)}</h3>` + (text ? `<p class="txt">${esc(text)}</p>` : `<p class="val">${esc(fmt(v))}</p>`);
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'src'; b.textContent = t('panel.show_source');
  b.addEventListener('click', () => showSource(title, valuePath, v));
  el.append(b);
  return el;
}

function showSource(title, path, v) {
  $('dlg-source-title').textContent = title;
  $('source-body').innerHTML = explainHTML(path, v);
  $('source-body').scrollTop = 0;
  $('dlg-source').showModal();
}

function renderData() {
  const box = $('tab-data');
  box.innerHTML = '';
  const p = document.createElement('p'); p.className = 'intro';
  if (worldKey === 'enceladus') {
    p.textContent = t('enceladus.intro'); box.append(p);
    const poor = val('enceladus.e_ring_salt_poor_share'), rich = val('enceladus.e_ring_salt_rich_share');
    box.append(
      card(t('enceladus.cards.salt'), 'enceladus.salt_rich_grain_salt'),
      card(t('enceladus.cards.salts'), 'enceladus.salts_found'),
      card(t('enceladus.cards.ering'), 'enceladus.e_ring_salt_rich_share', t('enceladus.ering_text', { salt_poor: fmt(poor), salt_rich: fmt(rich) })),
      card(t('enceladus.cards.vents'), 'enceladus.near_vent_salt_rich_mass_share', t('enceladus.vents_text', { share: fmt(val('enceladus.near_vent_salt_rich_mass_share')) })),
      card(t('enceladus.cards.phosphate'), 'enceladus.phosphate', t('enceladus.phosphate_text', val('enceladus.phosphate'))),
      card(t('enceladus.cards.why'), 'enceladus.phosphate_reason', val('enceladus.phosphate_reason').value),
      card(t('enceladus.cards.seawater'), 'earth.seawater_salinity', t('enceladus.seawater_text', {
        salinity: fmt(val('earth.seawater_salinity')), na: fmt(val('earth.seawater_na')), cl: fmt(val('earth.seawater_cl')) })),
      card(t('enceladus.cards.freezing'), 'earth.seawater_freezing'),
      listenCard(),
    );
  } else {
    p.textContent = t('europa.intro'); box.append(p);
    const fl = val('europa.flyby_altitude');
    box.append(
      card(t('europa.cards.flip'), 'europa.field_reversal'),
      card(t('europa.cards.flyby'), 'europa.flyby_altitude', t('europa.flyby_text', fl)),
      card(t('europa.cards.result'), 'europa.conducting_layer', val('europa.conducting_layer').value),
      card(t('europa.cards.salt'), 'europa.nacl_band', t('europa.salt_text', val('europa.nacl_band'))),
      card(t('enceladus.cards.seawater'), 'earth.seawater_salinity', t('enceladus.seawater_text', {
        salinity: fmt(val('earth.seawater_salinity')), na: fmt(val('earth.seawater_na')), cl: fmt(val('earth.seawater_cl')) })),
      card(t('enceladus.cards.freezing'), 'earth.seawater_freezing'),
      listenCard(),
    );
  }
}

// A real spacecraft recording, turned into sound by the mission team; plays only when asked
let listenEl = null;
function listenCard() {
  const path = `${worldKey}.recording`;
  const el = card(t(`${worldKey}.cards.listen`), path, t(`${worldKey}.listen_text`));
  el.classList.add('listen');
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'btn listen-btn';
  const st = document.createElement('p'); st.className = 'small muted'; st.setAttribute('role', 'status');
  b.addEventListener('click', async () => {
    if (sound.playing) { sound.stop(); return; }
    const recs = await loadRecordings();
    const url = recs && recs[worldKey];
    if (!url) { st.textContent = t('view.listen_missing'); return; }
    const toggleBtn = [...$('view-controls').querySelectorAll('button')].find((x) => x.textContent === t('view.sound'));
    if (!view.sound) { view.sound = true; if (toggleBtn) toggleBtn.setAttribute('aria-pressed', 'true'); sound.setWorld(worldKey); sound.plume(view.plume); }
    sound.play(url, () => renderListen());
    renderListen();
  });
  el.insertBefore(b, el.querySelector('.src'));
  el.insertBefore(st, el.querySelector('.src'));
  listenEl = { b, st };
  renderListen();
  return el;
}
function renderListen() {
  if (!listenEl) return;
  listenEl.b.textContent = sound.playing ? t('view.listen_stop') : t('view.listen');
  listenEl.st.textContent = sound.playing ? t('view.listen_playing') : '';
}

// Enceladus: practice readings of ice grains
function sampleGrain(where) {
  const chance = val(where === 'vents' ? 'simulation.near_vent_salt_rich_chance' : 'simulation.e_ring_salt_rich_chance').value / 100;
  const rich = Math.random() < chance;
  let reading = null;
  if (rich) {
    const R = val('enceladus.salt_rich_grain_salt'), step = val('simulation.reading_step').value;
    reading = Math.round((R.low + Math.random() * (R.high - R.low)) / step) * step;
    reading = Math.min(R.high, Math.max(R.low, Number(reading.toFixed(3))));
  }
  samples.push({ where, rich, reading });
  renderSamples();
}

function renderSamples() {
  const box = $('tab-samples');
  box.innerHTML = '';
  const R = val('enceladus.salt_rich_grain_salt'), step = val('simulation.reading_step');
  box.insertAdjacentHTML('beforeend', `<h3 class="section-head">${esc(t('enceladus.sample_head'))}</h3><p>${esc(t('enceladus.sample_help'))}</p>`);
  const row = document.createElement('div'); row.className = 'btn-row';
  for (const [w, k] of [['vents', 'enceladus.sample_vents'], ['ering', 'enceladus.sample_ering']]) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = t(k);
    b.addEventListener('click', () => sampleGrain(w));
    row.append(b);
  }
  box.append(row);
  const rich = samples.filter((s) => s.rich);
  const status = document.createElement('p'); status.setAttribute('role', 'status');
  if (samples.length) {
    const mean = rich.length ? (rich.reduce((a, s) => a + s.reading, 0) / rich.length).toFixed(2) : null;
    status.textContent = mean
      ? t('enceladus.summary', { n: samples.length, rich: rich.length, poor: samples.length - rich.length, mean, unit: R.unit })
      : t('enceladus.summary_none', { n: samples.length });
  }
  box.append(status);
  if (!samples.length) {
    box.insertAdjacentHTML('beforeend', `<p class="muted">${esc(t('enceladus.none_yet'))}</p>`);
  } else {
    const rows = samples.map((s, i) => `<tr><td class="num">${i + 1}</td><td>${esc(t(s.where === 'vents' ? 'enceladus.where_vents' : 'enceladus.where_ering'))}</td>
      <td><span class="kind-mark ${s.rich ? 'rich' : 'poor'}" aria-hidden="true"></span>${esc(t(s.rich ? 'enceladus.kind_rich' : 'enceladus.kind_poor'))}</td>
      <td class="num">${s.rich ? esc(s.reading.toFixed(1) + ' ' + R.unit) : esc(t('enceladus.trace'))}</td></tr>`).join('');
    box.insertAdjacentHTML('beforeend', `<table class="samples"><thead><tr><th scope="col">${esc(t('enceladus.table.n'))}</th><th scope="col">${esc(t('enceladus.table.where'))}</th><th scope="col">${esc(t('enceladus.table.kind'))}</th><th scope="col">${esc(t('enceladus.table.salt'))}</th></tr></thead><tbody>${rows}</tbody></table>`);
    const clear = document.createElement('button'); clear.type = 'button'; clear.className = 'btn'; clear.textContent = t('enceladus.clear');
    clear.addEventListener('click', () => { samples.length = 0; renderSamples(); });
    box.append(clear);
  }
  box.insertAdjacentHTML('beforeend', `<p class="note">${esc(t('enceladus.practice_note', { low: R.low, high: R.high, unit: R.unit, step: step.value, step_unit: step.unit }))}</p>`);
}

// Europa: what is inside, and which liquids conduct
let conductPick = null, clockEl = null;
function renderTry() {
  if (worldKey !== 'europa') return;
  const box = $('tab-samples');
  box.innerHTML = '';
  insideGroups.splice(0).forEach((g) => g.isConnected && insideGroups.push(g));
  box.insertAdjacentHTML('beforeend', `<h3 class="section-head">${esc(t('europa.test_head'))}</h3><p>${esc(t('europa.test_help'))}</p>`);
  box.append(insideGroup('panel'));
  const resp = document.createElement('p');
  resp.className = 'response' + (view.ocean ? ' match' : '');
  resp.setAttribute('role', 'status');
  resp.textContent = view.ocean ? t('europa.response_ocean') : t('europa.response_ice');
  box.append(resp);
  clockEl = document.createElement('p'); clockEl.className = 'small muted';
  box.append(clockEl);
  box.insertAdjacentHTML('beforeend', `<h3 class="section-head">${esc(t('europa.conduct_head'))}</h3>`);
  const grid = document.createElement('div'); grid.className = 'conduct';
  const out = document.createElement('p'); out.setAttribute('role', 'status');
  for (const k of ['pure', 'ice', 'salt']) {
    const b = document.createElement('button'); b.type = 'button';
    b.setAttribute('aria-pressed', String(conductPick === k));
    b.innerHTML = `<span class="bulb${conductPick === k && k === 'salt' ? ' on' : ''}" aria-hidden="true"></span><span>${esc(t(`europa.conduct.${k}.name`))}</span>`;
    b.addEventListener('click', () => { conductPick = k; renderTry(); });
    grid.append(b);
  }
  if (conductPick) out.textContent = t(`europa.conduct.${conductPick}.result`);
  box.append(grid, out);
}

function updateClock() {
  if (!clockEl || worldKey !== 'europa' || !world.hours) return;
  const P = val('europa.field_reversal');
  clockEl.textContent = t('europa.clock', { h: world.hours().toFixed(1), p: P.value, unit: P.unit });
}

function describe() {
  const D = worldKey === 'enceladus' ? 'enceladus.describe.' : 'europa.describe.';
  const parts = [t(D + 'base')];
  if (worldKey === 'enceladus') parts.push(t(D + (view.plume ? 'plume_on' : 'plume_off')));
  else parts.push(t(D + (view.field ? 'field_on' : 'field_off')), t(D + (view.ocean ? 'inside_ocean' : 'inside_ice')));
  parts.push(t(D + (view.cut ? 'cut_on' : 'cut_off')));
  if (view.cut) for (const z of ZOOMS[worldKey] || []) if (z.when()) parts.push(t(z.hint, { label: t(z.open) }));
  parts.push(t('view.not_to_scale_note'));
  $('describe').textContent = parts.join(' ');
}

function about() {
  const rev = reviewMode();
  const made = rev ? t('about.made_by_review') : t('about.made_by', { author: CONFIG.author, affiliation: CONFIG.affiliation });
  $('dlg-about-title').textContent = t('about.title');
  const para = (list) => list.map((s) => `<p>${esc(s)}</p>`).join('');
  // "What this model leaves out": the simplifications, with sources for the one that is a science claim
  const link = (path, label) => { const v = val(path); return `<a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(label)}</a>`; };
  const leaves = `<h3>${esc(t('about.leaves_head'))}</h3><ul class="leaves">`
    + ['scale', 'nacl', 'grains', 'europa', 'heat'].map((k) => `<li>${esc(t('about.leaves.' + k))}</li>`).join('')
    + `</ul><p class="small">${t('about.leaves.sources', { europa: link('europa.ocean_heat', t('worlds.europa.name')), enceladus: link('enceladus.ocean_heat', t('worlds.enceladus.name')) })}</p>`;
  $('about-body').innerHTML = para([t('about.what'), t('about.scale'), t('about.values')]) + leaves
    + para([t('about.maps'), t('about.sound'), made, t('about.ai'), t('about.licence')]) + (rev ? '' : `<p class="small"><a href="${esc(CONFIG.repository)}" target="_blank" rel="noopener">${esc(CONFIG.repository)}</a> · <a href="${esc(CONFIG.orcid)}" target="_blank" rel="noopener">ORCID</a> · v${esc(CONFIG.version)}</p>`);
}
$('btn-about').addEventListener('click', () => { about(); $('dlg-about').showModal(); });
$('btn-graphics').addEventListener('click', () => { refreshTierButtons(); $('dlg-graphics').showModal(); });

// ---------------------------------------------------------------- close-ups of the boundaries inside a moon
// A button sits on the cut face at a boundary while the cutaway is open. It flies the camera in and opens a
// close-up drawn at the scale of molecules, with its evidence and its chemistry. Enceladus has two (the seafloor,
// and the crack where the spray starts); Europa has its ice–ocean boundary (only while the ocean is shown).
const minus = (x) => String(x).replace('-', '−');
const shape = (svg) => `<svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true">${svg}</svg>`;
const ZOOMS = {
  enceladus: [{
    anchor: 'seafloor', normal: 'seafloorNormal', when: () => true, path: 'enceladus.seafloor',
    open: 'zoom.open_seafloor', title: 'zoom.title_seafloor', scale: 'zoom.scale', describe: 'zoom.describe', hint: 'zoom.describe_hint',
    create: createSeafloor, offset: [0.28, -0.12, 0.9],
    evidence: [['ev_m1', 'measured'], ['ev_m2', 'measured'], ['ev_i1', 'inferred'], ['ev_i2', 'inferred'], ['ev_u1', 'unknown'], ['ev_u2', 'unknown']],
    legend: [
      ['<circle cx="11" cy="7" r="2" fill="#d9e6ee"/>', 'zoom.legend_dissolved'],
      ['<circle cx="11" cy="7" r="5" fill="#c9cdd1" stroke="#fff"/>', 'zoom.legend_grain'],
      ['<circle cx="8" cy="7" r="3.2" fill="#9fe0d0"/><circle cx="14" cy="7" r="3.2" fill="#9fe0d0"/>', 'zoom.legend_h2'],
    ],
    vars() {
      const T = val('enceladus.hydrothermal_temperature'), R = val('enceladus.silica_radius');
      return { t: `${T.value} ${T.unit}`, r_low: `${R.low}`, r_high: `${R.high} ${R.unit}` };
    },
  }, {
    anchor: 'spray', normal: 'sprayNormal', when: () => true, path: 'enceladus.spray_source',
    open: 'zoom.open_spray', title: 'zoom.title_spray', scale: 'zoom.scale_spray', describe: 'zoom.describe_spray', hint: 'zoom.describe_hint_spray',
    create: createSpray, offset: [0.22, -0.25, 0.9],
    evidence: [['ev_m1', 'measured'], ['ev_m2', 'measured'], ['ev_m3', 'measured'], ['ev_i1', 'inferred'], ['ev_i2', 'inferred'], ['ev_i3', 'inferred'], ['ev_u1', 'unknown'], ['ev_u2', 'unknown']],
    legend: [
      ['<rect x="10" y="6" width="2" height="2" fill="#e6f1f8"/>', 'zoom.legend_vapour'],
      ['<path d="M11 1.5l4 5.5-4 5.5-4-5.5z" fill="#f2b45a" stroke="#3a2508" stroke-width="0.8"/>', 'zoom.legend_rich'],
      ['<circle cx="11" cy="7" r="2.6" fill="#fff"/>', 'zoom.legend_poor'],
    ],
    vars() {
      const R = val('examples.spray_grain_radius');
      return {
        salt: fmt(val('enceladus.salt_rich_grain_salt')), vent: fmt(val('enceladus.near_vent_salt_rich_mass_share')),
        ering: fmt(val('enceladus.e_ring_salt_poor_share')), size: fmt(val('enceladus.salt_rich_grain_size')),
        d: `${2 * R.value} ${R.unit}`, pct: fmt(val('examples.salt_percent')),
      };
    },
  }],
  europa: [{
    anchor: 'iceOcean', normal: 'iceOceanNormal', when: () => view.ocean, path: 'europa.ice_ocean',
    open: 'zoom.open_ice', title: 'zoom.title_ice', scale: 'zoom.scale_ice', describe: 'zoom.describe_ice', hint: 'zoom.describe_hint_ice',
    create: createIceOcean, offset: [0.3, -0.12, 0.9],
    evidence: [['ev_m1', 'measured'], ['ev_m2', 'measured'], ['ev_m3', 'measured'], ['ev_i1', 'inferred'], ['ev_i2', 'inferred'], ['ev_i3', 'inferred'], ['ev_u1', 'unknown'], ['ev_u2', 'unknown']],
    legend: [
      ['<circle cx="11" cy="7" r="1.8" fill="#e6f1f8"/>', 'zoom.legend_water'],
      ['<circle cx="11" cy="7" r="3.4" fill="#f2b45a"/><path d="M9 7h4M11 5v4" stroke="#1b1208" stroke-width="1.1"/>', 'zoom.legend_na'],
      ['<circle cx="11" cy="7" r="5.2" fill="#8fd08f"/><path d="M8.4 7h5.2" stroke="#0f1f0f" stroke-width="1.3"/>', 'zoom.legend_cl'],
      ['<path d="M11 1.5l5 2.9v5.8l-5 2.9-5-2.9V4.4z" fill="#cfe0ea" stroke="#50789a"/>', 'zoom.legend_ice'],
      ['<ellipse cx="11" cy="7" rx="9" ry="4.5" fill="#1d5f9a" stroke="#fff" stroke-dasharray="3 2"/>', 'zoom.legend_inferred'],
    ],
    vars() {
      const T = val('examples.brine_temperature'), Y = val('europa.clipper_arrival'), E = val('chemistry.nacl_eutectic');
      return { T: `${minus(T.value)} ${T.unit}`, lens: fmt(val('europa.water_lenses')), year: `${Y.value}`, eut: `${minus(E.value)} ${E.unit}` };
    },
  }],
};
// one button per close-up, shown on the cut face of its own world
for (const list of Object.values(ZOOMS)) for (const z of list) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'hotspot'; b.hidden = true; b.textContent = t(z.open);
  b.addEventListener('click', () => openZoom(z));
  viewport.append(b); z.button = b;
}
const hsPos = new THREE.Vector3(), hsN = new THREE.Vector3(), hsTo = new THREE.Vector3();
let zoomOpen = false, closeup = null, fly = null, saved = null, lastZoom = null;
function updateHotspot() {
  const A = world && world.anchors;
  for (const [key, list] of Object.entries(ZOOMS)) for (const z of list) {
    let show = started && !zoomOpen && view.cut && key === worldKey && !!A && !!A[z.anchor] && z.when();
    if (show) {
      A[z.anchor](hsPos); A[z.normal](hsN);
      if (hsN.dot(hsTo.copy(camera.position).sub(hsPos).normalize()) < 0.1) show = false;
      hsPos.project(camera);
      if (hsPos.z > 1 || Math.abs(hsPos.x) > 1 || Math.abs(hsPos.y) > 1) show = false;
    }
    z.button.hidden = !show;
    if (show) {
      // the ring sits on the point; near the right edge the text goes to the ring's left, so it stays in view
      const W = viewport.clientWidth, x = (hsPos.x + 1) / 2 * W;
      z.button.classList.toggle('flip', x - 13.5 + z.button.offsetWidth > W - 6);
      z.button.style.left = x.toFixed(1) + 'px';
      z.button.style.top = ((1 - hsPos.y) / 2 * viewport.clientHeight).toFixed(1) + 'px';
    }
  }
}
// what the 3D labels must not cover: the corner text, the view controls when they sit on the scene, and the
// close-up buttons, as rectangles in the view's own pixels
const AVOID = ['.world-title', '#scale-tag', '#map-credit', '#view-controls'].map((q) => document.querySelector(q));
function labelAvoid() {
  const v = viewport.getBoundingClientRect(), out = [];
  const add = (el) => {
    if (!el || el.hidden || !el.offsetParent || !el.textContent.trim()) return;
    const r = el.getBoundingClientRect();
    if (r.width && r.height && r.bottom > v.top && r.top < v.bottom) out.push({ x: r.left - v.left, y: r.top - v.top, r: r.right - v.left, b: r.bottom - v.top });
  };
  AVOID.forEach(add);
  for (const list of Object.values(ZOOMS)) for (const z of list) add(z.button);
  return out;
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
function openZoom(z) {
  if (zoomOpen || !world || !world.anchors[z.anchor]) return;
  zoomOpen = true; lastZoom = z; z.button.hidden = true;
  saved = { pos: camera.position.clone(), target: controls.target.clone(), min: controls.minDistance };
  controls.minDistance = 0.4;
  const pt = new THREE.Vector3(); world.anchors[z.anchor](pt);
  flyTo(pt.clone().add(new THREE.Vector3(...z.offset)), pt, 1.2, () => showZoom(z));
}
function showZoom(z) {
  const vars = z.vars();
  $('dlg-zoom-title').textContent = t(z.title);
  const ev = ([k, kind]) => `<li><span class="ev-tag ev-${kind}">${esc(t('zoom.' + kind))}</span> ${esc(t(`explain.${z.path}.${k}`, vars))}</li>`;
  $('zoom-body').innerHTML =
    `<div class="zoom-stage" tabindex="0" role="group" aria-label="${esc(t(z.title))}"><canvas id="zoom-canvas" role="img" aria-label="${esc(t(z.describe))}"></canvas></div>`
    + `<p class="small muted zoom-swipe">${esc(t('zoom.swipe'))}</p>`
    + `<div class="zoom-row"><button type="button" class="btn" id="zoom-play"></button><p class="small muted">${esc(t(z.scale))}</p></div>`
    + `<ul class="zoom-legend">${z.legend.map(([svg, key]) => `<li>${shape(svg)}${esc(t(key))}</li>`).join('')}</ul>`
    + `<h3 class="ex-head">${esc(t('zoom.evidence_head'))}</h3><ul class="zoom-evidence">${z.evidence.map(ev).join('')}</ul>`
    + `<div class="exbox zoom-explain">${explainHTML(z.path, val(z.path), vars)}</div>`;
  closeup = z.create($('zoom-canvas'), vars, reducedMotion || view.paused);
  const play = $('zoom-play');
  const setPlay = () => { play.textContent = closeup.running ? t('zoom.pause') : t('zoom.play'); };
  play.addEventListener('click', () => { closeup.running ? closeup.pause() : closeup.play(); setPlay(); });
  setPlay();
  $('dlg-zoom').showModal();
}
$('dlg-zoom-close').textContent = t('zoom.close');
$('dlg-zoom').addEventListener('close', () => {
  if (closeup) { closeup.dispose(); closeup = null; }
  $('zoom-body').innerHTML = '';
  if (saved) {
    const s = saved; saved = null;
    flyTo(s.pos, s.target, 1.0, () => { controls.minDistance = s.min; zoomOpen = false; if (lastZoom) { updateHotspot(); lastZoom.button.focus(); } });
  } else zoomOpen = false;
});

// ---------------------------------------------------------------- entering a world
function enterWorld(k) {
  conductPick = null;
  if (sound.playing) sound.stop();
  buildWorld(k, false);
  sound.setWorld(k); sound.plume(view.plume);
  $('world-name').textContent = t(`worlds.${k}.name`);
  $('world-host').textContent = t(`worlds.${k}.host`);
  insideGroups.length = 0;
  worldButtons(); viewControls(); tabs(); renderData();
  if (k === 'enceladus') renderSamples(); else renderTry();
  describe();
}

function start(k) {
  started = true;
  document.body.classList.remove('starting');
  $('start').hidden = true;
  applySize();
  enterWorld(k);
  $('world-name').tabIndex = -1;
  $('world-name').focus();
}

// ---------------------------------------------------------------- loop
const timer = new THREE.Timer();
const camDir = new THREE.Vector3(), sndPos = new THREE.Vector3(), sndDir = new THREE.Vector3();
timer.connect(document);
let fpsAcc = 0, fpsN = 0, fps = 0, lowSince = 0, clockT = 0;
function frame(ts) {
  timer.update(ts);
  const dt = Math.min(timer.getDelta(), 0.1);
  if (benchmarking && !document.hidden) frameTimes.push(dt * 1000);
  stepFly();
  controls.update();
  const moving = !view.paused || !started;
  if (!world) return;
  world.update(dt, moving, renderer.getPixelRatio());
  if (view.sound) {
    // the listener rides with the camera; the hiss sits at the cracks, the hum at Europa
    camera.getWorldDirection(camDir);
    sound.listener(camera.position.toArray(), camDir.toArray(), camera.up.toArray());
    if (world.anchors.stripes) { world.anchors.stripes(sndPos); world.anchors.stripesNormal(sndDir); sound.placeHiss(sndPos.toArray(), sndDir.toArray()); }
    if (world.swing) { sound.field(world.swing(), world.fieldShown()); sound.placeHum([0, 0, 0]); }
  }
  if (!started) camera.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), reducedMotion ? 0 : dt * 0.02);
  updateHotspot();
  labels.update(view.labels && started, viewport.clientWidth, viewport.clientHeight, labelAvoid());
  post.render();

  // in Auto, lower the render scale, then the tier, if the frame rate stays low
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
  clockT -= dt;
  if (clockT < 0) { clockT = 0.25; updateClock(); }
}

// ---------------------------------------------------------------- go
const urlTier = TIERS[params.get('tier')] ? params.get('tier') : null;
const savedTier = TIERS[prefs.tier] ? prefs.tier : null;
const startTier = urlTier || savedTier || 'medium';
auto = !urlTier && !savedTier;
const urlWorld = ['enceladus', 'europa'].includes(params.get('world')) ? params.get('world') : null;

worldButtons();
renderer.setAnimationLoop(frame);
setStatus(t('start.checking'));   // the world buttons take a click from now on (see chooseStart)
setTier(startTier).then(() => {
  refreshTierButtons();
  if (urlWorld) { startLocked = false; pendingStart = null; start(urlWorld); }
  else if (auto) runBenchmark(true);
  else { setStatus(t('start.status_chosen', { tier: t('tiers.' + tierKey) })); lockStart(false); }
  window.__ssc.ready = true;
});

// for automated checks
window.__ssc = { setTier, enterWorld: (k) => (started ? enterWorld(k) : start(k)), view, ready: false,
  get tier() { return tierKey; }, get fps() { return fps; }, get realMaps() { return !!(world && world.realMap); } };

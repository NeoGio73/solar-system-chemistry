// The tool: start screen with the graphics check, the two worlds, view controls, the data panel, samples,
// the text view and the dialogs. Address options:
//   ?tier=ultra|high|medium|low  start on a tier (skips the check)
//   ?world=enceladus|europa start in a world (skips the start screen)
//   ?review=1               hide the author's name (copy for double-blind review)
import * as THREE from 'three';
import { TIERS } from './engine.js';
import { t, val, fmt, esc, reviewMode, CONFIG } from './text.js';
import { loadMaps } from './common.js';
import { createEnceladus } from './enceladus.js';
import { createEuropa } from './europa.js';
import { sound, loadRecordings } from './sound.js';
import { createSeafloor, createIceOcean, createSpray } from './closeup.js';
import { createShell, $, reducedMotion } from './shell.js';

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

// ---------------------------------------------------------------- state
const view = { cut: false, labels: true, plume: true, field: true, ocean: true, paused: reducedMotion, sound: false };
const samples = [];
let worldKey = 'enceladus', world = null, maps = null;

// ---------------------------------------------------------------- the shared stage, tiers, loop and close-ups
const shell = createShell({
  view, worlds: ['enceladus', 'europa'],
  worldName: (k) => t(`worlds.${k}.name`),
  worldKey: () => worldKey, world: () => world,
  loadTierMaps: async (key) => { maps = await loadMaps(key, { base: '../' }); },
  buildWorld: (k, keep) => buildWorld(k, keep),
  onStart: (k) => enterWorld(k),
  enterWorld: (k) => enterWorld(k),
  describe: () => describe(),
  onFrame,
});
const { scene, camera, controls, SUN, planes, labels } = shell;

// ---------------------------------------------------------------- worlds
function buildWorld(key, keepCamera) {
  const T = TIERS[shell.tierKey];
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
      b.addEventListener('click', () => shell.chooseStart(k));
      sw.append(b);
    }
  }
}


function viewControls() {
  const box = $('view-controls');
  box.innerHTML = '';
  box.append(shell.toggle(t('view.cutaway'), 'cut', (on) => world.setCut(on)));
  box.append(shell.toggle(t('view.labels'), 'labels'));
  if (worldKey === 'enceladus') box.append(shell.toggle(t('view.plume'), 'plume', (on) => { world.setPlume(on); sound.plume(on); }));
  else {
    box.append(shell.toggle(t('view.field'), 'field', (on) => world.setField(on)));
    box.append(insideGroup('view'));
  }
  // a toggle chip like the others: a fixed label, ticked (aria-pressed) while motion is paused
  box.append(shell.toggle(t('view.pause'), 'paused'));
  // sound starts off every time; the About box and the Listen card say what is real and what is mood
  const snd = shell.toggle(t('view.sound'), 'sound', (on) => { sound.set(on); if (on) { sound.setWorld(worldKey); sound.plume(view.plume); } renderListen(); });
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
  shell.makeTabs([['data', t('panel.tabs.data')], ['samples', worldKey === 'enceladus' ? t('panel.tabs.samples') : t('panel.tabs.try')], ['describe', t('panel.tabs.describe')]]);
}
const card = (title, path, text) => shell.card(title, path, text);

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

// ---------------------------------------------------------------- close-ups of the boundaries inside a moon
// A button sits on the cut face at a boundary while the cutaway is open. It flies the camera in and opens a
// close-up drawn at the scale of molecules, with its evidence and its chemistry. Enceladus has two (the seafloor,
// and the crack where the spray starts); Europa has its ice–ocean boundary (only while the ocean is shown).
const minus = (x) => String(x).replace('-', '−');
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
for (const [key, list] of Object.entries(ZOOMS)) for (const z of list) {
  shell.addZoom({
    anchor: z.anchor, normal: z.normal, offset: z.offset, label: t(z.open),
    visible: () => view.cut && key === worldKey && z.when(),
    show() {
      const vars = z.vars();
      const canvas = shell.zoomBody({ title: t(z.title), describe: t(z.describe), scale: t(z.scale), path: z.path, vars,
        evidence: z.evidence, legend: z.legend.map(([svg, k]) => [svg, t(k)]) });
      return z.create(canvas, vars, reducedMotion || view.paused);
    },
  });
}
$('dlg-zoom-close').textContent = t('zoom.close');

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

// ---------------------------------------------------------------- per-frame extras: sound and the Europa clock
const camDir = new THREE.Vector3(), sndPos = new THREE.Vector3(), sndDir = new THREE.Vector3();
let clockT = 0;
function onFrame(dt) {
  if (view.sound) {
    // the listener rides with the camera; the hiss sits at the cracks, the hum at Europa
    camera.getWorldDirection(camDir);
    sound.listener(camera.position.toArray(), camDir.toArray(), camera.up.toArray());
    if (world.anchors.stripes) { world.anchors.stripes(sndPos); world.anchors.stripesNormal(sndDir); sound.placeHiss(sndPos.toArray(), sndDir.toArray()); }
    if (world.swing) { sound.field(world.swing(), world.fieldShown()); sound.placeHum([0, 0, 0]); }
  }
  clockT -= dt;
  if (clockT < 0) { clockT = 0.25; updateClock(); }
}

// ---------------------------------------------------------------- go
worldButtons();
shell.run();

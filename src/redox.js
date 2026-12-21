// Lesson 3, Rust, Peroxide and Hydrogen (redox/index.html): oxidation and reduction on four worlds, from rusted Mars
// to hydrocarbon Titan. The start screen with the graphics check, the worlds, the view controls, the panel (data,
// redox ladder, numbered procedure, text view), the close-up of Europa's ice, and the dialogs. It is built on the
// shared shell (src/shell.js) and reuses lesson 2's Mars and lesson 1's Europa scenes unchanged.
// Address options:
//   ?tier=ultra|high|medium|low     start on a tier (skips the check)
//   ?world=mars|europa|io|titan     start in a world (skips the start screen)
//   ?level=organic                  the organic level (default: intro); never stored
//   ?review=1                       hide the author's name (copy for double-blind review)
import { TIERS } from './engine.js';
import { t, val, fmt, esc, numText, reviewMode, CONFIG, keepReview } from './text.js';
import { loadMaps } from './common.js';
import { createMars } from './planets.js';
import { createEuropa } from './europa.js';
import { createIo } from './io.js';
import { createTitan } from './titan.js';
import { redoxLadderSVG } from './redoxladder.js';
import { createEuropaIce } from './peroxide.js';
import { createIoVent } from './ioplume.js';
import { createRustGrain } from './rustgrain.js';
import { createShell, $, params, reducedMotion } from './shell.js';

const WORLDS = ['mars', 'europa', 'io', 'titan'];
const R = (k, vars) => t('redox.' + k, vars);

let level = params.get('level') === 'organic' ? 'organic' : 'intro';

// ---------------------------------------------------------------- static text
document.title = `${R('title')} · ${CONFIG.title}`;
$('brand-title').textContent = R('title');
$('brand-sub').textContent = R('subtitle');
$('start-eyebrow').textContent = R('start.eyebrow');
$('start-title').textContent = R('title');
$('start-lead').textContent = R('start.lead');
$('start-choose').textContent = R('start.choose');
$('start-graphics').textContent = t('start.graphics');
$('start-level').textContent = R('start.level');
$('btn-prelab').textContent = R('top.prelab');
$('start-prelab').textContent = R('start.prelab');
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

function prelabHref() { return keepReview(`prelab/index.html${level === 'organic' ? '?level=organic' : ''}`); }
function setLevel(k) {
  level = k;
  const u = new URL(location.href);
  if (k === 'organic') u.searchParams.set('level', 'organic'); else u.searchParams.delete('level');
  try { history.replaceState(null, '', u); } catch (e) { /* a page opened from a folder may refuse: fine */ }
  levelButtons();
  if (shell.started) { renderData(); renderLadder(); describe(); }
}
function levelButtons() {
  for (const id of ['level-start', 'level-top']) {
    const bar = $(id);
    bar.setAttribute('aria-label', R('level.label'));
    if (!bar.childElementCount) {
      for (const k of ['intro', 'organic']) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'chip'; b.dataset.level = k; b.textContent = R('level.' + k);
        b.addEventListener('click', () => setLevel(k));
        bar.append(b);
      }
    }
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.level === level)));
  }
  $('level-note').textContent = R('start.level_note_' + level);
  $('btn-prelab').href = prelabHref(); $('start-prelab').href = prelabHref();
}

// ---------------------------------------------------------------- state
const view = { cut: false, labels: true, plume: true, haze: true, paused: reducedMotion };
let worldKey = 'mars', world = null, maps = { redox: null, acids: null, ocean: null };
const done = { s1: false, s2: false, s3: false, s4: false, s5: false, s6: false };
let hazeOffSeen = false;

// ---------------------------------------------------------------- the shared stage, tiers, loop and close-ups
const shell = createShell({
  view, worlds: WORLDS, hemi: 0.22,
  worldName: (k) => R(`worlds.${k}.name`),
  worldKey: () => worldKey, world: () => world,
  // this lesson's maps (Io, Titan), lesson 2's (Mars) and lesson 1's (Europa, Jupiter), the first time a tier is used
  loadTierMaps: async (key) => {
    const [redox, acids, ocean] = await Promise.all([loadMaps(key, { set: 'redox', base: '../' }), loadMaps(key, { set: 'acids', base: '../' }), loadMaps(key, { base: '../' })]);
    maps = { redox, acids, ocean };
  },
  buildWorld: (k, keep) => buildWorld(k, keep),
  onStart: (k) => { tabs(); enterWorld(k); },
  enterWorld: (k) => enterWorld(k),
  describe: () => describe(),
});
const { scene, camera, controls, SUN, planes, labels } = shell;

// ---------------------------------------------------------------- worlds
function buildWorld(key, keepCamera) {
  const T = TIERS[shell.tierKey];
  if (!world) keepCamera = false;
  if (world) { scene.remove(world.root); world.dispose(); }
  labels.clear();
  worldKey = key;
  if (key === 'mars') world = createMars({ T, maps: maps.acids });
  else if (key === 'europa') {
    // lesson 1's Europa, with its magnetic field lines turned off: this lesson is about the ice and what it makes
    world = createEuropa({ T, sun: SUN, planes, period: val('europa.field_reversal').value, maps: maps.ocean });
    world.setField(false);
    // and without lesson 1's dashed line for Galileo's flyby
    world.root.traverse((o) => { if (o.material && o.material.isLineDashedMaterial) o.visible = false; });
  } else if (key === 'io') world = createIo({ T, sun: SUN, planes, maps: maps.redox });
  else world = createTitan({ T, maps: maps.redox });
  $('map-credit').textContent = world.realMap ? R(`worlds.${key}.map_credit`) : t('view.map_drawn');
  scene.add(world.root);
  world.setCut(view.cut);
  if (world.setPlume) world.setPlume(view.plume);
  if (world.setHaze) world.setHaze(view.haze, true);
  if (!keepCamera) {
    camera.position.fromArray(world.camera.pos);
    controls.target.fromArray(world.camera.target);
    controls.update();
  }
  addLabels();
}

function addLabels() {
  const An = world.anchors, cut = () => view.cut;
  if (worldKey === 'mars') {
    labels.add(R('labels.mars'), An.planet, { flat: true });
    labels.add(R('labels.phoenix'), An.site, { normal: An.siteNormal });
  } else if (worldKey === 'europa') {
    labels.add(R('labels.europa'), An.moon, { flat: true });
    labels.add(R('labels.tara'), An.chaos, { normal: An.chaosNormal, when: () => !view.cut });
    labels.add(R('labels.ice'), An.ice, { when: cut });
    labels.add(R('labels.ocean'), An.ocean, { when: cut });
    labels.add(R('labels.core'), An.core, { when: cut });
  } else if (worldKey === 'io') {
    labels.add(R('labels.io'), An.moon, { flat: true });
    labels.add(R('labels.plume'), An.plume, { when: () => view.plume && !view.cut });
    labels.add(R('labels.surface'), An.surface, { normal: An.surfaceNormal, when: () => !view.cut });
    labels.add(R('labels.mantle'), An.mantle, { when: cut });
    labels.add(R('labels.io_core'), An.core, { when: cut });
  } else {
    labels.add(R('labels.titan'), An.moon, { flat: true });
    labels.add(R('labels.haze'), An.haze, { when: () => view.haze });
    labels.add(R('labels.lakes'), An.lakes, { normal: An.lakesNormal, when: () => !view.haze });
    labels.add(R('labels.titan_surface'), An.surface, { normal: An.surfaceNormal, when: () => !view.haze });
  }
}

// ---------------------------------------------------------------- top bar and view controls
function worldButtons() {
  const pick = $('world-pick');
  pick.innerHTML = '';
  for (const k of WORLDS) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = R(`worlds.${k}.name`);
    b.setAttribute('aria-current', String(k === worldKey));
    b.addEventListener('click', () => { if (k !== worldKey) enterWorld(k); });
    pick.append(b);
  }
  const sw = $('start-worlds');
  if (!sw.childElementCount) {
    for (const k of WORLDS) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn primary'; b.dataset.world = k;
      b.innerHTML = `<span class="w">${esc(R(`worlds.${k}.name`))}</span><span class="h">${esc(R(`worlds.${k}.pick`))}</span>`;
      b.addEventListener('click', () => shell.chooseStart(k));
      sw.append(b);
    }
  }
}

function viewControls() {
  const box = $('view-controls');
  box.innerHTML = '';
  if (worldKey === 'europa' || worldKey === 'io') box.append(shell.toggle(R('view.cutaway'), 'cut', (on) => { world.setCut(on); progress(); }));
  if (worldKey === 'io') box.append(shell.toggle(R('view.plume'), 'plume', (on) => world.setPlume(on)));
  if (worldKey === 'titan') box.append(shell.toggle(R('view.haze'), 'haze', (on) => { world.setHaze(on); if (!on) hazeOffSeen = true; progress(); }));
  box.append(shell.toggle(t('view.labels'), 'labels'));
  box.append(shell.toggle(t('view.pause'), 'paused'));
}

// ---------------------------------------------------------------- panel
const TABS = ['data', 'ladder', 'procedure', 'describe'];
let selectTab = () => {};
function tabs() {
  selectTab = shell.makeTabs(TABS.map((id) => [id, R('tabs.' + id)]), (id) => { if (id === 'ladder') { done.s6 = true; renderProcedure(); } });
}
const card = (title, path, text, onSource) => shell.card(title, path, text, onSource);
const num = (path) => { const v = val(path); return `${v.qualifier ? v.qualifier + ' ' : ''}${numText(v)}${v.unit ? ' ' + v.unit : ''}`.replace(/(^|\s)-(\d)/g, '$1−$2'); };
const bare = (path) => numText(val(path)).replace(/^-/, '−');

function renderData() {
  const box = $('tab-data');
  box.innerHTML = '';
  const p = document.createElement('p'); p.className = 'intro'; p.textContent = R('intro.' + worldKey); box.append(p);
  const C = (k) => R('cards.' + k);
  const org = level === 'organic';
  const text = (path) => val(path).value;
  const list = [];
  if (worldKey === 'mars') {
    list.push(card(C('mars_red'), 'mars.red_dust', text('mars.red_dust')),
      card(C('mars_hematite'), 'mars.hematite', text('mars.hematite')),
      card(C('mars_rust'), 'worked.rust_o2_g', R('cards.mars_rust_text', { fe: num('examples.metal_part_g'), o2: num('worked.rust_o2_g'), rust: num('worked.rust_fe2o3_g') })),
      card(C('mars_perchlorate'), 'mars.perchlorate', R('cards.mars_perchlorate_text', { mm: num('mars.perchlorate') }), () => { done.s1 = true; renderProcedure(); }));
    if (org) list.push(card(C('mars_e'), 'chemistry.e_clo4', R('cards.mars_e_text', { e: num('chemistry.e_clo4') })));
  } else if (worldKey === 'europa') {
    list.push(card(C('eu_h2o2'), 'worked.ice_h2o2_g', R('cards.eu_h2o2_text', { pct: num('europa.h2o2_abundance'), g: num('worked.ice_h2o2_g'), kg: num('examples.ice_kg') })),
      card(C('eu_where'), 'europa.h2o2_where', text('europa.h2o2_where')),
      card(C('eu_co2'), 'europa.h2o2_co2_r', R('cards.eu_co2_text', { r: bare('europa.h2o2_co2_r') })),
      card(C('eu_how'), 'europa.radiolysis', text('europa.radiolysis')),
      card(C('eu_acid'), 'europa.sulfuric_acid', text('europa.sulfuric_acid')),
      card(C('eu_battery'), 'europa.oxidant_delivery', text('europa.oxidant_delivery')),
      card(C('ganymede'), 'ganymede.h2o2_why_poles', R('cards.ganymede_text', { lat: num('ganymede.h2o2_latitude'), x: bare('worked.europa_over_ganymede') }), () => { done.s3 = true; renderProcedure(); }),
      card(C('enc_h2'), 'enceladus.hydrogen', R('cards.enc_h2_text')));
    if (org) list.push(card(C('eu_cell'), 'worked.h2o2_fe_dg', R('cards.eu_cell_text', { e: num('worked.h2o2_fe_cell'), g: num('worked.h2o2_fe_dg') })));
  } else if (worldKey === 'io') {
    list.push(card(C('io_so2'), 'io.so2_share', R('cards.io_so2_text', { pct: `${numText(val('io.so2_share'))} %`, so: text('io.so_share') })),
      card(C('io_states'), 'io.sulfur_states', text('io.sulfur_states')),
      card(C('io_so'), 'io.so_volcano', text('io.so_volcano')),
      card(C('io_s2'), 'io.s2_plume', text('io.s2_plume')),
      card(C('io_core'), 'worked.io_core_volume_pct', R('cards.io_core_text', { pct: num('worked.io_core_volume_pct') })));
  } else {
    list.push(card(C('titan_methane'), 'titan.methane_surface', R('cards.titan_methane_text', { pct: num('titan.methane_surface') })),
      card(C('titan_h2'), 'titan.h2_mole_fraction', R('cards.titan_h2_text', { x: bare('titan.h2_mole_fraction') })),
      card(C('titan_down'), 'titan.h2_down', R('cards.titan_down_text', { r: num('titan.h2_down') })),
      card(C('titan_c2h2'), 'titan.acetylene_missing', text('titan.acetylene_missing')),
      card(C('titan_later'), 'titan.acetylene_later', text('titan.acetylene_later')),
      card(C('titan_life'), 'worked.titan_kj', R('cards.titan_life_text', { e: num('titan.life_energy'), g: num('examples.acetylene_g'), kj: num('worked.titan_kj') })),
      card(C('titan_caution'), 'titan.life_caution', text('titan.life_caution')));
  }
  box.append(...list);
}

function renderLadder() {
  const box = $('tab-ladder');
  box.innerHTML = `<h3 class="section-head">${esc(R('ladder.head'))}</h3><p class="small muted">${esc(R('ladder.help_' + level))}</p>` + redoxLadderSVG(level);
}

// the numbered procedure beside the 3D view: each step number turns green, with a tick, when its step is done
function progress() {
  if (worldKey === 'titan' && hazeOffSeen) done.s5 = true;
  renderProcedure();
}
function renderProcedure() {
  const box = $('tab-procedure');
  const keys = Object.keys(done);
  const items = keys.map((k, i) => `<li class="step${done[k] ? ' done' : ''}"><span class="n" aria-hidden="true">${i + 1}</span>`
    + `<span class="what">${esc(R('procedure.' + k))}${done[k] ? ` <span class="sr-done">✓ ${esc(R('procedure.done'))}</span>` : ''}</span></li>`).join('');
  const all = keys.every((k) => done[k]);
  box.innerHTML = `<h3 class="section-head">${esc(R('procedure.head'))}</h3><p class="small muted">${esc(R('procedure.help'))}</p>`
    + `<ol class="procedure">${items}</ol>` + (all ? `<p class="response match" role="status">${esc(R('procedure.end'))}</p>` : '');
}

function describe() {
  const parts = [R('describe.' + worldKey)];
  if (worldKey === 'europa' || worldKey === 'io') parts.push(R(`describe.${worldKey}_${view.cut ? 'cut_on' : 'cut_off'}`));
  if (worldKey === 'titan') parts.push(R(`describe.titan_haze_${view.haze ? 'on' : 'off'}`));
  if (worldKey === 'europa' && !view.cut) parts.push(R('describe.zoom_hint', { label: R('zoom.open') }));
  if (worldKey === 'io' && view.plume && !view.cut) parts.push(R('describe.io_zoom_hint', { label: R('ioz.open') }));
  if (worldKey === 'mars') parts.push(R('describe.mars_zoom_hint', { label: R('rustz.open') }));
  parts.push(t('view.not_to_scale_note'));
  $('describe').textContent = parts.join(' ');
}

function about() {
  const rev = reviewMode();
  const made = rev ? t('about.made_by_review') : t('about.made_by', { author: CONFIG.author, affiliation: CONFIG.affiliation });
  $('dlg-about-title').textContent = R('about.title');
  const para = (list) => list.map((s) => `<p>${esc(s)}</p>`).join('');
  const leaves = `<h3>${esc(R('about.leaves_head'))}</h3><ul class="leaves">`
    + ['scale', 'plume', 'haze', 'e'].map((k) => `<li>${esc(R('about.leaves.' + k))}</li>`).join('') + '</ul>';
  $('about-body').innerHTML = para([R('about.what'), t('about.scale')]) + leaves
    + para([R('about.maps'), made, t('about.ai'), t('about.licence')]) + (rev ? '' : `<p class="small"><a href="${esc(CONFIG.repository)}" target="_blank" rel="noopener">${esc(CONFIG.repository)}</a> · <a href="${esc(CONFIG.orcid)}" target="_blank" rel="noopener">ORCID</a> · v${esc(CONFIG.version)}</p>`);
}
$('btn-about').addEventListener('click', () => { about(); $('dlg-about').showModal(); });

// ---------------------------------------------------------------- the close-up of Europa's surface ice at Tara Regio
const iceZoom = shell.addZoom({
  anchor: 'chaos', normal: 'chaosNormal', offset: [0.2, 0.15, 0.9], label: R('zoom.open'),
  visible: () => !view.cut && worldKey === 'europa',
  show() {
    $('dlg-zoom-close').textContent = R('zoom.close');
    const Z = (k, v) => esc(R('zoom.' + k, v));
    const vars = { r: bare('europa.h2o2_co2_r') };
    const btn = (on) => `<button type="button" class="btn" data-co2="${on}" aria-pressed="${!on}">${Z(on ? 'co2_on' : 'co2_off')}</button>`;
    const canvas = shell.zoomBody({ title: R('zoom.title'), describe: R('zoom.describe'), scale: R('zoom.scale'), path: 'europa.radiolysis', vars,
      evidence: [['ev_m1', 'measured'], ['ev_m2', 'measured'], ['ev_i1', 'inferred'], ['ev_i2', 'inferred'], ['ev_u1', 'unknown'], ['ev_u2', 'unknown']],
      legend: [
        ['<circle cx="11" cy="7" r="3.4" fill="#eef4f8"/>', R('zoom.legend_water')],
        ['<path d="M5 2l5 5-5 5-5-5z M17 2l5 5-5 5-5-5z" fill="#e8c64a" stroke="#1a1406"/>', R('zoom.legend_h2o2')],
        ['<rect x="1" y="4" width="20" height="6" rx="3" fill="#9fd3a8" stroke="#123018"/>', R('zoom.legend_co2')],
        ['<path d="M2 12L20 2" stroke="#8fd0f4" stroke-width="2"/>', R('zoom.legend_hit')],
      ],
      extra: `<div class="zoom-row" role="group" aria-label="${Z('co2_label')}"><span class="small">${Z('co2_label')}</span>${btn(false)}${btn(true)}</div>`
        + '<p class="small" id="zoom-readout" aria-live="polite"></p>' });
    const closeup = createEuropaIce(canvas, reducedMotion || view.paused);
    const readout = () => { $('zoom-readout').textContent = R('zoom.readout', { which: R(closeup.withCO2 ? 'zoom.co2_on' : 'zoom.co2_off'), n: closeup.made }); };
    const timer = setInterval(readout, 500);
    document.querySelectorAll('#zoom-body [data-co2]').forEach((b) => b.addEventListener('click', () => {
      closeup.setCO2(b.dataset.co2 === 'true');
      document.querySelectorAll('#zoom-body [data-co2]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      readout();
    }));
    readout();
    done.s2 = true; renderProcedure();
    return { ...closeup, dispose() { clearInterval(timer); closeup.dispose(); }, play: closeup.play, pause: closeup.pause, get running() { return closeup.running; } };
  },
});
$('dlg-zoom-close').textContent = R('zoom.close');

// ---------------------------------------------------------------- the close-up of a soil grain at the Phoenix site
const rustZoom = shell.addZoom({
  anchor: 'site', normal: 'siteNormal', offset: [0.15, 0.15, 0.9], label: R('rustz.open'),
  visible: () => worldKey === 'mars',
  show() {
    $('dlg-zoom-close').textContent = R('rustz.close');
    const Z = (k, v) => esc(R('rustz.' + k, v));
    const btn = (on) => `<button type="button" class="btn" data-water="${on}" aria-pressed="${!on}">${Z(on ? 'water_on' : 'water_off')}</button>`;
    const canvas = shell.zoomBody({ title: R('rustz.title'), describe: R('rustz.describe'), scale: R('rustz.scale'), path: 'mars.red_dust', vars: {},
      evidence: [['ev_m1', 'measured'], ['ev_m2', 'measured'], ['ev_m3', 'measured'], ['ev_i1', 'inferred'], ['ev_i2', 'inferred'], ['ev_u1', 'unknown'], ['ev_u2', 'unknown']],
      legend: [
        ['<circle cx="11" cy="7" r="3.6" fill="#9aa8b2"/>', R('rustz.legend_fe2')],
        ['<path d="M11 2l5 5-5 5-5-5z" fill="#c4532c" stroke="#1a0c06"/>', R('rustz.legend_fe3')],
        ['<circle cx="8" cy="7" r="3" fill="#e06c62"/><circle cx="14" cy="7" r="3" fill="#e06c62"/>', R('rustz.legend_o2')],
        ['<circle cx="11" cy="7" r="3" fill="#5fb0e8"/>', R('rustz.legend_water')],
        ['<path d="M4 11L18 3" stroke="#f2d36b" stroke-width="2"/>', R('rustz.legend_e')],
      ],
      extra: `<div class="zoom-row" role="group" aria-label="${Z('water_label')}"><span class="small">${Z('water_label')}</span>${btn(false)}${btn(true)}</div>`
        + '<p class="small" id="zoom-readout" aria-live="polite"></p>' });
    const closeup = createRustGrain(canvas, reducedMotion || view.paused);
    const readout = () => { $('zoom-readout').textContent = R('rustz.readout', { which: R(closeup.withWater ? 'rustz.water_on' : 'rustz.water_off'), n: closeup.oxidized, total: closeup.total }); };
    const timer = setInterval(readout, 500);
    document.querySelectorAll('#zoom-body [data-water]').forEach((b) => b.addEventListener('click', () => {
      closeup.setWater(b.dataset.water === 'true');
      document.querySelectorAll('#zoom-body [data-water]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      readout();
    }));
    readout();
    return { ...closeup, dispose() { clearInterval(timer); closeup.dispose(); }, play: closeup.play, pause: closeup.pause, get running() { return closeup.running; } };
  },
});

// ---------------------------------------------------------------- the close-up of a volcanic vent on Io
const ioZoom = shell.addZoom({
  anchor: 'vent', normal: 'ventNormal', offset: [0.15, 0.2, 0.9], label: R('ioz.open'),
  visible: () => worldKey === 'io' && view.plume && !view.cut,
  show() {
    $('dlg-zoom-close').textContent = R('ioz.close');
    const Z = (k, v) => esc(R('ioz.' + k, v));
    const vars = { so2: num('io.so2_share') };
    const kinds = ['so2', 'so', 's2'];
    const btn = (k) => `<button type="button" class="btn" data-pick="${k}" aria-pressed="${k === ''}">${k ? Z('species.' + k) : Z('all')}</button>`;
    const canvas = shell.zoomBody({ title: R('ioz.title'), describe: R('ioz.describe'), scale: R('ioz.scale'), path: 'io.sulfur_states', vars,
      evidence: [['ev_m1', 'measured'], ['ev_m2', 'measured'], ['ev_m3', 'measured'], ['ev_i1', 'inferred'], ['ev_i2', 'inferred'], ['ev_u1', 'unknown'], ['ev_u2', 'unknown']],
      legend: [
        ['<path d="M11 2l6 10H5z" fill="#f4efe0" stroke="#0b0e11"/>', R('ioz.legend_so2')],
        ['<rect x="7" y="3" width="8" height="8" fill="#8fd0f4" stroke="#0b0e11"/>', R('ioz.legend_so')],
        ['<circle cx="8" cy="7" r="3.6" fill="#e8c64a" stroke="#0b0e11"/><circle cx="14" cy="7" r="3.6" fill="#e8c64a" stroke="#0b0e11"/>', R('ioz.legend_s2')],
        ['<circle cx="4" cy="7" r="3" fill="#d0503c"/><circle cx="10" cy="9" r="3" fill="#d0503c"/><circle cx="16" cy="7" r="3" fill="#d0503c"/>', R('ioz.legend_chain')],
      ],
      extra: `<div class="zoom-row" role="group" aria-label="${Z('pick_label')}"><span class="small">${Z('pick_label')}</span>${['', ...kinds].map(btn).join('')}</div>`
        + '<p class="small" id="zoom-readout" aria-live="polite"></p>' });
    const closeup = createIoVent(canvas, reducedMotion || view.paused);
    // sulfur's oxidation number in each gas comes from the sulfur ladder in the data
    const rungs = val('redox_ladder.sulfur').value;
    const oxOf = (formula) => { const r = rungs.find((x) => x.species.split(', ').includes(formula)); return r ? (r.ox > 0 ? `+${r.ox}` : String(r.ox).replace('-', '−')) : ''; };
    const notes = { so2: () => R('ioz.note_so2', { v: num('io.so2_share') }), so: () => R('ioz.note_so', { v: fmt(val('io.so_share')) }), s2: () => R('ioz.note_s2') };
    const readout = (k) => {
      $('zoom-readout').textContent = k ? R('ioz.readout', { formula: R('ioz.species.' + k), ox: oxOf(R('ioz.species.' + k)), note: notes[k]() }) : R('ioz.readout_all');
    };
    document.querySelectorAll('#zoom-body [data-pick]').forEach((b) => b.addEventListener('click', () => {
      closeup.setPick(b.dataset.pick);
      document.querySelectorAll('#zoom-body [data-pick]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      readout(b.dataset.pick);
      if (b.dataset.pick) { done.s4 = true; renderProcedure(); }
    }));
    readout('');
    return closeup;
  },
});

// ---------------------------------------------------------------- entering a world
function enterWorld(k) {
  if (view.cut && k !== 'europa' && k !== 'io') view.cut = false;
  buildWorld(k, false);
  $('world-name').textContent = R(`worlds.${k}.name`);
  $('world-host').textContent = R(`worlds.${k}.host`);
  worldButtons(); viewControls(); renderData(); renderLadder();
  progress(); describe();
}

// ---------------------------------------------------------------- go
worldButtons();
levelButtons();
shell.run({ openZoom: () => iceZoom.button.click(), zoomShown: () => !iceZoom.button.hidden, done, setLevel, selectTab: (i) => selectTab(i),
  get level() { return level; }, get haze() { return !!(world && world.hazeShown); } });

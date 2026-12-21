// Lesson 4, Fingerprints in the Light (light/index.html): light and atomic spectra on five worlds, from the Sun's
// dark lines to the window through Titan's haze. The start screen with the graphics check, the worlds, the view
// controls, the panel (data, spectroscope, numbered procedure, text view), and the dialogs. It is built on the
// shared shell (src/shell.js) and reuses lesson 1's Europa and lesson 3's Io and Titan scenes unchanged.
// Address options:
//   ?tier=ultra|high|medium|low             start on a tier (skips the check)
//   ?world=sun|io|europa|jupiter|titan      start in a world (skips the start screen)
//   ?level=general                          the General chemistry level (default: intro); never stored
//   ?review=1                               hide the author's name (copy for double-blind review)
import { TIERS } from './engine.js';
import { t, val, esc, numText, reviewMode, CONFIG, keepReview } from './text.js';
import { loadMaps } from './common.js';
import { createSun } from './sun.js';
import { createJupiter } from './jupiter.js';
import { createEuropa } from './europa.js';
import { createIo } from './io.js';
import { createTitan } from './titan.js';
import { createSpectroscope } from './spectroscope.js';
import { createSodiumGlow, createSaltIce, createAurora } from './lightzooms.js';
import { createShell, $, params, reducedMotion } from './shell.js';

const WORLDS = ['sun', 'io', 'europa', 'jupiter', 'titan'];
const L = (k, vars) => t('light.' + k, vars);

let level = params.get('level') === 'general' ? 'general' : 'intro';

// ---------------------------------------------------------------- static text
document.title = `${L('title')} · ${CONFIG.title}`;
$('brand-title').textContent = L('title');
$('brand-sub').textContent = L('subtitle');
$('start-eyebrow').textContent = L('start.eyebrow');
$('start-title').textContent = L('title');
$('start-lead').textContent = L('start.lead');
$('start-choose').textContent = L('start.choose');
$('start-graphics').textContent = t('start.graphics');
$('start-level').textContent = L('start.level');
$('btn-prelab').textContent = L('top.prelab');
$('start-prelab').textContent = L('start.prelab');
$('btn-graphics').textContent = t('top.graphics');
$('btn-about').textContent = t('top.about');
$('dlg-graphics-title').textContent = t('top.graphics');
$('dlg-graphics-close').textContent = t('about.close');
$('dlg-about-close').textContent = t('about.close');
$('dlg-source-close').textContent = t('about.close');
$('dlg-zoom-close').textContent = t('about.close');
$('scale-tag').textContent = t('view.not_to_scale');
$('scale-tag').title = t('view.not_to_scale_note');
$('world-pick').setAttribute('aria-label', t('top.world'));
$('view-controls').setAttribute('aria-label', t('view.controls'));

function prelabHref() { return keepReview(`prelab/index.html${level === 'general' ? '?level=general' : ''}`); }
function setLevel(k) {
  level = k;
  const u = new URL(location.href);
  if (k === 'general') u.searchParams.set('level', 'general'); else u.searchParams.delete('level');
  try { history.replaceState(null, '', u); } catch (e) { /* a page opened from a folder may refuse: fine */ }
  levelButtons();
  if (shell.started) { renderData(); spectro.render(level); describe(); }
}
function levelButtons() {
  for (const id of ['level-start', 'level-top']) {
    const bar = $(id);
    bar.setAttribute('aria-label', L('level.label'));
    if (!bar.childElementCount) {
      for (const k of ['intro', 'general']) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'chip'; b.dataset.level = k; b.textContent = L('level.' + k);
        b.addEventListener('click', () => setLevel(k));
        bar.append(b);
      }
    }
    bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.level === level)));
  }
  $('level-note').textContent = L('start.level_note_' + level);
  $('btn-prelab').href = prelabHref(); $('start-prelab').href = prelabHref();
}

// ---------------------------------------------------------------- state
const view = { cut: false, labels: true, plume: true, haze: true, aurora: true, spectrum: true, paused: reducedMotion };
let worldKey = 'sun', world = null, maps = { redox: null, ocean: null };
const done = { s1: false, s2: false, s3: false, s4: false, s5: false, s6: false };

// ---------------------------------------------------------------- the shared stage, tiers, loop
const shell = createShell({
  view, worlds: WORLDS, hemi: 0.22,
  worldName: (k) => L(`worlds.${k}.name`),
  worldKey: () => worldKey, world: () => world,
  // lesson 3's maps (Io, Titan) and lesson 1's (Europa, Jupiter), the first time a tier is used; the Sun is drawn
  loadTierMaps: async (key) => {
    const [redox, ocean] = await Promise.all([loadMaps(key, { set: 'redox', base: '../' }), loadMaps(key, { base: '../' })]);
    maps = { redox, ocean };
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
  if (key === 'sun') world = createSun({ T });
  else if (key === 'jupiter') world = createJupiter({ T, sun: SUN, maps: maps.ocean });
  else if (key === 'europa') {
    // lesson 1's Europa, without its magnetic field lines and Galileo's flyby line: this lesson is about its light
    world = createEuropa({ T, sun: SUN, planes, period: val('europa.field_reversal').value, maps: maps.ocean });
    world.setField(false);
    world.root.traverse((o) => { if (o.material && o.material.isLineDashedMaterial) o.visible = false; });
  } else if (key === 'io') world = createIo({ T, sun: SUN, planes, maps: maps.redox });
  else world = createTitan({ T, maps: maps.redox });
  $('map-credit').textContent = key === 'sun' ? L('sun_drawn') : world.realMap ? L(`worlds.${key}.map_credit`) : t('view.map_drawn');
  scene.add(world.root);
  world.setCut(false);
  if (world.setPlume) world.setPlume(view.plume);
  if (world.setHaze) world.setHaze(view.haze, true);
  if (world.setAurora) world.setAurora(view.aurora, true);
  if (world.setSpectrum) world.setSpectrum(view.spectrum);
  if (!keepCamera) {
    camera.position.fromArray(world.camera.pos);
    controls.target.fromArray(world.camera.target);
    controls.update();
  }
  addLabels();
}

function addLabels() {
  const An = world.anchors;
  if (worldKey === 'sun') {
    labels.add(L('labels.sun'), An.sun, { flat: true });
    labels.add(L('labels.surface'), An.surface, { normal: An.surfaceNormal });
    labels.add(L('labels.spectrum'), An.spectrum, { when: () => view.spectrum });
  } else if (worldKey === 'io') {
    labels.add(L('labels.io'), An.moon, { flat: true });
    labels.add(L('labels.plume'), An.plume, { when: () => view.plume });
  } else if (worldKey === 'europa') {
    labels.add(L('labels.europa'), An.moon, { flat: true });
    labels.add(L('labels.tara'), An.chaos, { normal: An.chaosNormal });
  } else if (worldKey === 'jupiter') {
    labels.add(L('labels.jupiter'), An.planet, { flat: true });
    labels.add(L('labels.aurora'), An.north, { normal: An.northNormal, when: () => view.aurora });
  } else {
    labels.add(L('labels.titan'), An.moon, { flat: true });
    labels.add(L('labels.haze'), An.haze, { when: () => view.haze });
    labels.add(L('labels.window'), An.surface, { normal: An.surfaceNormal, when: () => !view.haze });
  }
}

// ---------------------------------------------------------------- top bar and view controls
function worldButtons() {
  const pick = $('world-pick');
  pick.innerHTML = '';
  for (const k of WORLDS) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = L(`worlds.${k}.name`);
    b.setAttribute('aria-current', String(k === worldKey));
    b.addEventListener('click', () => { if (k !== worldKey) enterWorld(k); });
    pick.append(b);
  }
  const sw = $('start-worlds');
  if (!sw.childElementCount) {
    for (const k of WORLDS) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn primary'; b.dataset.world = k;
      b.innerHTML = `<span class="w">${esc(L(`worlds.${k}.name`))}</span><span class="h">${esc(L(`worlds.${k}.pick`))}</span>`;
      b.addEventListener('click', () => shell.chooseStart(k));
      sw.append(b);
    }
  }
}

function viewControls() {
  const box = $('view-controls');
  box.innerHTML = '';
  if (worldKey === 'sun') box.append(shell.toggle(L('view.spectrum'), 'spectrum', (on) => world.setSpectrum(on)));
  if (worldKey === 'io') box.append(shell.toggle(L('view.plume'), 'plume', (on) => world.setPlume(on)));
  if (worldKey === 'jupiter') box.append(shell.toggle(L('view.aurora'), 'aurora', (on) => world.setAurora(on)));
  if (worldKey === 'titan') box.append(shell.toggle(L('view.haze'), 'haze', (on) => world.setHaze(on)));
  box.append(shell.toggle(t('view.labels'), 'labels'));
  box.append(shell.toggle(t('view.pause'), 'paused'));
}

// ---------------------------------------------------------------- panel
const TABS = ['data', 'spectro', 'procedure', 'describe'];
let selectTab = () => {};
function tabs() {
  selectTab = shell.makeTabs(TABS.map((id) => [id, L('tabs.' + id)]), (id) => { if (id === 'spectro') spectro.render(level); });
}
const card = (title, path, text, onSource) => shell.card(title, path, text, onSource);
/** A value as shown: its number with its own significant figures and its unit. */
const num = (path, sig) => { const v = val(path); return `${v.qualifier ? v.qualifier + ' ' : ''}${numText(v, sig)}${v.unit ? ' ' + v.unit : ''}`.replace(/(^|\s)-(\d)/g, '$1−$2'); };
const step = (k) => () => { done[k] = true; renderProcedure(); };

function renderData() {
  const box = $('tab-data');
  box.innerHTML = '';
  const p = document.createElement('p'); p.className = 'intro'; p.textContent = L('intro.' + worldKey); box.append(p);
  const C = (k, v) => L('cards.' + k, v);
  const gen = level === 'general';
  const text = (path) => val(path).value;
  const list = [];
  if (worldKey === 'sun') {
    // each line as the source gives it, to 0.1 nm, with its unit from the data
    const FL = val('sun.fraunhofer'), F = Object.fromEntries(FL.value.map((l) => [l.name, `${l.nm.toFixed(1)} ${FL.unit}`]));
    list.push(card(C('sun_lines'), 'sun.fraunhofer', C('sun_lines_text', { c: F.C, f: F.F, d2: F.D2, d1: F.D1, e: F.E, h: F.H, k: F.K, a: F.A, b: F.B })),
      card(C('sun_helium'), 'sun.helium_1868', text('sun.helium_1868')),
      card(C('sun_helium_line'), 'sun.helium_line', C('sun_helium_line_text', { nm: num('sun.helium_line') }), step('s1')),
      card(C('sun_earth'), 'sun.helium_earth', C('sun_earth_text', { year: val('sun.helium_earth').value, isolated: val('sun.helium_isolated').value })));
    if (gen) list.push(card(C('sun_bohr'), 'worked.h_alpha_bohr', C('sun_bohr_text', { nm: num('worked.h_alpha_bohr'), meas: `${val('spectra.h').value.find((l) => l.nm > 600).nm} nm` })));
  } else if (worldKey === 'io') {
    list.push(card(C('io_sodium'), 'io.sodium_cloud', text('io.sodium_cloud')),
      card(C('io_glow'), 'io.sodium_excitation', text('io.sodium_excitation')),
      card(C('io_photon'), 'worked.na_photon_j', C('io_photon_text', { nm: num('spectra.na_d2'), j: num('worked.na_photon_j') })));
    if (gen) list.push(card(C('io_mole'), 'worked.na_photon_kjmol', C('io_mole_text', { kj: num('worked.na_photon_kjmol') })));
    list.push(card(C('io_so'), 'worked.so_photon_j', C('io_so_text', { um: num('io.so_wavelength'), j: num('worked.so_photon_j') })));
    if (gen) list.push(card(C('io_ie'), 'worked.na_ie_kjmol', C('io_ie_text', { ev: num('spectra.na_ie', 6), kj: num('worked.na_ie_kjmol') })));
  } else if (worldKey === 'europa') {
    list.push(card(C('eu_salt'), 'europa.nacl_band', C('eu_salt_text', { nm: num('europa.nacl_band') })));
    if (gen) list.push(card(C('eu_freq'), 'worked.nacl_freq', C('eu_freq_text', { nm: num('europa.nacl_band'), hz: num('worked.nacl_freq') })));
    list.push(card(C('eu_co2'), 'europa.co2_tara', text('europa.co2_tara')));
  } else if (worldKey === 'jupiter') {
    list.push(card(C('jup_aurora'), 'jupiter.aurora_lya', C('jup_aurora_text', { nm: num('jupiter.aurora_lya') })),
      card(C('jup_io'), 'jupiter.aurora_io', text('jupiter.aurora_io')),
      card(C('jup_space'), 'jupiter.aurora_space', text('jupiter.aurora_space'), step('s5')));
    if (gen) list.push(card(C('jup_bohr'), 'worked.lyman_alpha_bohr', C('jup_bohr_text', { nm: num('worked.lyman_alpha_bohr'), meas: num('jupiter.aurora_lya') })),
      card(C('jup_ie'), 'worked.h_ie_kjmol', C('jup_ie_text', { ev: num('spectra.h_ie', 6), kj: num('worked.h_ie_kjmol') })));
  } else {
    list.push(card(C('titan_window'), 'titan.window_938', val('titan.window_938').what),
      card(C('titan_methane'), 'titan.methane_surface', C('titan_methane_text', { pct: num('titan.methane_surface') })));
  }
  box.append(...list);
}

// ---------------------------------------------------------------- the spectroscope
const spectro = createSpectroscope($('tab-spectro'), {
  level,
  onEvent(name, n) {
    if (name === 'na_line') done.s2 = true;
    if (name === 'fingerprint' && n >= 2) done.s6 = true;
    renderProcedure(); describe();
  },
});

// the numbered procedure beside the 3D view: each step number turns green, with a tick, when its step is done
function renderProcedure() {
  const box = $('tab-procedure');
  const keys = Object.keys(done);
  const items = keys.map((k, i) => `<li class="step${done[k] ? ' done' : ''}"><span class="n" aria-hidden="true">${i + 1}</span>`
    + `<span class="what">${esc(L('procedure.' + k))}${done[k] ? ` <span class="sr-done">✓ ${esc(L('procedure.done'))}</span>` : ''}</span></li>`).join('');
  const all = keys.every((k) => done[k]);
  box.innerHTML = `<h3 class="section-head">${esc(L('procedure.head'))}</h3><p class="small muted">${esc(L('procedure.help'))}</p>`
    + `<ol class="procedure">${items}</ol>` + (all ? `<p class="response match" role="status">${esc(L('procedure.end'))}</p>` : '');
}

function describe() {
  const parts = [L('describe.' + worldKey)];
  if (worldKey === 'sun' && !view.spectrum) parts.push(L('describe.sun_spectrum_off'));
  if (worldKey === 'jupiter') parts.push(L(`describe.jupiter_aurora_${view.aurora ? 'on' : 'off'}`));
  if (worldKey === 'titan') parts.push(L(`describe.titan_haze_${view.haze ? 'on' : 'off'}`));
  const hint = { io: 'naz', europa: 'saltz', jupiter: 'auroz' }[worldKey];
  if (hint && (worldKey !== 'jupiter' || view.aurora)) parts.push(L('describe.zoom_hint', { label: L(hint + '.open') }));
  parts.push(t('view.not_to_scale_note'));
  $('describe').textContent = parts.join(' ') + '\n\n' + spectro.describe();
}

function about() {
  const rev = reviewMode();
  const made = rev ? t('about.made_by_review') : t('about.made_by', { author: CONFIG.author, affiliation: CONFIG.affiliation });
  $('dlg-about-title').textContent = L('about.title');
  const para = (list) => list.map((s) => `<p>${esc(s)}</p>`).join('');
  const leaves = `<h3>${esc(L('about.leaves_head'))}</h3><ul class="leaves">`
    + ['scale', 'sun', 'aurora', 'levels'].map((k) => `<li>${esc(L('about.leaves.' + k))}</li>`).join('') + '</ul>';
  $('about-body').innerHTML = para([L('about.what'), t('about.scale')]) + leaves
    + para([L('about.maps'), made, t('about.ai'), t('about.licence')]) + (rev ? '' : `<p class="small"><a href="${esc(CONFIG.repository)}" target="_blank" rel="noopener">${esc(CONFIG.repository)}</a> · <a href="${esc(CONFIG.orcid)}" target="_blank" rel="noopener">ORCID</a> · v${esc(CONFIG.version)}</p>`);
}
$('btn-about').addEventListener('click', () => { about(); $('dlg-about').showModal(); });


// ---------------------------------------------------------------- the close-ups (2D, at the scale of atoms)
const legendAtom = (fill) => `<circle cx="11" cy="7" r="2.6" fill="#9aa8b2"/><circle cx="11" cy="7" r="5.5" fill="none" stroke="#5B6672" stroke-dasharray="2 2"/><circle cx="15" cy="3" r="2" fill="${fill}"/>`;
const legendExcited = (col) => `<circle cx="11" cy="7" r="2.6" fill="#9aa8b2"/><circle cx="11" cy="7" r="6.5" fill="none" stroke="#5B6672" stroke-dasharray="2 2"/><circle cx="16" cy="2.5" r="2.4" fill="${col}" stroke="${col}"/>`;
const legendWave = (col, head = true) => `<path d="M1 7 q3 -4 6 0 t6 0 t6 0" fill="none" stroke="${col}" stroke-width="2"/>${head ? `<path d="M19 3 L22 7 L19 11 Z" fill="${col}"/>` : ''}`;
const wrap = (closeup, extra = {}) => ({ ...closeup, ...extra, play: closeup.play, pause: closeup.pause, get running() { return closeup.running; } });

shell.addZoom({
  anchor: 'surface', normal: 'surfaceNormal', offset: [0.2, 0.1, 0.9], label: L('naz.open'),
  visible: () => worldKey === 'io',
  show() {
    $('dlg-zoom-close').textContent = L('naz.close');
    const Z = (k, v) => esc(L('naz.' + k, v));
    const canvas = shell.zoomBody({ title: L('naz.title'), describe: L('naz.describe'), scale: L('naz.scale'), path: 'io.sodium_excitation', vars: {},
      evidence: [['ev_m1', 'measured'], ['ev_m2', 'measured'], ['ev_i1', 'inferred'], ['ev_i2', 'inferred'], ['ev_u1', 'unknown']],
      legend: [[legendAtom('#ECE8DF'), L('naz.legend_atom')], [legendExcited('#f2c200'), L('naz.legend_excited')],
        [legendWave('#22c06a'), L('naz.legend_sun')], [legendWave('#f2c200'), L('naz.legend_yellow')]],
      extra: `<div class="zoom-row"><label class="small" for="zoom-sun">${Z('sun_label')}</label><input type="range" id="zoom-sun" min="0" max="100" step="10" value="100"></div>`
        + '<p class="small" id="zoom-readout" aria-live="polite"></p>' });
    const closeup = createSodiumGlow(canvas, reducedMotion || view.paused);
    const readout = () => { $('zoom-readout').textContent = L('naz.readout', { pct: `${Math.round(closeup.sunlight * 100)} %`, n: closeup.glow }); };
    const timer = setInterval(readout, 500);
    const slider = $('zoom-sun');
    slider.setAttribute('aria-valuetext', `${slider.value} %`);
    slider.addEventListener('input', () => {
      closeup.setSunlight(Number(slider.value) / 100); slider.setAttribute('aria-valuetext', `${slider.value} %`); readout();
      if (Number(slider.value) <= 50) { done.s3 = true; renderProcedure(); }
    });
    readout();
    return wrap(closeup, { dispose() { clearInterval(timer); closeup.dispose(); } });
  },
});

shell.addZoom({
  anchor: 'chaos', normal: 'chaosNormal', offset: [0.2, 0.15, 0.9], label: L('saltz.open'),
  visible: () => worldKey === 'europa',
  show() {
    $('dlg-zoom-close').textContent = L('saltz.close');
    const Z = (k, v) => esc(L('saltz.' + k, v));
    const btn = (on) => `<button type="button" class="btn" data-salt="${on}" aria-pressed="${on}">${Z(on ? 'salt_on' : 'salt_off')}</button>`;
    const canvas = shell.zoomBody({ title: L('saltz.title'), describe: L('saltz.describe'), scale: L('saltz.scale'), path: 'europa.nacl_band', vars: {},
      evidence: [['ev_m1', 'measured'], ['ev_m2', 'measured'], ['ev_i1', 'inferred'], ['ev_i2', 'inferred'], ['ev_u1', 'unknown']],
      legend: [['<path d="M11 1l6 6-6 6-6-6z" fill="#f4f1e8" stroke="#5a4a2a"/>', L('saltz.legend_salt')],
        [legendWave('#22c06a'), L('saltz.legend_ray')], [legendWave('#3d6bff', false) + '<circle cx="20" cy="7" r="3" fill="none" stroke="#3d6bff" stroke-width="1.5"/>', L('saltz.legend_absorbed')]],
      extra: `<div class="zoom-row" role="group" aria-label="${Z('salt_label')}"><span class="small">${Z('salt_label')}</span>${btn(true)}${btn(false)}</div>`
        + '<p class="small" id="zoom-readout" aria-live="polite"></p>' });
    const closeup = createSaltIce(canvas, reducedMotion || view.paused);
    const readout = () => { $('zoom-readout').textContent = L('saltz.readout', { which: L(closeup.salt ? 'saltz.salt_on' : 'saltz.salt_off'), blue: `${closeup.blueBack} %`, red: `${closeup.redBack} %` }); };
    const timer = setInterval(readout, 500);
    document.querySelectorAll('#zoom-body [data-salt]').forEach((b) => b.addEventListener('click', () => {
      const on = b.dataset.salt === 'true';
      closeup.setSalt(on);
      document.querySelectorAll('#zoom-body [data-salt]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      readout();
      if (!on) { done.s4 = true; renderProcedure(); }
    }));
    readout();
    return wrap(closeup, { dispose() { clearInterval(timer); closeup.dispose(); } });
  },
});

shell.addZoom({
  anchor: 'oval', normal: 'ovalNormal', offset: [0.1, 0.3, 0.9], label: L('auroz.open'),
  visible: () => worldKey === 'jupiter' && view.aurora,
  show() {
    $('dlg-zoom-close').textContent = L('auroz.close');
    const Z = (k, v) => esc(L('auroz.' + k, v));
    const btn = (uv) => `<button type="button" class="btn" data-uv="${uv}" aria-pressed="${uv}">${Z(uv ? 'view_uv' : 'view_eye')}</button>`;
    const canvas = shell.zoomBody({ title: L('auroz.title'), describe: L('auroz.describe'), scale: L('auroz.scale'), path: 'jupiter.aurora_lya', vars: {},
      evidence: [['ev_m1', 'measured'], ['ev_m2', 'measured'], ['ev_i1', 'inferred'], ['ev_u1', 'unknown']],
      legend: [[legendAtom('#ECE8DF'), L('auroz.legend_atom')], [legendExcited('#c9a0ff'), L('auroz.legend_excited')],
        ['<path d="M4 2L16 12" stroke="#ECE8DF" stroke-width="2"/>', L('auroz.legend_fast')], [legendWave('#c9a0ff'), L('auroz.legend_uv')]],
      extra: `<div class="zoom-row" role="group" aria-label="${Z('view_label')}"><span class="small">${Z('view_label')}</span>${btn(true)}${btn(false)}</div>`
        + '<p class="small" id="zoom-readout" aria-live="polite"></p>' });
    const closeup = createAurora(canvas, reducedMotion || view.paused, level);
    const readout = () => { $('zoom-readout').textContent = L(closeup.uvCam ? 'auroz.readout_uv' : 'auroz.readout_eye', { n: closeup.made }); };
    const timer = setInterval(readout, 500);
    document.querySelectorAll('#zoom-body [data-uv]').forEach((b) => b.addEventListener('click', () => {
      closeup.setView(b.dataset.uv === 'true');
      document.querySelectorAll('#zoom-body [data-uv]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      readout();
    }));
    readout();
    return wrap(closeup, { dispose() { clearInterval(timer); closeup.dispose(); } });
  },
});

// ---------------------------------------------------------------- entering a world
function enterWorld(k) {
  buildWorld(k, false);
  $('world-name').textContent = L(`worlds.${k}.name`);
  $('world-host').textContent = L(`worlds.${k}.host`);
  worldButtons(); viewControls(); renderData(); spectro.render(level);
  renderProcedure(); describe();
}

// ---------------------------------------------------------------- go
worldButtons();
levelButtons();
shell.run({ done, setLevel, selectTab: (i) => selectTab(i), spectro,
  get level() { return level; } });

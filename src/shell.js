// What every lesson page shares: the 3D stage, the graphics tiers and the start-screen speed check (method from
// Daughter, CHM1025 repository), the frame loop that lowers the detail when frames run slow, the view toggles,
// the data cards and their "About this value" boxes, the panel tabs, and the close-ups (a button on a cut face, a
// camera flight in, a dialog, a flight back out). Each lesson page (src/main.js, src/acids.js) builds its own
// worlds, panel content and words on top of it. No words or numbers live here.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TIERS, ORDER, BENCH, ADAPT, webglAvailable, createRenderer, createPost } from './engine.js';
import { t, val, fmt, esc, keepReview, CONFIG } from './text.js';
import { makeStars, makeClipPlanes, createLabels } from './common.js';
import { explainHTML } from './explain.js';

export const $ = (id) => document.getElementById(id);
export const params = new URLSearchParams(location.search);
export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/** A small legend picture for a close-up. */
export const shape = (svg) => `<svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true">${svg}</svg>`;

// preferences: the graphics choice only, nothing about the student
function loadPrefs() { try { return JSON.parse(localStorage.getItem(CONFIG.storage_key)) || {}; } catch (e) { return {}; } }
function savePrefs(p) { try { localStorage.setItem(CONFIG.storage_key, JSON.stringify(p)); } catch (e) { /* storage blocked: fine */ } }

/**
 * o = {
 *   view,                     the page's view state ({ cut, labels, paused, ... })
 *   worlds,                   the world keys this page offers
 *   worldName(k),             a world's name, for "will open …" while the check runs
 *   worldKey(),               the world shown now
 *   world(),                  the world object shown now (or null)
 *   loadTierMaps(key),        async: load the page's maps for a tier
 *   buildWorld(key, keep),    (re)build the world; keep the camera if keep is true
 *   onStart(k),               the start screen closes on world k
 *   enterWorld(k),            switch to world k after the start (for automated checks)
 *   describe(),               refresh the Text view after a toggle
 *   onFrame(dt),              optional: per-frame extras after the world moves
 *   hemi,                     optional: strength of the sky light (default 0.16)
 * }
 */
export function createShell(o) {
  if (!webglAvailable()) {
    $('fallback-text').textContent = t('start.no_webgl');
    $('fallback').hidden = false;
    $('start').hidden = true;
    throw new Error('WebGL not available');
  }
  const prefs = loadPrefs();
  const view = o.view;

  // While the start box is up, the page behind it takes no focus or clicks (it is a modal dialog)
  const behind = [document.querySelector('.topbar'), document.querySelector('.stage')].filter(Boolean);
  behind.forEach((el) => { el.inert = true; });

  // the line above the lesson title goes back to the landing page with all four lessons
  const home = $('brand-sub');
  if (home && home.tagName === 'A') { home.href = keepReview('../index.html'); home.title = t('top.home'); home.setAttribute('aria-label', `${t('top.home')}: ${home.textContent}`); }

  // ---------------------------------------------------------------- 3D stage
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
  scene.add(sunLight, new THREE.HemisphereLight(0x9fb8d0, 0x101418, o.hemi ?? 0.16));
  const planes = makeClipPlanes();
  const post = createPost(renderer, scene, camera);
  const labels = createLabels($('labels'), camera);

  // turning the view by keyboard: arrows turn, + and − zoom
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

  // ---------------------------------------------------------------- tiers
  const S = { tierKey: null, auto: true, renderScale: 1, busy: false, started: false, stars: null, fps: 0 };

  function applySize() {
    const T = TIERS[S.tierKey];
    const w = viewport.clientWidth, h = viewport.clientHeight;
    const pr = Math.min(devicePixelRatio, T.maxDpr) * S.renderScale;
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    if (!S.started && w > 900) camera.setViewOffset(w, h, -w * 0.2, 0, w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    post.resize(w, h, pr);
    if (S.stars) S.stars.material.uniforms.uScale.value = pr;
  }
  new ResizeObserver(() => S.tierKey && applySize()).observe(viewport);

  // Tier switches run one after another: a click while maps are loading waits its turn instead of being dropped.
  // maps: false keeps the maps already loaded (the speed check tries higher tiers without downloading theirs).
  let tierChain = Promise.resolve(), mapsTier = null;
  function setTier(key, { maps = true } = {}) {
    tierChain = tierChain.then(() => applyTier(key, maps)).catch((e) => { S.busy = false; console.error(e); });
    return tierChain;
  }
  async function applyTier(key, maps) {
    S.busy = true;
    // the surface maps for this tier are loaded the first time it is used
    if (maps && mapsTier !== key) { await o.loadTierMaps(key); mapsTier = key; }
    const T = TIERS[key];
    S.tierKey = key;
    S.renderScale = T.scale;
    if (S.stars) { scene.remove(S.stars); S.stars.geometry.dispose(); S.stars.material.dispose(); }
    S.stars = makeStars(T.stars); scene.add(S.stars);
    o.buildWorld(o.worldKey(), true);
    post.build(T);
    applySize();
    refreshTierButtons();
    S.busy = false;
  }

  let statusText = '';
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
      bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(S.auto ? b.dataset.tier === 'auto' : b.dataset.tier === S.tierKey)));
    }
    $('run-status').textContent = statusText;
  }

  function setStatus(s) {
    statusText = s;
    const shown = pendingStart ? `${s} ${t('start.queued', { world: o.worldName(pendingStart) })}` : s;
    $('start-status').textContent = shown; $('run-status').textContent = s;
  }

  function pickTier(k) {
    benchGen++;              // a check still running stops at its next step and leaves this choice alone
    if (k === 'auto') {
      S.auto = true; savePrefs({ ...prefs, tier: 'auto' });
      setTier('medium').then(() => runBenchmark(false));
      return;
    }
    S.auto = false; savePrefs({ ...prefs, tier: k });
    setTier(k).then(() => { if (!S.auto && S.tierKey === k) setStatus(t('start.status_chosen', { tier: t('tiers.' + k) })); });
  }

  const frameTimes = [];
  let benchmarking = false, benchGen = 0;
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
    const gen = ++benchGen, stale = () => gen !== benchGen;
    // a tier picked by hand during the check wins: the check stops, and the start screen is still unlocked
    const quit = () => { benchmarking = false; if (first) lockStart(false); };
    if (first) lockStart(true);
    setStatus(t('start.status_measuring', { tier: t('tiers.' + S.tierKey) }));
    await sleep(600);
    if (stale()) return quit();
    let ms = await measure(BENCH.frames);
    if (stale()) return quit();
    // Higher and lower tiers are tried with the maps already loaded; only the tier it settles on downloads its own
    // maps, at the end (a fast computer no longer fetches the High and Ultra maps just to be measured).
    if (ms !== null && ms < BENCH.fast) {
      // fast: try each higher tier in turn, keeping it only if it stays fast
      while (ORDER.indexOf(S.tierKey) < ORDER.length - 1) {
        const prev = S.tierKey;
        await setTier(ORDER[ORDER.indexOf(S.tierKey) + 1], { maps: false });
        await sleep(800);
        if (stale()) return quit();
        const ms2 = await measure(BENCH.frames);
        if (stale()) return quit();
        if (ms2 === null || ms2 > BENCH.keepHigh) { await setTier(prev, { maps: false }); break; }
        ms = ms2;
        if (ms2 >= BENCH.fast) break;
      }
    } else if (ms !== null && ms > BENCH.slow && ORDER.indexOf(S.tierKey) > 0) {
      await setTier(ORDER[ORDER.indexOf(S.tierKey) - 1], { maps: false });
      await sleep(800);
      if (stale()) return quit();
      const ms2 = await measure(BENCH.frames);   // report the speed of the tier it settled on
      if (stale()) return quit();
      if (ms2 !== null) ms = ms2;
    }
    if (mapsTier !== S.tierKey) await setTier(S.tierKey);   // now the chosen tier's own maps
    if (stale()) return quit();
    setStatus(ms === null
      ? t('start.status_unmeasured', { tier: t('tiers.' + S.tierKey) })
      : t('start.status_result', { tier: t('tiers.' + S.tierKey), fps: Math.round(1000 / ms) }));
    refreshTierButtons();
    lockStart(false);
  }
  $('btn-graphics').addEventListener('click', () => { refreshTierButtons(); $('dlg-graphics').showModal(); });

  function start(k) {
    S.started = true;
    document.body.classList.remove('starting');
    behind.forEach((el) => { el.inert = false; });
    $('start').hidden = true;
    applySize();
    o.onStart(k);
    $('world-name').tabIndex = -1;
    $('world-name').focus();
  }

  // ---------------------------------------------------------------- view toggles, cards, source boxes, tabs
  function toggle(label, key, onChange) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = label; b.dataset.view = key;
    b.setAttribute('aria-pressed', String(view[key]));
    b.addEventListener('click', () => {
      view[key] = !view[key];
      b.setAttribute('aria-pressed', String(view[key]));
      onChange && onChange(view[key]);
      o.describe();
    });
    return b;
  }

  function showSource(title, path, v) {
    $('dlg-source-title').textContent = title;
    $('source-body').innerHTML = explainHTML(path, v);
    $('source-body').scrollTop = 0;
    $('dlg-source').showModal();
  }
  /** A data card: the value (or a sentence), and a button that opens its "About this value" box. */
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

  /** The panel tabs: defs = [[id, label]]; arrow keys move between them. Returns select(i). */
  function makeTabs(defs, onSelect) {
    const list = $('tabs');
    list.innerHTML = '';
    const btns = defs.map(([id, label], i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.id = `tab-btn-${id}`; b.textContent = label;
      b.setAttribute('aria-controls', `tab-${id}`);
      $(`tab-${id}`).setAttribute('aria-labelledby', b.id);
      b.addEventListener('click', () => select(i));
      b.addEventListener('keydown', (e) => {
        let j = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') j = (i + (e.key === 'ArrowRight' ? 1 : defs.length - 1)) % defs.length;
        else if (e.key === 'Home') j = 0;
        else if (e.key === 'End') j = defs.length - 1;
        if (j !== null) { e.preventDefault(); select(j); btns[j].focus(); }
      });
      list.append(b);
      return b;
    });
    function select(i) {
      btns.forEach((b, j) => { b.setAttribute('aria-selected', String(i === j)); b.tabIndex = i === j ? 0 : -1; $(`tab-${defs[j][0]}`).hidden = i !== j; });
      onSelect && onSelect(defs[i][0]);
    }
    select(0);
    return select;
  }

  // ---------------------------------------------------------------- close-ups
  // A close-up z = { anchor, normal, offset, label, visible(), show() }: a button sits on its anchor while visible()
  // is true and the anchor faces the camera; it flies the camera in, and show() fills the dialog and returns the
  // drawing (with running, play, pause, dispose). Closing the dialog flies back out.
  const ZOOMS = [];
  function addZoom(z) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'hotspot'; b.hidden = true; b.textContent = z.label;
    b.addEventListener('click', () => openZoom(z));
    viewport.append(b); z.button = b;
    ZOOMS.push(z);
    return z;
  }
  const hsPos = new THREE.Vector3(), hsN = new THREE.Vector3(), hsTo = new THREE.Vector3();
  let zoomOpen = false, closeup = null, fly = null, saved = null, lastZoom = null, zoomWorld = null;
  function updateHotspots() {
    const W = o.world(), A = W && W.anchors;
    for (const z of ZOOMS) {
      let show = S.started && !zoomOpen && !!A && !!A[z.anchor] && z.visible();
      if (show) {
        A[z.anchor](hsPos); A[z.normal](hsN);
        if (hsN.dot(hsTo.copy(camera.position).sub(hsPos).normalize()) < 0.1) show = false;
        hsPos.project(camera);
        if (hsPos.z > 1 || Math.abs(hsPos.x) > 1 || Math.abs(hsPos.y) > 1) show = false;
      }
      z.button.hidden = !show;
      if (show) {
        // the ring sits on the point; near the right edge the text goes to the ring's left, so it stays in view
        const Wd = viewport.clientWidth, x = (hsPos.x + 1) / 2 * Wd;
        z.button.classList.toggle('flip', x - 13.5 + z.button.offsetWidth > Wd - 6);
        z.button.style.left = x.toFixed(1) + 'px';
        z.button.style.top = ((1 - hsPos.y) / 2 * viewport.clientHeight).toFixed(1) + 'px';
      }
    }
  }
  function flyTo(pos, target, seconds, done) {
    if (reducedMotion || seconds <= 0) { camera.position.copy(pos); controls.target.copy(target); controls.update(); done && done(); return; }
    controls.enabled = false;   // a drag during the flight would fight it
    fly = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos.clone(), t1: target.clone(), s0: performance.now(), d: seconds * 1000, done };
  }
  function stepFly() {
    if (!fly) return;
    // another world was opened while flying in or out: drop the flight and the close-up it belonged to
    if (zoomWorld !== null && o.worldKey() !== zoomWorld) {
      fly = null; controls.enabled = true; zoomOpen = false; zoomWorld = null;
      if (saved) { controls.minDistance = saved.min; saved = null; }
      return;
    }
    const k = Math.min(1, (performance.now() - fly.s0) / fly.d), e = k * k * (3 - 2 * k);
    camera.position.lerpVectors(fly.p0, fly.p1, e);
    controls.target.lerpVectors(fly.t0, fly.t1, e);
    if (k >= 1) { const d = fly.done; fly = null; controls.enabled = true; d && d(); }
  }
  function openZoom(z) {
    const W = o.world();
    if (zoomOpen || !W || !W.anchors[z.anchor]) return;
    zoomOpen = true; lastZoom = z; z.button.hidden = true; zoomWorld = o.worldKey();
    saved = { pos: camera.position.clone(), target: controls.target.clone(), min: controls.minDistance };
    controls.minDistance = 0.4;
    const pt = new THREE.Vector3(); W.anchors[z.anchor](pt);
    flyTo(pt.clone().add(new THREE.Vector3(...z.offset)), pt, 1.2, () => {
      closeup = z.show();
      const play = $('zoom-play');
      const setPlay = () => { play.textContent = closeup.running ? t('zoom.pause') : t('zoom.play'); };
      play.addEventListener('click', () => { closeup.running ? closeup.pause() : closeup.play(); setPlay(); });
      setPlay();
      $('dlg-zoom').showModal();
    });
  }
  /** The parts every close-up dialog has, in order; extra goes between the swipe hint and the play row. */
  function zoomBody({ title, describe, scale, legend, evidence, path, vars, extra = '' }) {
    const ev = ([k, kind]) => `<li><span class="ev-tag ev-${kind}">${esc(t('zoom.' + kind))}</span> ${esc(t(`explain.${path}.${k}`, vars))}</li>`;
    $('dlg-zoom-title').textContent = title;
    $('zoom-body').innerHTML =
      `<div class="zoom-stage" tabindex="0" role="group" aria-label="${esc(title)}"><canvas id="zoom-canvas" role="img" aria-label="${esc(describe)}"></canvas></div>`
      + `<p class="small muted zoom-swipe">${esc(t('zoom.swipe'))}</p>` + extra
      + `<div class="zoom-row"><button type="button" class="btn" id="zoom-play"></button><p class="small muted">${esc(scale)}</p></div>`
      + `<ul class="zoom-legend">${legend.map(([svg, label]) => `<li>${shape(svg)}${esc(label)}</li>`).join('')}</ul>`
      + `<h3 class="ex-head">${esc(t('zoom.evidence_head'))}</h3><ul class="zoom-evidence">${evidence.map(ev).join('')}</ul>`
      + `<div class="exbox zoom-explain">${explainHTML(path, val(path), vars)}</div>`;
    return $('zoom-canvas');
  }
  $('dlg-zoom').addEventListener('close', () => {
    if (closeup) { closeup.dispose(); closeup = null; }
    $('zoom-body').innerHTML = '';
    if (saved) {
      const s = saved; saved = null;
      flyTo(s.pos, s.target, 1.0, () => { controls.minDistance = s.min; zoomOpen = false; zoomWorld = null; if (lastZoom) { updateHotspots(); lastZoom.button.focus(); } });
    } else { zoomOpen = false; zoomWorld = null; }
  });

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
    for (const z of ZOOMS) add(z.button);
    return out;
  }

  // ---------------------------------------------------------------- the frame loop
  const UP = new THREE.Vector3(0, 1, 0);   // made once, not every frame
  const timer = new THREE.Timer();
  timer.connect(document);
  let fpsAcc = 0, fpsN = 0, lowSince = 0;
  function frame(ts) {
    timer.update(ts);
    const dt = Math.min(timer.getDelta(), 0.1);
    if (benchmarking && !document.hidden) frameTimes.push(dt * 1000);
    stepFly();
    controls.update();
    const moving = !view.paused || !S.started;
    const W = o.world();
    if (!W) return;
    W.update(dt, moving, renderer.getPixelRatio());
    if (o.onFrame) o.onFrame(dt);
    if (!S.started) camera.position.applyAxisAngle(UP, reducedMotion ? 0 : dt * 0.02);
    updateHotspots();
    labels.update(view.labels && S.started, viewport.clientWidth, viewport.clientHeight, labelAvoid());
    post.render();

    // in Auto, lower the render scale, then the tier, if the frame rate stays low
    fpsAcc += dt; fpsN++;
    if (fpsAcc > 0.5) { S.fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; }
    if (S.auto && S.started && !benchmarking && !S.busy) {
      if (S.fps > 0 && S.fps < ADAPT.fps) lowSince += dt; else lowSince = 0;
      if (lowSince > ADAPT.seconds) {
        lowSince = 0;
        const T = TIERS[S.tierKey];
        if (S.renderScale - ADAPT.step >= T.minScale - 1e-6) { S.renderScale -= ADAPT.step; applySize(); }
        else if (ORDER.indexOf(S.tierKey) > 0) setTier(ORDER[ORDER.indexOf(S.tierKey) - 1]);
      }
    }
  }

  /** Begin: pick the starting tier (address, saved choice, or Medium and the check), then run. extra goes into
   *  window.__ssc, the hook for automated checks. */
  function run(extra = {}) {
    const urlTier = TIERS[params.get('tier')] ? params.get('tier') : null;
    const savedTier = TIERS[prefs.tier] ? prefs.tier : null;
    const startTier = urlTier || savedTier || 'medium';
    S.auto = !urlTier && !savedTier;
    const urlWorld = o.worlds.includes(params.get('world')) ? params.get('world') : null;
    // copied as descriptors, so getters in extra stay live
    const hook = window.__ssc = Object.defineProperties({ setTier, view, ready: false,
      enterWorld: (k) => (S.started ? o.enterWorld(k) : start(k)),
      get tier() { return S.tierKey; }, get fps() { return S.fps; }, get realMaps() { const W = o.world(); return !!(W && W.realMap); } },
    Object.getOwnPropertyDescriptors(extra));
    renderer.setAnimationLoop(frame);
    setStatus(t('start.checking'));   // the world buttons take a click from now on (see chooseStart)
    setTier(startTier).then(() => {
      refreshTierButtons();
      if (urlWorld) { startLocked = false; pendingStart = null; start(urlWorld); }
      else if (S.auto) runBenchmark(true);
      else { setStatus(t('start.status_chosen', { tier: t('tiers.' + S.tierKey) })); lockStart(false); }
      hook.ready = true;
    });
  }

  return {
    viewport, renderer, scene, camera, controls, SUN, planes, post, labels,
    get tierKey() { return S.tierKey; }, get started() { return S.started; },
    chooseStart, toggle, card, makeTabs, addZoom, zoomBody, run,
  };
}

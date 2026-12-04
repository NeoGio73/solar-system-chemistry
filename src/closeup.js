// Close-ups of boundaries inside a moon, drawn on a canvas at the scale of molecules and grains (not to
// scale). createSeafloor is Enceladus's seafloor; createIceOcean, at the end, is Europa's ice–ocean boundary.
// Enceladus's seafloor: hot water rising from a crack in the rock carries dissolved
// silica up into colder ocean water, where it comes out as tiny solid grains; pairs of hydrogen molecules rise
// from the rock where water reacts with iron in it. Shapes carry meaning as well as colour: dissolved silica
// is a small dot, a silica grain a larger ringed circle, H₂ a pair of joined circles.
// The motions are a picture of the processes, not a simulation with measured rates.
import { t } from './text.js';

const W = 640, H = 360, ROCK = 285;          // canvas size and the top of the rock, in canvas pixels
const VENT = W * 0.42;                       // where hot water comes out of the crack

function setup(canvas) {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

function labeller(ctx) {
  return function label(text, x, y, color, align = 'left') {
    ctx.font = '600 12.5px "Barlow Semi Condensed", sans-serif';
    ctx.textAlign = align;
    const w = ctx.measureText(text).width, x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
    ctx.fillStyle = 'rgba(11,14,17,0.72)'; ctx.fillRect(x0 - 5, y - 13, w + 10, 18);
    ctx.fillStyle = color; ctx.fillText(text, x, y);
  };
}

// play / pause / dispose around a step-and-draw pair, starting with the picture already filled in
function animate(step, draw, reducedMotion, warm) {
  let running = !reducedMotion, raf = 0;
  for (let i = 0; i < warm; i++) step();
  draw();
  function loop() { step(); draw(); if (running) raf = requestAnimationFrame(loop); }
  if (running) raf = requestAnimationFrame(loop);
  return {
    get running() { return running; },
    play() { if (!running) { running = true; raf = requestAnimationFrame(loop); } },
    pause() { running = false; cancelAnimationFrame(raf); },
    dispose() { running = false; cancelAnimationFrame(raf); },
  };
}

export function createSeafloor(canvas, vars, reducedMotion) {
  const ctx = setup(canvas);

  // the rock, drawn once
  const rock = document.createElement('canvas'); rock.width = W; rock.height = H - ROCK + 20;
  const rc = rock.getContext('2d');
  rc.fillStyle = '#4a3d32'; rc.fillRect(0, 0, W, rock.height);
  let s = 7;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 1400; i++) {
    const x = rnd() * W, y = rnd() * rock.height, r = 0.6 + rnd() * 2.2, k = rnd();
    rc.fillStyle = k < 0.15 ? '#8e7d68' : k < 0.3 ? '#2b221c' : k < 0.36 ? '#6b5a48' : '#5a4a3c';
    rc.beginPath(); rc.arc(x, y, r, 0, Math.PI * 2); rc.fill();
  }
  // the crack the hot water comes from
  rc.fillStyle = '#1a1410';
  rc.beginPath(); rc.moveTo(VENT - 10, 0); rc.lineTo(VENT + 10, 0); rc.lineTo(VENT + 4, rock.height); rc.lineTo(VENT - 3, rock.height); rc.fill();

  const dissolved = [], grains = [], h2 = [];
  const coolY = 175;                          // above this, the water has cooled enough for grains to form
  function spawn() {
    if (dissolved.length < 140 && rnd() < 0.9) dissolved.push({ x: VENT + (rnd() - 0.5) * 14, y: ROCK + 6, vx: 0, vy: -(0.6 + rnd() * 0.6), j: rnd() * 6 });
    if (h2.length < 24 && rnd() < 0.05) {
      const x = 40 + rnd() * (W - 80);
      if (Math.abs(x - VENT) > 40) h2.push({ x, y: ROCK - 2, vy: -(0.35 + rnd() * 0.3), a: rnd() * 6 });
    }
  }
  function step() {
    spawn();
    for (let i = dissolved.length - 1; i >= 0; i--) {
      const p = dissolved[i];
      p.j += 0.05;
      p.x += p.vx + Math.sin(p.j) * 0.35 + (p.y < coolY ? (p.x - VENT) * 0.004 : 0);
      p.y += p.vy;
      if (p.y < coolY && rnd() < 0.02) {
        // supersaturated: join a nearby grain, or start a new one
        let g = grains.find((q) => Math.hypot(q.x - p.x, q.y - p.y) < 26 && q.n < 9);
        if (!g && grains.length < 26) { g = { x: p.x, y: p.y, n: 0, vx: (rnd() - 0.5) * 0.3, vy: -0.25 }; grains.push(g); }
        if (g) { g.n++; dissolved.splice(i, 1); continue; }
      }
      if (p.y < 8) dissolved.splice(i, 1);
    }
    for (let i = grains.length - 1; i >= 0; i--) {
      const g = grains[i]; g.x += g.vx; g.y += g.vy;
      if (g.y < -10 || g.x < -10 || g.x > W + 10) grains.splice(i, 1);
    }
    for (let i = h2.length - 1; i >= 0; i--) {
      const m = h2[i]; m.y += m.vy; m.a += 0.03; m.x += Math.sin(m.a) * 0.3;
      if (m.y < -6) h2.splice(i, 1);
    }
  }

  const label = labeller(ctx);

  function draw() {
    // water: cold blue above, a warm column rising from the crack
    const g = ctx.createLinearGradient(0, 0, 0, ROCK);
    g.addColorStop(0, '#0b2c4d'); g.addColorStop(1, '#0d3a63');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, ROCK);
    const warm = ctx.createRadialGradient(VENT, ROCK, 6, VENT, ROCK, 190);
    warm.addColorStop(0, 'rgba(232,120,52,0.75)'); warm.addColorStop(0.45, 'rgba(200,110,60,0.25)'); warm.addColorStop(1, 'rgba(200,110,60,0)');
    ctx.fillStyle = warm; ctx.fillRect(0, 0, W, ROCK);
    ctx.drawImage(rock, 0, ROCK);
    // dissolved silica: small dots
    ctx.fillStyle = '#d9e6ee';
    for (const p of dissolved) { ctx.beginPath(); ctx.arc(p.x, p.y, 1.7, 0, Math.PI * 2); ctx.fill(); }
    // silica grains: larger ringed circles that grow as silica joins them
    for (const q of grains) {
      const r = 3 + Math.sqrt(q.n) * 1.6;
      ctx.fillStyle = '#c9cdd1'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(q.x, q.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // H2: two joined circles
    for (const m of h2) {
      ctx.fillStyle = '#9fe0d0';
      ctx.beginPath(); ctx.arc(m.x - 3, m.y, 3, 0, Math.PI * 2); ctx.arc(m.x + 3, m.y, 3, 0, Math.PI * 2); ctx.fill();
    }
    label(t('zoom.lbl_rock'), 14, H - 12, '#d8c7b0');
    label(t('zoom.lbl_hot', vars), VENT + 16, ROCK - 30, '#f0b07a');
    label(t('zoom.lbl_cool'), W - 14, 22, '#a9d8f0', 'right');
    label(t('zoom.lbl_dissolve'), VENT + 16, ROCK - 10, '#d9e6ee');
    label(t('zoom.lbl_precip'), 14, coolY - 40, '#ffffff');
    label(t('zoom.lbl_h2'), W - 14, ROCK - 72, '#9fe0d0', 'right');
  }

  return animate(step, draw, reducedMotion, 700);
}

// Europa's ice–ocean boundary. Ice of hexagonal crystals fills the top; the ocean is below the freezing front.
// Water molecules (small dots) join the ice at the front. Na⁺ (small circle, +) and Cl⁻ (larger circle, −) do
// not fit: they gather just below the front, sit in brine pockets between the crystals, and sink back down in
// streams of dense brine. Higher up is a pocket of liquid water (inferred), and at the top the surface.
const SURF = 26, FRONT = 214;               // bottom of the surface strip, and the freezing front, in canvas pixels
export function createIceOcean(canvas, vars, reducedMotion) {
  const ctx = setup(canvas);
  const label = labeller(ctx);
  let s = 11;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const frontY = (x) => FRONT + Math.sin(x * 0.045) * 5 + Math.sin(x * 0.013 + 1) * 4;

  // the ice, drawn once: a honeycomb of hexagonal crystals, with brine pockets low in the ice and a lens of water
  const LENS = { x: W * 0.7, y: 92, rx: 92, ry: 22 };
  const pockets = [];
  for (let i = 0; i < 9; i++) {
    const x = 30 + i * 68 + rnd() * 30;
    pockets.push({ x, y: frontY(x) - 14 - rnd() * 34, rx: 7 + rnd() * 6, ry: 4 + rnd() * 3 });
  }
  const ice = document.createElement('canvas'); ice.width = W; ice.height = H;
  const ic = ice.getContext('2d');
  const grd = ic.createLinearGradient(0, SURF, 0, FRONT);
  grd.addColorStop(0, '#dfe9ef'); grd.addColorStop(1, '#a9c6d8');
  ic.fillStyle = grd; ic.beginPath(); ic.moveTo(0, SURF);
  ic.lineTo(W, SURF);
  for (let x = W; x >= 0; x -= 4) ic.lineTo(x, frontY(x));
  ic.closePath(); ic.fill();
  ic.save(); ic.clip();
  ic.strokeStyle = 'rgba(80,120,150,0.35)'; ic.lineWidth = 1;
  const R = 11, hw = R * Math.sqrt(3);
  for (let row = 0; row * R * 1.5 < H; row++) {
    for (let col = -1; col * hw < W + hw; col++) {
      const cx = col * hw + (row % 2 ? hw / 2 : 0), cy = SURF + row * R * 1.5;
      ic.beginPath();
      for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; ic[k ? 'lineTo' : 'moveTo'](cx + R * Math.cos(a), cy + R * Math.sin(a)); }
      ic.closePath(); ic.stroke();
    }
  }
  ic.restore();
  // surface strip: reddish-brown salty material, as at Tara Regio
  ic.fillStyle = '#8a6a52'; ic.fillRect(0, 0, W, SURF);
  for (let i = 0; i < 260; i++) { ic.fillStyle = rnd() < 0.5 ? '#a8846a' : '#6e5442'; ic.fillRect(rnd() * W, rnd() * SURF, 2, 2); }
  // lens of liquid water inside the ice (inferred): dashed outline
  ic.fillStyle = 'rgba(29,95,154,0.85)';
  ic.beginPath(); ic.ellipse(LENS.x, LENS.y, LENS.rx, LENS.ry, 0, 0, Math.PI * 2); ic.fill();
  ic.setLineDash([5, 4]); ic.strokeStyle = '#ffffff'; ic.lineWidth = 1.4; ic.stroke(); ic.setLineDash([]);
  // brine pockets: small dark-blue drops with a firm outline
  for (const p of pockets) {
    ic.fillStyle = '#123f66'; ic.strokeStyle = '#e8f2f8'; ic.lineWidth = 1;
    ic.beginPath(); ic.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2); ic.fill(); ic.stroke();
  }

  // particles: water molecules heading for the front; ions that bounce off it and sink in brine streams
  const water = [], ions = [];
  const STREAMS = [W * 0.18, W * 0.55, W * 0.86];
  for (let i = 0; i < 70; i++) ions.push({ x: rnd() * W, y: FRONT + 20 + rnd() * (H - FRONT - 20), na: rnd() < 0.5, vx: 0, vy: 0, j: rnd() * 6, sink: 0 });
  function step() {
    if (water.length < 60 && rnd() < 0.5) water.push({ x: rnd() * W, y: H + 4, vy: -(0.5 + rnd() * 0.5), j: rnd() * 6 });
    for (let i = water.length - 1; i >= 0; i--) {
      const w = water[i]; w.j += 0.06; w.x += Math.sin(w.j) * 0.4; w.y += w.vy;
      if (w.y <= frontY(w.x) + 1) water.splice(i, 1);           // it joins the ice
    }
    for (const p of ions) {
      p.j += 0.05;
      const fy = frontY(p.x);
      if (p.sink > 0) {                                          // in a stream of dense brine, sinking
        p.y += 0.9; p.sink--;
        if (p.y > H + 6) { p.y = H - 2 - rnd() * 30; p.x = rnd() * W; p.sink = 0; }
      } else {
        p.vy += -0.012 + (rnd() - 0.5) * 0.05;                   // drifting up toward the front with the water
        p.vy = Math.max(-0.6, Math.min(0.6, p.vy));
        p.x += Math.sin(p.j) * 0.35; p.y += p.vy;
        if (p.y < fy + 6) {                                      // does not fit into the ice: pushed back
          p.y = fy + 6; p.vy = 0.05;
          const near = STREAMS.find((x) => Math.abs(x - p.x) < 24);
          if (near !== undefined && rnd() < 0.04) { p.sink = 140 + rnd() * 80; p.x = near + (rnd() - 0.5) * 14; }
        }
      }
      if (p.x < 0) p.x += W; if (p.x > W) p.x -= W;
      if (p.y > H + 6) p.y = H - 4;
    }
  }
  function ion(p, x, y) {
    if (p.na) {
      ctx.fillStyle = '#f2b45a'; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1b1208'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(x - 1.8, y); ctx.lineTo(x + 1.8, y); ctx.moveTo(x, y - 1.8); ctx.lineTo(x, y + 1.8); ctx.stroke();
    } else {
      ctx.fillStyle = '#8fd08f'; ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#0f1f0f'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(x - 2.6, y); ctx.lineTo(x + 2.6, y); ctx.stroke();
    }
  }
  // ions drawn inside the brine pockets (fixed, a few per pocket)
  const inPocket = pockets.flatMap((p, i) => [0, 1, 2].map((k) => ({ na: (i + k) % 2 === 0, x: p.x - p.rx * 0.5 + k * p.rx * 0.5, y: p.y })));
  function draw() {
    const g = ctx.createLinearGradient(0, FRONT, 0, H);
    g.addColorStop(0, '#174f80'); g.addColorStop(1, '#0b2c4d');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // streams of sinking brine: darker bands under the front
    for (const x of STREAMS) {
      const sg = ctx.createLinearGradient(0, FRONT, 0, H);
      sg.addColorStop(0, 'rgba(6,24,44,0.75)'); sg.addColorStop(1, 'rgba(6,24,44,0)');
      ctx.fillStyle = sg; ctx.fillRect(x - 12, FRONT, 24, H - FRONT);
    }
    ctx.drawImage(ice, 0, 0);
    ctx.fillStyle = '#e6f1f8';
    for (const w of water) { ctx.beginPath(); ctx.arc(w.x, w.y, 1.6, 0, Math.PI * 2); ctx.fill(); }
    for (const p of ions) ion(p, p.x, p.y);
    for (const p of inPocket) ion(p, p.x, p.y);
    label(t('zoom.lbl_surface'), 12, 18, '#f3dcc6');
    label(t('zoom.lbl_ice_pure'), 14, 64, '#e8f2f8');
    label(t('zoom.lbl_lens'), LENS.x, LENS.y - LENS.ry - 8, '#e8f2f8', 'center');
    label(t('zoom.lbl_pockets'), 14, 162, '#e8f2f8');
    label(t('zoom.lbl_front'), W - 14, FRONT - 22, '#e8f2f8', 'right');
    label(t('zoom.lbl_pushed'), W * 0.26, FRONT + 34, '#ffe0b0');
    label(t('zoom.lbl_sinks'), STREAMS[1] + 18, H - 46, '#cfe6f5');
    label(t('zoom.lbl_ocean'), 14, H - 12, '#a9d8f0');
  }
  return animate(step, draw, reducedMotion, 500);
}

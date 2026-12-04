// The close-up of a boundary inside a moon, drawn on a canvas at the scale of molecules and grains (not to
// scale). The first one is Enceladus's seafloor: hot water rising from a crack in the rock carries dissolved
// silica up into colder ocean water, where it comes out as tiny solid grains; pairs of hydrogen molecules rise
// from the rock where water reacts with iron in it. Shapes carry meaning as well as colour: dissolved silica
// is a small dot, a silica grain a larger ringed circle, H₂ a pair of joined circles.
// The motions are a picture of the processes, not a simulation with measured rates.
import { t } from './text.js';

const W = 640, H = 360, ROCK = 285;          // canvas size and the top of the rock, in canvas pixels
const VENT = W * 0.42;                       // where hot water comes out of the crack

export function createSeafloor(canvas, vars, reducedMotion) {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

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

  function label(text, x, y, color, align = 'left') {
    ctx.font = '600 12.5px "Barlow Semi Condensed", sans-serif';
    ctx.textAlign = align;
    const w = ctx.measureText(text).width, x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
    ctx.fillStyle = 'rgba(11,14,17,0.72)'; ctx.fillRect(x0 - 5, y - 13, w + 10, 18);
    ctx.fillStyle = color; ctx.fillText(text, x, y);
  }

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

  let running = !reducedMotion, raf = 0;
  // start with the picture already filled in
  for (let i = 0; i < 700; i++) step();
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

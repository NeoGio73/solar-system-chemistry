// The close-up inside a Venus cloud droplet (lesson 2), drawn on a canvas at the scale of molecules (not to scale).
// The droplet's surface curves across the top; inside are whole H₂SO₄ molecules (diamonds), hydrated ion pairs
// H₃O⁺·HSO₄⁻·H₂O (a diamond with a minus, a triangle with a plus and a small circle, joined) and any free water
// (small circles). How many of each comes from the droplet's mole ratio of water to acid in worlds.json, through
// vars: the most ion pairs the water allows (two water molecules per pair). Shapes and the marks on them carry the
// meaning as well as colour. The jiggling is a picture of molecules moving, not a simulation.
import { t } from './text.js';

const W = 640, H = 360, N = 24;              // canvas size; acid units drawn (H₂SO₄ whole or ionised)
const SURF = (x) => 46 + 0.00022 * (x - W / 2) ** 2;   // the droplet surface: a gentle arc near the top

function setup(canvas) {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

function label(ctx, text, x, y, color, align = 'left') {
  ctx.font = '600 15px "Barlow Semi Condensed", sans-serif';
  ctx.textAlign = align;
  const w = ctx.measureText(text).width, x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
  ctx.fillStyle = 'rgba(11,14,17,0.72)'; ctx.fillRect(x0 - 5, y - 15, w + 10, 21);
  ctx.fillStyle = color; ctx.fillText(text, x, y);
}

const ACID = '#e8c64a', H3O = '#7cc4ef', WATER = '#eef4f8', DARK = '#1a1406';

function diamond(ctx, x, y, r, mark) {
  ctx.fillStyle = ACID; ctx.strokeStyle = DARK; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y); ctx.closePath(); ctx.fill(); ctx.stroke();
  if (mark) { ctx.strokeStyle = DARK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - 3.5, y); ctx.lineTo(x + 3.5, y); ctx.stroke(); }
}
function triangle(ctx, x, y, r) {
  ctx.fillStyle = H3O; ctx.strokeStyle = '#0c2233'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r * 0.95, y + r * 0.7); ctx.lineTo(x - r * 0.95, y + r * 0.7); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#0c2233'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(x - 2.8, y + 1.5); ctx.lineTo(x + 2.8, y + 1.5); ctx.moveTo(x, y - 1.3); ctx.lineTo(x, y + 4.3); ctx.stroke();
}
function water(ctx, x, y) { ctx.fillStyle = WATER; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill(); }

/** vars.mix = { upper: { pairs, water }, base: { pairs, water } }, counts per N acid units, worked out in acids.js. */
export function createDroplet(canvas, vars, reducedMotion) {
  const ctx = setup(canvas);
  let s = 11;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  // fixed home spots on a loose grid below the surface, so the two mixes are easy to compare
  const spots = [];
  for (let i = 0; i < N; i++) {
    const c = i % 8, r = Math.floor(i / 8);
    spots.push({ x: 46 + c * 72 + (r % 2) * 30 + rnd() * 12, y: 120 + r * 78 + rnd() * 16, a: rnd() * 6.28, f: 0.6 + rnd() * 0.8 });
  }
  const free = Array.from({ length: 12 }, () => ({ x: 40 + rnd() * (W - 80), y: 110 + rnd() * (H - 140), a: rnd() * 6.28, f: 0.5 + rnd() }));
  let mix = 'upper', time = 0;

  function draw() {
    // inside the droplet, and the thin gas above it
    ctx.fillStyle = '#2a2410'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#121a20';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0);
    for (let x = W; x >= 0; x -= 16) ctx.lineTo(x, SURF(x));
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#e8c64a88'; ctx.lineWidth = 2;
    ctx.beginPath(); for (let x = 0; x <= W; x += 16) (x ? ctx.lineTo(x, SURF(x)) : ctx.moveTo(x, SURF(x))); ctx.stroke();

    const m = vars.mix[mix];
    spots.forEach((p, i) => {
      const x = p.x + Math.sin(time * p.f + p.a) * 5, y = p.y + Math.cos(time * p.f * 1.3 + p.a) * 4;
      if (i < m.pairs) {                       // hydrated ion pair: HSO₄⁻ with H₃O⁺ and one more water
        diamond(ctx, x, y, 9, true);
        triangle(ctx, x + 15, y - 3, 8);
        water(ctx, x + 9, y + 12);
      } else diamond(ctx, x, y, 9, false);       // whole H₂SO₄
    });
    for (let i = 0; i < m.water; i++) {
      const p = free[i]; water(ctx, p.x + Math.sin(time * p.f + p.a) * 9, p.y + Math.cos(time * p.f + p.a) * 7);
    }
    label(ctx, t('acids.zoom.lbl_surface'), 16, 30, '#e8c64a');
    label(ctx, t('acids.zoom.lbl_inside'), 16, 96, '#ECE8DF');
    label(ctx, t(m.pairs > N / 2 ? 'acids.zoom.lbl_mostly_pairs' : 'acids.zoom.lbl_mostly_acid'), W - 16, 96, '#ECE8DF', 'right');
  }

  let running = !reducedMotion, raf = 0;
  const step = () => { time += 0.03; };
  draw();
  function loop() { step(); draw(); if (running) raf = requestAnimationFrame(loop); }
  if (running) raf = requestAnimationFrame(loop);
  return {
    N,
    get running() { return running; },
    get mix() { return mix; },
    setMix(k) { mix = k; draw(); },
    play() { if (!running) { running = true; raf = requestAnimationFrame(loop); } },
    pause() { running = false; cancelAnimationFrame(raf); },
    dispose() { running = false; cancelAnimationFrame(raf); },
  };
}

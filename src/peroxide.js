// The close-up of Europa's surface ice at Tara Regio (lesson 3), drawn on a canvas at the scale of molecules (not to
// scale). Fast particles from Jupiter's magnetic field streak in from above and split water molecules (small
// circles); the pieces join as hydrogen peroxide (two diamonds joined). A switch adds carbon dioxide (bars), and
// peroxide then forms faster, as laboratory ice with a little CO₂ does. It is a picture of the process, not a
// simulation: the rates are drawing choices.
import { t } from './text.js';
import { setup, labeller, animate } from './closeup.js';

const W = 640, H = 360, SURF = 58;
const WATER = '#eef4f8', PEROX = '#e8c64a', CO2 = '#9fd3a8', HIT = '#8fd0f4', DARK = '#1a1406';

function diamond(ctx, x, y, r) {
  ctx.fillStyle = PEROX; ctx.strokeStyle = DARK; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y); ctx.closePath(); ctx.fill(); ctx.stroke();
}
function peroxide(ctx, x, y, a) { ctx.globalAlpha = a; diamond(ctx, x - 6, y, 6); diamond(ctx, x + 6, y, 6); ctx.globalAlpha = 1; }
function co2(ctx, x, y) {
  ctx.fillStyle = CO2; ctx.strokeStyle = '#123018'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - 11, y - 3.5, 22, 7, 3.5) : ctx.rect(x - 11, y - 3.5, 22, 7); ctx.fill(); ctx.stroke();
}

export function createEuropaIce(canvas, reducedMotion) {
  const ctx = setup(canvas), label = labeller(ctx);
  let s = 7;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  // water molecules on a loose lattice below the surface
  const waters = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 15; c++) waters.push({ x: 26 + c * 42 + (r % 2) * 21 + rnd() * 6, y: SURF + 34 + r * 40 + rnd() * 6, split: 0 });
  const co2s = Array.from({ length: 9 }, () => ({ x: 40 + rnd() * (W - 80), y: SURF + 50 + rnd() * (H - SURF - 80) }));
  let withCO2 = false, made = 0, time = 0;
  const hits = [], perox = [];

  function step() {
    time += 1;
    // a new fast particle now and then
    if (rnd() < 0.06) {
      const w = waters[Math.floor(rnd() * waters.length)];
      if (!w.split) hits.push({ w, x0: w.x - 120 + rnd() * 60, y0: -10, k: 0 });
    }
    for (let i = hits.length - 1; i >= 0; i--) {
      const h = hits[i]; h.k += 0.08;
      if (h.k >= 1) {
        hits.splice(i, 1);
        h.w.split = 1;
        // the pieces join as peroxide: every other split without CO₂, nearly every split with it
        if (rnd() < (withCO2 ? 0.9 : 0.45)) { perox.push({ x: h.w.x, y: h.w.y, age: 0 }); made++; }
      }
    }
    perox.forEach((p) => { p.age++; });
    // old peroxide fades and the ice heals, so the picture keeps going
    while (perox.length > 26) perox.shift();
    waters.forEach((w) => { if (w.split) { w.split += 1; if (w.split > 260) w.split = 0; } });
  }

  function draw() {
    ctx.fillStyle = '#0b1622'; ctx.fillRect(0, 0, W, SURF);
    ctx.fillStyle = '#1b3246'; ctx.fillRect(0, SURF, W, H - SURF);
    ctx.strokeStyle = '#cfe3ee'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, SURF); ctx.lineTo(W, SURF); ctx.stroke();
    waters.forEach((w) => {
      if (w.split) { ctx.fillStyle = '#ffffff55'; ctx.beginPath(); ctx.arc(w.x - 4, w.y, 2, 0, 7); ctx.arc(w.x + 4, w.y + 2, 1.6, 0, 7); ctx.fill(); return; }
      ctx.fillStyle = WATER; ctx.beginPath(); ctx.arc(w.x, w.y, 3.6, 0, Math.PI * 2); ctx.fill();
    });
    if (withCO2) co2s.forEach((c) => co2(ctx, c.x, c.y));
    perox.forEach((p) => peroxide(ctx, p.x, p.y, Math.min(1, 0.4 + p.age / 30)));
    hits.forEach((h) => {
      const x = h.x0 + (h.w.x - h.x0) * h.k, y = h.y0 + (h.w.y - h.y0) * h.k;
      ctx.strokeStyle = HIT; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - (h.w.x - h.x0) * 0.12, y - (h.w.y - h.y0) * 0.12); ctx.lineTo(x, y); ctx.stroke();
    });
    label(t('redox.zoom.lbl_surface'), 16, SURF - 12, '#cfe3ee');
    label(t('redox.zoom.lbl_ice'), 16, H - 14, '#ECE8DF');
  }

  const anim = animate(step, draw, reducedMotion, 400);
  return {
    get running() { return anim.running; },
    get withCO2() { return withCO2; },
    get made() { return made; },
    setCO2(on) { withCO2 = on; made = 0; perox.length = 0; waters.forEach((w) => { w.split = 0; }); if (reducedMotion) for (let i = 0; i < 400; i++) step(); draw(); },
    play: anim.play, pause: anim.pause, dispose: anim.dispose,
  };
}

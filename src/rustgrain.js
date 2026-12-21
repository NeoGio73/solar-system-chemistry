// The close-up of a soil grain at the Phoenix site on Mars (lesson 3), drawn on a canvas at the scale of ions (not
// to scale). The grain is cut in half: iron(II) ions (round grey dots) fill the rock; oxygen molecules (pairs of red
// circles) drift in the air around it. Now and then an iron(II) ion near the surface gives up an electron (a short
// yellow streak) and becomes iron(III) (a rust-red diamond), so a rind of rust grows inward. A switch adds water,
// and the rind grows faster, as iron oxidizes faster when wet. It is a picture of the process, not a simulation:
// the rates are drawing choices.
import { t } from './text.js';
import { setup, labeller, animate } from './closeup.js';

const W = 640, H = 360, CX = 320, CY = 190, R = 140;
const FE2 = '#9aa8b2', FE3 = '#c4532c', O2 = '#e06c62', WATER = '#5fb0e8', E = '#f2d36b';

function diamond(ctx, x, y, r, fill) {
  ctx.fillStyle = fill; ctx.strokeStyle = '#1a0c06'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y); ctx.closePath(); ctx.fill(); ctx.stroke();
}

export function createRustGrain(canvas, reducedMotion) {
  const ctx = setup(canvas), label = labeller(ctx);
  let s = 41;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  // iron ions on a loose grid inside the grain
  const irons = [];
  for (let y = CY - R + 10; y < CY + R; y += 18) for (let x = CX - R + 10; x < CX + R; x += 18) {
    const jx = x + (rnd() - 0.5) * 5, jy = y + (rnd() - 0.5) * 5, d = Math.hypot(jx - CX, jy - CY);
    if (d < R - 6) irons.push({ x: jx, y: jy, d, ox: false });
  }
  const air = Array.from({ length: 22 }, () => ({ a: rnd() * Math.PI * 2, r: R + 18 + rnd() * 60, v: (rnd() - 0.5) * 0.01 }));
  const wet = Array.from({ length: 30 }, () => ({ a: rnd() * Math.PI * 2, r: R + 6 + rnd() * 26, v: (rnd() - 0.5) * 0.006 }));
  let withWater = false, front = R, sparks = [];

  function step() {
    air.forEach((m) => { m.a += m.v; });
    wet.forEach((m) => { m.a += m.v; });
    // an iron(II) ion just inside the rust front gives up an electron; the front creeps inward
    if (rnd() < (withWater ? 0.5 : 0.15)) {
      const cand = irons.filter((i) => !i.ox && i.d > front - 22);
      if (cand.length) {
        const i = cand[Math.floor(rnd() * cand.length)];
        i.ox = true; sparks.push({ x: i.x, y: i.y, k: 0 });
      }
      const left = irons.filter((i) => !i.ox && i.d > front - 22).length;
      if (!left) front = Math.max(30, front - 18);
    }
    sparks.forEach((p) => { p.k += 0.08; });
    sparks = sparks.filter((p) => p.k < 1);
  }

  function draw() {
    ctx.fillStyle = '#1d1410'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#4b4f52'; ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a7462'; ctx.lineWidth = 2; ctx.stroke();
    if (withWater) wet.forEach((m) => { ctx.fillStyle = WATER; ctx.beginPath(); ctx.arc(CX + Math.cos(m.a) * m.r, CY + Math.sin(m.a) * m.r, 3, 0, Math.PI * 2); ctx.fill(); });
    air.forEach((m) => {
      const x = CX + Math.cos(m.a) * m.r, y = CY + Math.sin(m.a) * m.r;
      if (y < 4 || y > H - 4) return;
      ctx.fillStyle = O2; ctx.beginPath(); ctx.arc(x - 3, y, 3, 0, Math.PI * 2); ctx.arc(x + 3, y, 3, 0, Math.PI * 2); ctx.fill();
    });
    irons.forEach((i) => {
      if (i.ox) diamond(ctx, i.x, i.y, 5, FE3);
      else { ctx.fillStyle = FE2; ctx.beginPath(); ctx.arc(i.x, i.y, 3.6, 0, Math.PI * 2); ctx.fill(); }
    });
    sparks.forEach((p) => {
      const dx = (p.x - CX) / Math.hypot(p.x - CX, p.y - CY) || 0, dy = (p.y - CY) / Math.hypot(p.x - CX, p.y - CY) || 0, L = 10 + p.k * 26;
      ctx.strokeStyle = E; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p.x + dx * (L - 10), p.y + dy * (L - 10)); ctx.lineTo(p.x + dx * L, p.y + dy * L); ctx.stroke();
    });
    label(t('redox.rustz.lbl_grain'), CX, CY + R + 26, '#ECE8DF', 'center');
    label(t('redox.rustz.lbl_air'), 16, 26, '#ECE8DF');
  }

  const anim = animate(step, draw, reducedMotion, 120);
  return {
    get running() { return anim.running; },
    get withWater() { return withWater; },
    get oxidized() { return irons.filter((i) => i.ox).length; },
    get total() { return irons.length; },
    setWater(on) {
      withWater = on; front = R; sparks = []; irons.forEach((i) => { i.ox = false; });
      for (let k = 0; k < 120; k++) step();
      draw();
    },
    play: anim.play, pause: anim.pause, dispose: anim.dispose,
  };
}

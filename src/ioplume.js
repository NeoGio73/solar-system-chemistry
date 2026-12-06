// The close-up of a volcanic vent on Io (lesson 3), drawn on a canvas at the scale of molecules (not to scale).
// Sulfur gases leave the vent and rise in an umbrella: sulfur dioxide (triangles, bent like the molecule), sulfur
// monoxide (squares) and S₂ (two joined circles). Some S₂ pairs meet and join into longer chains (a row of red
// circles) that fall to the ground and colour it red; SO₂ falls as white frost. One species at a time can be picked
// out, and the others dim, so students can match each shape to sulfur's oxidation number. It is a picture of the
// process, not a simulation: the shares and rates are drawing choices.
import { t } from './text.js';
import { setup, labeller, animate } from './closeup.js';

const W = 640, H = 360, GROUND = 318, VX = W / 2;
const COL = { so2: '#f4efe0', so: '#8fd0f4', s2: '#e8c64a', chain: '#d0503c' };
const KINDS = ['so2', 'so2', 'so2', 'so2', 'so2', 'so2', 'so', 's2', 's2'];   // drawing mix: SO₂ most, then S₂, then SO

function shape(ctx, kind, x, y, a) {
  ctx.globalAlpha = a; ctx.fillStyle = COL[kind]; ctx.strokeStyle = '#0b0e11'; ctx.lineWidth = 1;
  ctx.beginPath();
  if (kind === 'so2') { ctx.moveTo(x, y - 5); ctx.lineTo(x + 5.5, y + 4); ctx.lineTo(x - 5.5, y + 4); ctx.closePath(); }
  else if (kind === 'so') ctx.rect(x - 4, y - 4, 8, 8);
  else if (kind === 's2') { ctx.arc(x - 3.4, y, 3.6, 0, Math.PI * 2); ctx.moveTo(x + 7, y); ctx.arc(x + 3.4, y, 3.6, 0, Math.PI * 2); }
  else for (let k = 0; k < 4; k++) { ctx.moveTo(x - 9 + k * 6 + 3, y + (k % 2) * 3); ctx.arc(x - 9 + k * 6, y + (k % 2) * 3, 3, 0, Math.PI * 2); }
  ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1;
}

export function createIoVent(canvas, reducedMotion) {
  const ctx = setup(canvas), label = labeller(ctx);
  let s = 31;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const gas = [], ground = [];
  let pick = null;

  function step() {
    // new molecules leave the vent on paths that rise and spread like an umbrella
    if (rnd() < 0.8) {
      const ang = (rnd() - 0.5) * 0.7, v = 4.2 + rnd() * 0.8;
      gas.push({ kind: KINDS[Math.floor(rnd() * KINDS.length)], x: VX + (rnd() - 0.5) * 10, y: GROUND - 4, vx: Math.sin(ang) * v, vy: -Math.cos(ang) * v, age: 0 });
    }
    for (let i = gas.length - 1; i >= 0; i--) {
      const g = gas[i];
      const before = g.vy;
      g.x += g.vx; g.y += g.vy; g.vy += 0.045; g.age++;
      // at the top of its path, an S₂ may meet another and join into a longer chain
      if (g.kind === 's2' && before < 0 && g.vy >= 0 && rnd() < 0.4) g.kind = 'chain';
      if (g.y >= GROUND - 2 && g.vy > 0) {
        if (g.kind === 'chain' || g.kind === 'so2') ground.push({ kind: g.kind, x: g.x, y: GROUND + 4 + rnd() * 10 });
        gas.splice(i, 1);
      } else if (g.x < -20 || g.x > W + 20) gas.splice(i, 1);
    }
    while (ground.length > 120) ground.shift();
  }

  function draw() {
    ctx.fillStyle = '#0b0e11'; ctx.fillRect(0, 0, W, GROUND);
    ctx.fillStyle = '#c9b25a'; ctx.fillRect(0, GROUND, W, H - GROUND);
    ctx.fillStyle = '#3a2a1a'; ctx.beginPath(); ctx.ellipse(VX, GROUND + 2, 26, 8, 0, 0, Math.PI * 2); ctx.fill();
    ground.forEach((d) => {
      if (d.kind === 'chain') { ctx.fillStyle = COL.chain; ctx.fillRect(d.x - 4, d.y - 2, 8, 4); }
      else { ctx.fillStyle = '#f7f4ea'; ctx.fillRect(d.x - 2, d.y - 1, 4, 2); }
    });
    gas.forEach((g) => {
      const on = !pick || g.kind === pick || (pick === 's2' && g.kind === 'chain');
      shape(ctx, g.kind, g.x, g.y, on ? 1 : 0.18);
    });
    label(t('redox.ioz.lbl_vent'), VX, GROUND + 30, '#ECE8DF', 'center');
    label(t('redox.ioz.lbl_ground'), 16, H - 14, '#ECE8DF');
  }

  const anim = animate(step, draw, reducedMotion, 300);
  return {
    get running() { return anim.running; },
    get pick() { return pick; },
    setPick(k) { pick = k || null; draw(); },
    play: anim.play, pause: anim.pause, dispose: anim.dispose,
  };
}

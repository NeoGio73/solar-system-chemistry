// The three close-ups of lesson 4, drawn on a canvas at the scale of atoms (not to scale). Each is a picture of a
// process, not a simulation: rates and sizes are drawing choices; the wavelengths named come from the data.
//   createSodiumGlow (Io): sunlight of many wavelengths streams through a cloud of sodium atoms. Only light at
//     sodium's own D-line wavelength is taken in; it lifts the 3s electron to 3p, which falls back and gives
//     the same yellow light out in a new direction. A slider dims the sunlight, and the glow dims with it.
//   createSaltIce (Europa): white sunlight falls on ice. Salt grains (diamonds) take out light near the salt's
//     absorption wavelength; the rest bounces back to the telescope, whose reflected spectrum shows a dip. A
//     switch takes the salt away and the dip goes.
//   createAurora (Jupiter): fast particles stream down a field line into hydrogen in the upper air, lift its
//     electron from n = 1 to n = 2, and it falls back giving off ultraviolet light. A switch shows the scene as an
//     ultraviolet camera sees it, or as the eye does: the eye sees nothing.
// Shapes carry meaning as well as color: absorbed light ends in a ring, sent-on light carries an arrowhead, salt
// grains are diamonds, atoms are circles with their electron's orbit drawn.
import { t, val } from './text.js';
import { setup, labeller, animate } from './closeup.js';

const W = 640, H = 360;
const lcg = (seed) => { let s = seed; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
// colors for the picture only; violet to red across the visible range in the data
const BANDS = [['#8a4dff', 0.08], ['#3d6bff', 0.2], ['#22c06a', 0.45], ['#f2c200', 0.63], ['#ff3b2a', 0.92]];
const YELLOW = '#f2c200', UV = '#c9a0ff';
const vis = () => [val('examples.visible_low').value, val('examples.visible_high').value];
const nmOf = (f) => { const [lo, hi] = vis(); return lo + f * (hi - lo); };

function photon(ctx, x, y, dx, dy, col, len, head, phase) {
  // a short wavy stroke along (dx, dy); an arrowhead when it is light going on, none when it is about to be absorbed
  const n = Math.hypot(dx, dy) || 1, ux = dx / n, uy = dy / n, px = -uy, py = ux;
  ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i <= 14; i++) {
    const s = (i / 14) * len, w = Math.sin(i * 1.4 + phase) * 3;
    const X = x - ux * (len - s) + px * w, Y = y - uy * (len - s) + py * w;
    i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
  }
  ctx.stroke();
  if (head) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + ux * 6, y + uy * 6); ctx.lineTo(x + px * 4, y + py * 4); ctx.lineTo(x - px * 4, y - py * 4); ctx.closePath(); ctx.fill(); }
}
function ring(ctx, x, y, r, col, a) { ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
function atom(ctx, x, y, label, excited, rIn, rOut, col) {
  ctx.strokeStyle = '#5B6672'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
  ctx.beginPath(); ctx.arc(x, y, rIn, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, rOut, 0, 7); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = '#9aa8b2'; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill();
  ctx.fillStyle = '#0B0E11'; ctx.font = '600 8px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(label, x, y + 3);
  const r = excited ? rOut : rIn;
  ctx.fillStyle = excited ? col : '#ECE8DF'; ctx.beginPath(); ctx.arc(x + r * 0.71, y - r * 0.71, excited ? 4 : 3, 0, 7); ctx.fill();
  if (excited) ring(ctx, x + r * 0.71, y - r * 0.71, 7, col, 0.9);
}

// ---------------------------------------------------------------- Io: sodium atoms glowing in sunlight
export function createSodiumGlow(canvas, reducedMotion) {
  const ctx = setup(canvas), label = labeller(ctx), rnd = lcg(31);
  const atoms = Array.from({ length: 14 }, (_, i) => ({ x: 70 + (i % 7) * 70 + rnd() * 24, y: 90 + Math.floor(i / 7) * 120 + rnd() * 40, ex: 0 }));
  const light = [], out = [];
  let sun = 1, recent = [], time = 0;
  function step() {
    time++;
    // sunlight of every color arrives from the right; a fifth of it is at sodium's yellow wavelength (a drawing choice)
    if (rnd() < 0.3 * sun) {
      const b = Math.floor(rnd() * BANDS.length);
      light.push({ x: W + 10, y: 40 + rnd() * (H - 80), b, gone: false });
    }
    for (const p of light) {
      p.x -= 4;
      if (BANDS[p.b][0] !== YELLOW) continue;
      for (const a of atoms) if (!a.ex && Math.abs(p.x - a.x) < 14 && Math.abs(p.y - a.y) < 14) { a.ex = 1; p.gone = true; break; }
    }
    for (let i = light.length - 1; i >= 0; i--) if (light[i].gone || light[i].x < -20) light.splice(i, 1);
    for (const a of atoms) if (a.ex && ++a.ex > 28) {
      a.ex = 0; const ang = rnd() * Math.PI * 2;
      out.push({ x: a.x, y: a.y, dx: Math.cos(ang) * 3.4, dy: Math.sin(ang) * 3.4, age: 0 }); recent.push(time);
    }
    for (const o of out) { o.x += o.dx; o.y += o.dy; o.age++; }
    for (let i = out.length - 1; i >= 0; i--) if (out[i].age > 70) out.splice(i, 1);
    recent = recent.filter((k) => time - k < 300);
  }
  function draw() {
    ctx.fillStyle = '#05080c'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = `rgba(242,194,0,${Math.min(0.16, recent.length / 300)})`; ctx.fillRect(0, 0, W, H);
    for (const p of light) photon(ctx, p.x, p.y, -1, 0, BANDS[p.b][0], 22, true, p.x * 0.2);
    for (const a of atoms) atom(ctx, a.x, a.y, 'Na', a.ex > 0, 11, 19, YELLOW);
    for (const o of out) photon(ctx, o.x, o.y, o.dx, o.dy, YELLOW, 20, true, o.age);
    label(t('light.naz.lbl_sun'), W - 14, 24, '#ECE8DF', 'right');
    label(t('light.naz.lbl_cloud'), 14, H - 14, YELLOW);
  }
  const anim = animate(step, draw, reducedMotion, 300);
  return {
    get running() { return anim.running; },
    get sunlight() { return sun; },
    get glow() { return recent.length; },
    setSunlight(f) {
      // dimmer light: drop the oldest glows in proportion, so the glow follows the slider at once without going dark
      // on every tick of a drag; brighter light simply builds up more glow as it runs
      if (f < sun && sun > 0) recent = recent.slice(recent.length - Math.round(recent.length * f / sun));
      sun = f;
      if (reducedMotion) { recent = []; for (let i = 0; i < 300; i++) step(); }
      draw();
    },
    play: anim.play, pause: anim.pause, dispose: anim.dispose,
  };
}

// ---------------------------------------------------------------- Europa: salt taking blue out of reflected sunlight
export function createSaltIce(canvas, reducedMotion) {
  const ctx = setup(canvas), label = labeller(ctx), rnd = lcg(53);
  const SURF = 250, SALT_F = (val('europa.nacl_band').value - vis()[0]) / (vis()[1] - vis()[0]);
  // the five colors of the picture, with the blue one placed at the salt's absorption wavelength
  const BANDS = [['#8a4dff', 0.04], ['#3d6bff', SALT_F], ['#22c06a', 0.45], ['#f2c200', 0.63], ['#ff3b2a', 0.92]];
  const absorbs = (b) => b === 1;
  const grains = Array.from({ length: 16 }, (_, i) => ({ x: 24 + i * 38 + rnd() * 14, y: SURF + 10 + rnd() * 26 }));
  const rays = [];
  let salt = true, back = BANDS.map(() => 0), sent = BANDS.map(() => 0);
  function step() {
    // rays start far enough left that, after going down and back up, they end before the bar chart's box
    if (rnd() < 0.45) { const b = Math.floor(rnd() * BANDS.length), x = 30 + rnd() * (W * 0.7 - 170); rays.push({ x, y: -10, b, down: true, gone: 0 }); }
    for (const r of rays) {
      if (r.gone) { r.gone++; continue; }
      if (r.down) {
        r.y += 5; r.x += 1.2;
        if (r.y >= SURF + 8) {
          const hit = salt && grains.some((g) => Math.abs(g.x - r.x) < 11);
          if (hit && absorbs(r.b)) { r.gone = 1; sent[r.b]++; } else { r.down = false; }
        }
      } else { r.y -= 5; r.x += 1.6; if (r.y < 60) { back[r.b]++; sent[r.b]++; r.gone = 30; } }
    }
    for (let i = rays.length - 1; i >= 0; i--) if (rays[i].gone > 12) rays.splice(i, 1);
    // keep a running window so the bars follow a switch
    if (sent.reduce((a, b) => a + b, 0) > 400) { back = back.map((v) => v * 0.5); sent = sent.map((v) => v * 0.5); }
  }
  function draw() {
    ctx.fillStyle = '#05080c'; ctx.fillRect(0, 0, W, SURF);
    ctx.fillStyle = '#c9d8e2'; ctx.fillRect(0, SURF, W, H - SURF);
    if (salt) for (const g of grains) { ctx.fillStyle = '#f4f1e8'; ctx.strokeStyle = '#5a4a2a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(g.x, g.y - 8); ctx.lineTo(g.x + 8, g.y); ctx.lineTo(g.x, g.y + 8); ctx.lineTo(g.x - 8, g.y); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    for (const r of rays) {
      const col = BANDS[r.b][0];
      if (r.gone && r.down) { ring(ctx, r.x, r.y, 4 + r.gone, col, 1 - r.gone / 12); continue; }
      if (r.gone) continue;
      photon(ctx, r.x, r.y, r.down ? 1.2 : 1.6, r.down ? 5 : -5, col, 20, true, r.y * 0.3);
    }
    // the telescope's reflected spectrum: how much of each color came back, as bars
    const bx = W * 0.7, bw = W - bx - 16, by = 24, bh = 120;
    ctx.fillStyle = 'rgba(11,14,17,0.85)'; ctx.fillRect(bx - 8, by - 18, bw + 16, bh + 44);
    BANDS.forEach(([col], i) => {
      const f = sent[i] ? back[i] / sent[i] : 0, x = bx + i * (bw / BANDS.length) + 4, w = bw / BANDS.length - 8;
      ctx.fillStyle = col; ctx.fillRect(x, by + bh - f * bh, w, f * bh);
      ctx.fillStyle = '#A7AFB6'; ctx.font = '11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(String(Math.round(nmOf(BANDS[i][1]) / 10) * 10), x + w / 2, by + bh + 14);
    });
    ctx.fillStyle = '#ECE8DF'; ctx.font = '600 12px sans-serif'; ctx.textAlign = 'left'; ctx.fillText(t('light.saltz.lbl_bars'), bx - 2, by - 4);
    ctx.fillStyle = '#A7AFB6'; ctx.font = '11px sans-serif'; ctx.fillText(t('light.saltz.lbl_nm'), bx - 2, by + bh + 28);
    label(t('light.saltz.lbl_sun'), 14, 24, '#ECE8DF');
    label(t(salt ? 'light.saltz.lbl_ice_salt' : 'light.saltz.lbl_ice'), 14, H - 14, '#ECE8DF');
  }
  const anim = animate(step, draw, reducedMotion, 500);
  const share = (i) => (sent[i] ? Math.round(100 * back[i] / sent[i]) : 0);
  const blue = BANDS.findIndex((_, i) => absorbs(i)), red = BANDS.length - 1;
  return {
    get running() { return anim.running; },
    get salt() { return salt; },
    get blueBack() { return share(blue); },
    get redBack() { return share(red); },
    setSalt(on) { salt = on; back = BANDS.map(() => 0); sent = BANDS.map(() => 0); rays.length = 0; for (let i = 0; i < (reducedMotion ? 900 : 300); i++) step(); draw(); },
    play: anim.play, pause: anim.pause, dispose: anim.dispose,
  };
}

// ---------------------------------------------------------------- Jupiter: hydrogen glowing in the aurora
export function createAurora(canvas, reducedMotion, level) {
  const ctx = setup(canvas), label = labeller(ctx), rnd = lcg(71);
  const TOP = 70;
  const atoms = Array.from({ length: 18 }, (_, i) => ({ x: 50 + (i % 9) * 66 + rnd() * 20, y: TOP + 60 + Math.floor(i / 9) * 110 + rnd() * 40, ex: 0 }));
  const fast = [], out = [];
  let uvCam = true, made = 0;
  function step() {
    if (rnd() < 0.22) fast.push({ x: 40 + rnd() * (W - 80), y: -10, vx: -0.6 + rnd() * 1.2 });
    for (const f of fast) {
      f.y += 6; f.x += f.vx;
      for (const a of atoms) if (!a.ex && Math.abs(f.x - a.x) < 16 && Math.abs(f.y - a.y) < 16) { a.ex = 1; f.y += 4; f.vx *= 1.6; }
    }
    for (let i = fast.length - 1; i >= 0; i--) if (fast[i].y > H + 10) fast.splice(i, 1);
    for (const a of atoms) if (a.ex && ++a.ex > 24) {
      a.ex = 0; made++; const ang = rnd() * Math.PI * 2;
      out.push({ x: a.x, y: a.y, dx: Math.cos(ang) * 3.4, dy: Math.sin(ang) * 3.4, age: 0 });
    }
    for (const o of out) { o.x += o.dx; o.y += o.dy; o.age++; }
    for (let i = out.length - 1; i >= 0; i--) if (out[i].age > 60) out.splice(i, 1);
  }
  function draw() {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05080c'); g.addColorStop(1, '#2a2116');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#8CC8E8'; ctx.setLineDash([6, 6]); ctx.lineWidth = 1;
    for (const x of [120, 320, 520]) { ctx.beginPath(); ctx.moveTo(x - 30, 0); ctx.lineTo(x + 30, H); ctx.stroke(); }
    ctx.setLineDash([]);
    for (const f of fast) { ctx.strokeStyle = '#ECE8DF'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(f.x - f.vx * 3, f.y - 18); ctx.lineTo(f.x, f.y); ctx.stroke(); }
    for (const a of atoms) atom(ctx, a.x, a.y, 'H', a.ex > 0, 9, 17, UV);
    for (const o of out) {
      if (uvCam) photon(ctx, o.x, o.y, o.dx, o.dy, UV, 20, true, o.age);
      else { ctx.globalAlpha = 0.35; ctx.setLineDash([2, 4]); photon(ctx, o.x, o.y, o.dx, o.dy, '#5B6672', 20, false, o.age); ctx.setLineDash([]); ctx.globalAlpha = 1; }
    }
    label(t('light.auroz.lbl_field'), 14, 24, '#8CC8E8');
    label(t(uvCam ? 'light.auroz.lbl_uv' : 'light.auroz.lbl_eye'), W - 14, 24, uvCam ? UV : '#ECE8DF', 'right');
    label(t(level === 'general' ? 'light.auroz.lbl_jump_gen' : 'light.auroz.lbl_jump'), 14, H - 14, '#ECE8DF');
  }
  const anim = animate(step, draw, reducedMotion, 300);
  return {
    get running() { return anim.running; },
    get uvCam() { return uvCam; },
    get made() { return made; },
    setView(uv) { uvCam = uv; draw(); },
    play: anim.play, pause: anim.pause, dispose: anim.dispose,
  };
}

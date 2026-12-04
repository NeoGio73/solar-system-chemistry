// Europa: the moon with its reddish lines and young chaos terrain, Jupiter far behind, Jupiter's magnetic
// field sweeping past, and the field a conducting ocean makes in response. Drawn for clarity, not to scale.
//
// The field picture is a teaching model, not a fit to Galileo's data: Jupiter's field at Europa is drawn as
// a steady part plus a part that swings back and forth (reversing every half cycle; the time comes from the
// data file). A conducting sphere answers only the changing part, with the field of a magnetic dipole that
// pushes back against the change (the textbook result for a conducting sphere in a changing uniform field).
import * as THREE from 'three';
import { rng, dirFromLonLat, lonLatOf, noiseCanvas, upscale, stamp, canvasTexture, imageTexture, makeGiant, layer, setCut, makeCaps, CAP, turnToFace } from './common.js';
import { val } from './text.js';

const DRAWN_CHAOS = [100, -12];   // where the drawn map (used only without the maps file) puts its chaos terrain
// The USGS mosaic runs from 0° at its left edge eastward, so a place given in west longitude sits at 360° − west.
function taraRegio() { const t = val('europa.tara_regio_center'); return [360 - t.lon, t.lat]; }
// where Cassini's Jupiter map (PIA07782) shows the Great Red Spot, read off the picture: map longitude from the
// left edge and latitude, in degrees. Used only to turn Jupiter so the spot faces the viewer.
const RED_SPOT_ON_MAP = [131, -20];
const CAMERA = { pos: [0.9, 0.7, 6.6], target: [0, 0.05, 0] };

function surfaceMap(width) {
  const chaos = dirFromLonLat(DRAWN_CHAOS[0], DRAWN_CHAOS[1]);
  // icy plains with mottled darker patches (chaos terrain); near the drawn Tara Regio the patches turn yellowish
  const base = noiseCanvas(width / 2, 21, 2.2, 5, (n, lat, v, noise) => {
    const k = (n - 0.5) * 1.4;
    const patch = Math.max(0, Math.min(1, (noise(v.x * 5.5 + 3, v.y * 5.5, v.z * 5.5) - 0.62) * 8));
    const mottle = noise(v.x * 18, v.y * 18, v.z * 18);
    const near = Math.max(0, (v.dot(chaos) - 0.93) / 0.07);
    let r = 226 + 26 * k, g = 216 + 24 * k, b = 198 + 18 * k;
    const p = patch * (0.55 + 0.45 * mottle);
    r -= p * 48; g -= p * 62; b -= p * 70;
    if (near > 0) { const y = near * (0.6 + 0.4 * mottle); r = r * (1 - y) + 205 * y; g = g * (1 - y) + 168 * y; b = b * (1 - y) + 92 * y; }
    return [r, g, b];
  });
  const c = upscale(base, width), ctx = c.getContext('2d');
  const r = rng(314);
  const v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Quaternion();
  // lines: many thin arcs of great circles, a few wide bands with a darker edge on each side
  const nLines = Math.round(60 + width / 24);
  for (let i = 0; i < nLines; i++) {
    a.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize();
    b.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).cross(a).normalize();
    const len = 0.25 + 1.4 * r(), start = r() * Math.PI * 2, wide = 0.12 + 0.5 * Math.pow(r(), 3);
    const band = r() < 0.15, steps = Math.round(len * 220), alpha = 0.06 + 0.12 * r();
    for (let s = 0; s <= steps; s++) {
      q.setFromAxisAngle(a, start + len * s / steps);
      v.copy(b).applyQuaternion(q);
      const [lon, lat] = lonLatOf(v);
      if (band) { stamp(ctx, lon, lat, wide * 2.6, '#9a6a4c', alpha * 0.7); stamp(ctx, lon, lat, wide * 1.3, '#d9c6ad', alpha * 0.6); }
      else stamp(ctx, lon, lat, wide, '#7c4a32', alpha);
    }
  }
  return c;
}

export function createEuropa({ T, sun, planes, period, maps }) {
  const root = new THREE.Group();
  const moon = new THREE.Group();
  root.add(moon);

  const real = !!(maps && maps.europa);
  const map = real ? imageTexture(maps.europa) : canvasTexture(surfaceMap(T.tex));
  const CHAOS = real ? taraRegio() : DRAWN_CHAOS;
  const chaosDir = dirFromLonLat(CHAOS[0], CHAOS[1]);
  // start with Tara Regio turned towards the viewer
  moon.rotation.y = turnToFace(chaosDir, new THREE.Vector3().fromArray(CAMERA.pos));
  moon.rotation.x = 0.12;
  const ice = layer({ radius: 1, seg: T.seg, outside: new THREE.MeshStandardMaterial({ map, roughness: 0.82 }), insideColor: 0xd6e6ee, planes });
  const oceanMat = new THREE.MeshStandardMaterial({ color: 0x1d5f9a, roughness: 0.3, emissive: 0x06203a });
  const ocean = layer({ radius: 0.88, seg: T.seg, outside: oceanMat, insideColor: 0x1a5590, planes });
  const core = layer({ radius: 0.68, seg: T.seg, outside: new THREE.MeshStandardMaterial({ color: 0x7a6656, roughness: 0.95 }), insideColor: 0x5e4c3e, planes });
  moon.add(ice, ocean, core);
  const layers = [ice, ocean, core];

  // the faces of the cut (the middle one turns to ice when the inside is set to solid ice)
  const caps = makeCaps([
    { rIn: 0.88, rOut: 1.0, kind: CAP.ice, seed: 4 },
    { rIn: 0.68, rOut: 0.88, kind: CAP.water, seed: 5 },
    { rIn: 0, rOut: 0.68, kind: CAP.rock, seed: 6 },
  ], sun);
  root.add(caps.group);

  // Jupiter, far behind: Cassini's map when the maps file is there, turned so the Great Red Spot faces the viewer
  const jupMap = maps && maps.jupiter ? imageTexture(maps.jupiter) : null;
  const jupiter = makeGiant({ radius: 8.5, colors: ['#b98c62', '#efe1c8', '#9c6b48', '#f3e8d4'], turbulence: 0.12, sun, seed: 7.0, map: jupMap });
  jupiter.position.set(15, 1, -62);
  if (jupMap) jupiter.rotation.y = turnToFace(dirFromLonLat(RED_SPOT_ON_MAP[0], RED_SPOT_ON_MAP[1]), new THREE.Vector3().fromArray(CAMERA.pos).sub(jupiter.position));
  root.add(jupiter);

  // Galileo's path: a dashed line skimming past (height not to scale)
  const path = [];
  for (let i = 0; i <= 80; i++) { const s = (i / 80 - 0.5) * 7; path.push(new THREE.Vector3(s, 1.22 - 0.02 * s * s, -0.4 + 0.1 * s)); }
  const galileoGeo = new THREE.BufferGeometry().setFromPoints(path);
  const galileo = new THREE.Line(galileoGeo, new THREE.LineDashedMaterial({ color: 0x9fb4c4, dashSize: 0.12, gapSize: 0.08, transparent: true, opacity: 0.75 }));
  galileo.computeLineDistances();
  root.add(galileo);

  // magnetic field lines, traced every frame
  const NL = T.lines, STEPS = T.steps, H = 0.05;
  // seed points in a band through the moon's centre, spread across and in depth; lines are traced both ways
  const seeds = [];
  for (let i = 0; i < NL; i++) {
    const x = -2.5 + 5.0 * (i + 0.5) / NL, z = ((i % 3) - 1) * 0.55;
    seeds.push(new THREE.Vector3(x, Math.hypot(x, z) < 1.1 ? 1.35 : 0, z));
  }
  const linePos = new Float32Array(NL * STEPS * 2 * 3);   // STEPS segments per line (half each way)
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
  const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: 0x8fd0f4, transparent: true, opacity: 0.9 }));
  lines.frustumCulled = false;
  root.add(lines);

  // arrows for the field the ocean makes
  const arrowDirs = [];
  for (let i = 0; i < 10; i++) { const a = (i + 0.5) / 10 * Math.PI * 2; arrowDirs.push(new THREE.Vector3(Math.cos(a), Math.sin(a), 0.5).normalize()); }
  const arrows = arrowDirs.map(() => {
    const h = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(), 0.2, 0xf0b25a, 0.07, 0.05);
    root.add(h); return h;
  });

  const STEADY = 0.55, SWING = 1.0, RC = 0.9;
  const bVar = new THREE.Vector3(), tmp = new THREE.Vector3(), rhat = new THREE.Vector3();
  let conducting = true, showField = true, phase = 0;   // phase: time in hours
  const swing = () => SWING * Math.sin(Math.PI * phase / period);   // reverses every `period` hours

  function field(p, out) {
    const s = swing();
    out.set(s, -STEADY, 0);
    if (!conducting) return out;
    const r = p.length();
    if (r < 1e-3) return out;
    rhat.copy(p).divideScalar(r);
    bVar.set(s, 0, 0);
    // conducting sphere: B_induced = -(Rc³ / 2r³) [3 (b·r̂) r̂ − b]
    const k = -(RC * RC * RC) / (2 * r * r * r);
    tmp.copy(rhat).multiplyScalar(3 * bVar.dot(rhat)).sub(bVar).multiplyScalar(k);
    return out.add(tmp);
  }

  const p = new THREE.Vector3(), f = new THREE.Vector3(), mid = new THREE.Vector3();
  function trace() {
    let w = 0;
    const half = STEPS / 2;
    for (const s0 of seeds) {
      for (const sign of [1, -1]) {
        p.copy(s0);
        for (let i = 0; i < half; i++) {
          // midpoint step along (or against) the field direction
          field(p, f).normalize().multiplyScalar(sign);
          mid.copy(p).addScaledVector(f, H / 2);
          field(mid, f).normalize().multiplyScalar(sign);
          const x0 = p.x, y0 = p.y, z0 = p.z;
          p.addScaledVector(f, H);
          // segments inside the moon are not drawn; the line carries on out the other side
          const inside = p.lengthSq() < 1.0 || x0 * x0 + y0 * y0 + z0 * z0 < 1.0;
          if (inside || p.lengthSq() > 30) { linePos.fill(0, w, w + 6); w += 6; continue; }
          linePos[w++] = x0; linePos[w++] = y0; linePos[w++] = z0;
          linePos[w++] = p.x; linePos[w++] = p.y; linePos[w++] = p.z;
        }
      }
    }
    lineGeo.attributes.position.needsUpdate = true;
  }

  function updateArrows() {
    const s = swing();
    for (let i = 0; i < arrows.length; i++) {
      const d = arrowDirs[i], at = d.clone().multiplyScalar(1.2);
      field(at, f);
      f.x -= s; f.y += STEADY;   // keep only the ocean's own part
      const len = f.length();
      const show = conducting && showField && len > 0.02;
      arrows[i].visible = show;
      if (show) {
        arrows[i].position.copy(at);
        arrows[i].setDirection(f.clone().normalize());
        arrows[i].setLength(0.08 + Math.min(0.26, len * 0.6), 0.07, 0.05);
      }
    }
  }

  // the ice–ocean close-up: a point on the cut face (the plane z = 0, the one facing the camera) where the ocean
  // meets the ice shell, marked by a soft pale glow while the cut is open and the ocean is shown
  const iceOceanPt = new THREE.Vector3(Math.cos(-0.55), Math.sin(-0.55), 0).multiplyScalar(0.88).setZ(0.004);
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(225,245,255,1)'); gr.addColorStop(0.4, 'rgba(150,205,240,0.5)'); gr.addColorStop(1, 'rgba(150,205,240,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  })();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.position.copy(iceOceanPt); glow.scale.setScalar(0.14); glow.visible = false;
  root.add(glow);
  let cutOn = false, oceanOn = true;
  const showGlow = () => { glow.visible = cutOn && oceanOn; };

  const tmpV = new THREE.Vector3();
  // label points on the wedge's cut face (the plane x = 0), at each layer's depth, spread along the face
  const wedge = (r) => (out) => out.set(0.02, 0.9, 0.44).normalize().multiplyScalar(r);
  const anchors = {
    moon: (out) => out.set(-0.75, 1.05, 0.3),
    jupiter: (out) => out.copy(jupiter.position).add(tmpV.set(0, 9.6, 0)),
    chaos: (out) => out.copy(chaosDir).applyEuler(moon.rotation),
    chaosNormal: (out) => out.copy(chaosDir).applyEuler(moon.rotation),
    galileo: (out) => out.set(-1.5, 1.2, -0.55),
    induced: (out) => out.copy(arrowDirs[1]).multiplyScalar(1.55),
    ice: wedge(0.95), ocean: wedge(0.79), core: wedge(0.34),
    iceOcean: (out) => out.copy(iceOceanPt),
    iceOceanNormal: (out) => out.set(0, 0, 1),
  };

  trace(); updateArrows();
  let capTime = 0;
  return {
    root, layers, anchors,
    camera: CAMERA,
    setCut(on) { setCut(layers, planes, on); caps.group.visible = on; cutOn = on; showGlow(); },
    realMap: real,
    setField(on) { showField = on; lines.visible = on; updateArrows(); },
    setInside(isOcean) {
      conducting = isOcean;
      oceanMat.color.set(isOcean ? 0x1d5f9a : 0xbcd2de);
      oceanMat.emissive.set(isOcean ? 0x06203a : 0x000000);
      oceanMat.roughness = isOcean ? 0.3 : 0.7;
      ocean.userData.inMat.color.set(isOcean ? 0x1a5590 : 0xc4d8e4);
      caps.setKind(1, isOcean ? CAP.water : CAP.ice);
      oceanOn = isOcean; showGlow();
      trace(); updateArrows();
    },
    hours: () => phase % (2 * period),
    swing: () => swing(),
    fieldShown: () => showField,
    update(dt, moving) {
      if (!moving) return;
      glow.scale.setScalar(0.13 + 0.025 * Math.sin(phase * 0.7));
      moon.rotation.y += dt * 0.03;
      capTime += dt; caps.update(capTime);
      phase += dt * (period / 6);   // one reversal every 6 s on screen
      if (showField) { trace(); updateArrows(); }
    },
    dispose() {
      root.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); } });
      map.dispose(); caps.dispose(); glowTex.dispose();
      if (jupMap) jupMap.dispose();
    },
  };
}

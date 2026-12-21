// Lesson 3: Io, the sulfur world. A globe with the USGS Galileo/Voyager colour map (maps/redox-<tier>.js; without it
// a drawn sulfur-coloured surface stands in), a drawn volcanic plume of sulfur gases, and a cutaway that shows the
// core of iron and iron sulfide at the size Galileo's gravity data give it (about half of Io's diameter, from
// data/worlds.json). The plume's height and the mantle's look are drawing choices; the scene is not to scale.
import * as THREE from 'three';
import { rng, noiseCanvas, upscale, canvasTexture, imageTexture, layer, setCut, makeCaps, CAP } from './common.js';
import { val } from './text.js';

const CAMERA = { pos: [1.0, 1.1, 4.6], target: [0, 0.05, 0] };

// a drawn surface used only without the maps file: sulfur yellows and oranges with dark spots
function drawnSurface(width) {
  const base = noiseCanvas(width / 2, 77, 2.6, 5, (n, lat, v, noise) => {
    const spot = noise(v.x * 9 + 1, v.y * 9, v.z * 9) > 0.78 ? 0.35 : 1;
    const warm = noise(v.x * 3, v.y * 3 + 5, v.z * 3);
    return [(205 + 40 * n) * spot, (170 + 50 * n - 40 * warm) * spot, (70 + 40 * n - 30 * warm) * spot];
  });
  return upscale(base, width);
}

export function createIo({ T, sun, planes, maps }) {
  const root = new THREE.Group();
  const moon = new THREE.Group();
  moon.rotation.x = 0.1;
  root.add(moon);
  const real = !!(maps && maps.io);
  const map = real ? imageTexture(maps.io) : canvasTexture(drawnSurface(T.tex));
  const rCore = val('io.core_fraction').value;
  const crust = layer({ radius: 1, seg: T.seg, outside: new THREE.MeshStandardMaterial({ map, roughness: 0.9 }), insideColor: 0x8a6a4a, planes });
  const core = layer({ radius: rCore, seg: T.seg, outside: new THREE.MeshStandardMaterial({ color: 0x6d6150, roughness: 0.6, metalness: 0.3 }), insideColor: 0x5a4e40, planes });
  moon.add(crust, core);
  const layers = [crust, core];
  const caps = makeCaps([
    { rIn: rCore, rOut: 1.0, kind: CAP.rock, seed: 11 },
    { rIn: 0, rOut: rCore, kind: CAP.rock, seed: 12 },
  ], sun);
  caps.group.visible = false;
  root.add(caps.group);

  // a volcanic plume, drawn: particles thrown up from a vent and falling back in an umbrella, as Io's plumes do
  const vent = new THREE.Vector3(-0.45, 0.62, 0.64).normalize();
  const N = Math.max(400, Math.round((T.plume || 3000) / 3)), r = rng(909);
  const pos = new Float32Array(N * 3), seeds = [];
  for (let i = 0; i < N; i++) seeds.push({ t0: r(), a: r() * Math.PI * 2, s: 0.25 + 0.75 * r() });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const plume = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xf2d27a, size: 0.018, transparent: true, opacity: 0.75, depthWrite: false }));
  plume.frustumCulled = false;
  moon.add(plume);
  const up = vent.clone(), side1 = new THREE.Vector3(), side2 = new THREE.Vector3();
  side1.crossVectors(up, new THREE.Vector3(0, 0, 1)).normalize(); side2.crossVectors(up, side1).normalize();
  const H = 0.32, tmp = new THREE.Vector3();
  function placePlume(time) {
    for (let i = 0; i < N; i++) {
      const s = seeds[i], ph = (time * 0.35 + s.t0) % 1;   // 0 at the vent, 1 back on the ground
      const h = H * 4 * ph * (1 - ph), out = 0.22 * s.s * ph;
      tmp.copy(up).multiplyScalar(1.0 + h)
        .addScaledVector(side1, Math.cos(s.a) * out).addScaledVector(side2, Math.sin(s.a) * out);
      pos[i * 3] = tmp.x; pos[i * 3 + 1] = tmp.y; pos[i * 3 + 2] = tmp.z;
    }
    geo.attributes.position.needsUpdate = true;
  }
  placePlume(0);

  const wedge = (rr) => (out) => out.set(0.02, 0.9, 0.44).normalize().multiplyScalar(rr);
  const anchors = {
    moon: (out) => out.set(-0.8, 1.1, 0.3),
    plume: (out) => out.copy(vent).multiplyScalar(1.0 + H * 1.05).applyEuler(moon.rotation),
    plumeNormal: (out) => out.copy(vent).applyEuler(moon.rotation),
    vent: (out) => out.copy(vent).multiplyScalar(1.01).applyEuler(moon.rotation),
    ventNormal: (out) => out.copy(vent).applyEuler(moon.rotation),
    surface: (out) => out.set(0.55, -0.35, 0.76).normalize().applyEuler(moon.rotation).multiplyScalar(1.01),
    surfaceNormal: (out) => out.set(0.55, -0.35, 0.76).normalize().applyEuler(moon.rotation),
    mantle: wedge((1 + rCore) / 2), core: wedge(rCore * 0.55),
  };
  let time = 0, capTime = 0;
  return {
    root, layers, anchors, realMap: real, camera: CAMERA,
    setCut(on) { setCut(layers, planes, on); caps.group.visible = on; },
    setPlume(on) { plume.visible = on; },
    update(dt, moving) {
      if (!moving) return;
      time += dt; capTime += dt;
      moon.rotation.y += dt * 0.03;
      placePlume(time);
      caps.update(capTime);
    },
    dispose() {
      root.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); });
      map.dispose(); caps.dispose();
    },
  };
}

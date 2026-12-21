// Lesson 4: Jupiter and its aurora. The globe uses lesson 1's Cassini map of Jupiter (maps/maps-<tier>.js; without
// it, bands drawn from noise stand in). Around each magnetic pole an oval of auroral light is drawn. The aurora's
// light is ultraviolet, which no eye sees, so it is drawn here in false color (violet) and labeled so; its size and
// brightness are drawing choices. The ovals are centered on the magnetic axis, tilted from the spin axis by the
// measured dipole tilt (data: jupiter.dipole_tilt). The scene is not to scale.
import * as THREE from 'three';
import { makeGiant, imageTexture } from './common.js';
import { val } from './text.js';

const CAMERA = { pos: [0.6, 1.9, 4.4], target: [0, 0.15, 0] };

export function createJupiter({ T, sun, maps }) {
  const root = new THREE.Group();
  const real = !!(maps && maps.jupiter);
  const map = real ? imageTexture(maps.jupiter) : null;
  const planet = makeGiant({ radius: 1, colors: ['#b98c62', '#efe1c8', '#9c6b48', '#f3e8d4'], turbulence: 0.12, sun, seed: 7.0, map });
  planet.geometry.dispose();
  planet.geometry = new THREE.SphereGeometry(1, T.seg, Math.round(T.seg / 2));
  const spin = new THREE.Group();
  spin.add(planet);
  root.add(spin);

  // the auroral ovals: glowing rings around the magnetic poles, drawn in false color
  const tilt = THREE.MathUtils.degToRad(val('jupiter.dipole_tilt').value);
  const mag = new THREE.Group();
  mag.rotation.z = tilt;
  spin.add(mag);
  const ovalMat = new THREE.ShaderMaterial({
    uniforms: { uOn: { value: 1 }, uTime: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uOn, uTime; varying vec2 vUv;
      void main(){ float d = abs(vUv.y - 0.5) * 2.0; float a = pow(1.0 - d, 2.2) * (0.75 + 0.25 * sin(vUv.x * 40.0 + uTime * 1.5)) * uOn;
        gl_FragColor = vec4(vec3(0.72, 0.45, 1.0) * 1.6, a); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
  });
  const ovals = [];
  for (const s of [1, -1]) {
    // a band on the sphere a little above the cloud tops, between two latitudes around the magnetic pole
    const ring = new THREE.Mesh(new THREE.SphereGeometry(1.025, 96, 8, 0, Math.PI * 2, s > 0 ? 0.22 : Math.PI - 0.34, 0.12), ovalMat);
    mag.add(ring); ovals.push(ring);
  }
  const anchors = {
    planet: (out) => out.set(-0.9, 1.15, 0.3),
    north: (out) => out.set(0, 1.08, 0).applyAxisAngle(new THREE.Vector3(0, 0, 1), tilt).applyEuler(spin.rotation),
    northNormal: (out) => out.set(0, 1, 0).applyAxisAngle(new THREE.Vector3(0, 0, 1), tilt).applyEuler(spin.rotation),
    // the near side of the northern oval, facing the viewer whatever the spin: where the close-up button sits
    oval: (out) => out.set(0, Math.cos(0.3), Math.sin(0.3)).multiplyScalar(1.03),
    ovalNormal: (out) => out.set(0, Math.cos(0.3), Math.sin(0.3)),
    south: (out) => out.set(0, -1.08, 0).applyAxisAngle(new THREE.Vector3(0, 0, 1), tilt).applyEuler(spin.rotation),
  };
  let auroraOn = true, fade = 1, time = 0;
  return {
    root, layers: [], anchors, realMap: real, camera: CAMERA,
    setCut() {},
    setAurora(on, instant) { auroraOn = on; if (instant) { fade = on ? 1 : 0; ovalMat.uniforms.uOn.value = fade; } ovals.forEach((o) => { o.visible = on || fade > 0.01; }); },
    get auroraShown() { return auroraOn; },
    update(dt, moving) {
      const to = auroraOn ? 1 : 0;
      if (fade !== to) { fade = to > fade ? Math.min(1, fade + dt * 1.5) : Math.max(0, fade - dt * 1.5); ovalMat.uniforms.uOn.value = fade; ovals.forEach((o) => { o.visible = fade > 0.01; }); }
      if (moving) { time += dt; ovalMat.uniforms.uTime.value = time; spin.rotation.y += dt * 0.05; }
    },
    dispose() {
      root.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); });
      if (map) map.dispose();
    },
  };
}

// Lesson 4: the Sun, the light source behind the dark lines. Drawn, with no downloaded map: a glowing globe with
// a granular surface made from noise and a limb that darkens toward the edge, as the Sun's disk does, and a faint
// glow around it. A "spectrum" ribbon can be shown fanning out from the Sun, as a prism or grating spreads its
// light. Nothing here is a measurement; star types and stellar evolution are left to other tools.
import * as THREE from 'three';
import { val } from './text.js';

const CAMERA = { pos: [0.4, 0.2, 5.4], target: [0, -0.45, 0] };

export function createSun({ T }) {
  const root = new THREE.Group();
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: 'varying vec3 vN; varying vec3 vP; void main(){ vP = position; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uTime; varying vec3 vN; varying vec3 vP;
      float h(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float n(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
      void main(){
        vec3 p = normalize(vP);
        float g = n(p * 38.0 + uTime * 0.05) * 0.55 + n(p * 90.0 - uTime * 0.08) * 0.3 + n(p * 7.0) * 0.15;
        float mu = max(dot(normalize(vN), vec3(0.0, 0.0, 1.0)), 0.0);
        float limb = 0.35 + 0.65 * pow(mu, 0.6);
        vec3 col = mix(vec3(0.90, 0.30, 0.04), vec3(1.0, 0.72, 0.30), g) * limb * 0.72;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(1, T.seg, Math.round(T.seg / 2)), mat);
  root.add(ball);
  // a soft glow, drawn as a sprite larger than the disk
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'), grad = g.createRadialGradient(128, 128, 40, 128, 128, 128);
  grad.addColorStop(0, 'rgba(255,200,120,0.55)'); grad.addColorStop(0.45, 'rgba(255,170,80,0.18)'); grad.addColorStop(1, 'rgba(255,150,60,0)');
  g.fillStyle = grad; g.fillRect(0, 0, 256, 256);
  const glowTex = new THREE.CanvasTexture(c); glowTex.colorSpace = THREE.SRGBColorSpace;
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false }));
  glow.scale.set(3.4, 3.4, 1);
  root.add(glow);

  // the light spread into its colors, as a grating would: a ribbon from violet to red with the strongest dark
  // (Fraunhofer) lines at their measured wavelengths (data: sun.fraunhofer); the colors are drawn
  const rc = document.createElement('canvas'); rc.width = 1024; rc.height = 64;
  const rg = rc.getContext('2d'), rgrad = rg.createLinearGradient(0, 0, 1024, 0);
  ['#6a00c8', '#2a3cff', '#00bfff', '#00dc5a', '#c8eb00', '#ffd200', '#ff8200', '#e60000'].forEach((col, i, a) => rgrad.addColorStop(i / (a.length - 1), col));
  rg.fillStyle = rgrad; rg.fillRect(0, 0, 1024, 64);
  rg.fillStyle = 'rgba(0,0,0,0.85)';
  const lo = val('examples.visible_low').value, hi = val('examples.visible_high').value;
  for (const l of val('sun.fraunhofer').value) if (l.nm >= lo && l.nm <= hi) rg.fillRect((l.nm - lo) / (hi - lo) * 1024 - 2, 0, 4, 64);
  const ribTex = new THREE.CanvasTexture(rc); ribTex.colorSpace = THREE.SRGBColorSpace;
  const ribbon = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.22), new THREE.MeshBasicMaterial({ map: ribTex, transparent: true, side: THREE.DoubleSide, toneMapped: false }));
  ribbon.position.set(0.1, -1.4, 0.6);
  ribbon.rotation.x = -0.35;
  root.add(ribbon);

  const anchors = {
    sun: (out) => out.set(-0.8, 1.15, 0.3),
    surface: (out) => out.set(0.35, 0.45, 0.82).normalize().multiplyScalar(1.01),
    surfaceNormal: (out) => out.set(0.35, 0.45, 0.82).normalize(),
    spectrum: (out) => out.set(0.2, -1.3, 0.45),
  };
  let time = 0;
  return {
    root, layers: [], anchors, realMap: false, camera: CAMERA,
    setCut() {},
    setSpectrum(on) { ribbon.visible = on; },
    update(dt, moving) { if (moving) { time += dt; mat.uniforms.uTime.value = time; ball.rotation.y += dt * 0.01; } },
    dispose() {
      root.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); });
      glowTex.dispose(); ribTex.dispose();
    },
  };
}

// Lesson 3: Titan, the reducing world. A globe with the Cassini ISS near-infrared mosaic (maps/redox-<tier>.js),
// which is surface brightness seen through the haze, not colour, so it stays grey; without it a drawn surface
// stands in. An orange haze shell, drawn, can be turned off to show the surface. The haze's depth is a drawing
// choice; the scene is not to scale.
import * as THREE from 'three';
import { noiseCanvas, upscale, canvasTexture, imageTexture } from './common.js';

const CAMERA = { pos: [0.9, 1.3, 4.6], target: [0, 0.05, 0] };

// a drawn surface used only without the maps file: light uplands and dark dune seas in a band round the equator
function drawnSurface(width) {
  const base = noiseCanvas(width / 2, 61, 2.4, 5, (n, lat) => {
    const dunes = Math.abs(lat) < 30 && n < 0.48 ? 0.55 : 1;
    const k = (0.55 + 0.35 * n) * dunes;
    return [205 * k, 205 * k, 205 * k];
  });
  return upscale(base, width);
}

export function createTitan({ T, maps }) {
  const root = new THREE.Group();
  const moon = new THREE.Group();
  moon.rotation.x = 0.35;
  root.add(moon);
  const real = !!(maps && maps.titan);
  const map = real ? imageTexture(maps.titan) : canvasTexture(drawnSurface(T.tex));
  const ball = new THREE.Mesh(new THREE.SphereGeometry(1, T.seg, Math.round(T.seg / 2)), new THREE.MeshStandardMaterial({ map, roughness: 0.95 }));
  moon.add(ball);
  // the haze: an orange shell, brighter at the rim, as Titan looks in visible light (drawn); the two includes make Low
  // (straight to the screen) match the tiers drawn through the composer
  const hazeMat = new THREE.ShaderMaterial({
    uniforms: { uOn: { value: 1 } },
    vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uOn; varying vec3 vN;
      void main(){ float rim = pow(1.0 - abs(vN.z), 1.6); float a = (0.72 + 0.28 * rim) * uOn;
        gl_FragColor = vec4(mix(vec3(0.80, 0.55, 0.22), vec3(0.95, 0.75, 0.40), rim), a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false,
  });
  const haze = new THREE.Mesh(new THREE.SphereGeometry(1.08, T.seg, Math.round(T.seg / 2)), hazeMat);
  root.add(haze);
  let hazeOn = true, fade = 1;
  const anchors = {
    moon: (out) => out.set(-0.8, 1.15, 0.3),
    haze: (out) => out.set(0.72, 0.62, 0.4).normalize().multiplyScalar(1.09),
    lakes: (out) => out.set(0, 1.01, 0).applyEuler(moon.rotation),
    lakesNormal: (out) => out.set(0, 1, 0).applyEuler(moon.rotation),
    surface: (out) => out.set(0.3, -0.1, 0.95).normalize().applyEuler(moon.rotation).multiplyScalar(1.01),
    surfaceNormal: (out) => out.set(0.3, -0.1, 0.95).normalize().applyEuler(moon.rotation),
  };
  return {
    root, layers: [], anchors, realMap: real, camera: CAMERA,
    setCut() {},
    setHaze(on, instant) { hazeOn = on; if (instant) { fade = on ? 1 : 0; hazeMat.uniforms.uOn.value = fade; haze.visible = fade > 0.01; } },
    get hazeShown() { return hazeOn; },
    update(dt, moving) {
      const to = hazeOn ? 1 : 0;
      if (fade !== to) { fade = to > fade ? Math.min(1, fade + dt * 1.5) : Math.max(0, fade - dt * 1.5); hazeMat.uniforms.uOn.value = fade; haze.visible = fade > 0.01; }
      if (moving) moon.rotation.y += dt * 0.025;
    },
    dispose() {
      root.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); });
      map.dispose();
    },
  };
}

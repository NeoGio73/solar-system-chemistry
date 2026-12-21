// Lesson 2 (Acid Clouds and Alkaline Oceans): Venus with its sulfuric-acid cloud deck, Mars with the Phoenix landing
// site, and Earth with its ocean. Drawn for clarity, not to scale: the cloud deck and the air under it are far
// thicker here than on Venus, and every layer thickness is a drawing choice. The "True thickness" button shrinks
// Venus's air and clouds to their real depth (radius and cloud heights from data/worlds.json), a thin rim.
// The surface maps are NASA, USGS and JAXA images (maps/acids-<tier>.js); without them a plain colour stands in.
import * as THREE from 'three';
import { dirFromLonLat, noiseCanvas, upscale, canvasTexture, imageTexture, layer, setCut, makeCaps, CAP } from './common.js';
import { val } from './text.js';

// the maps run from 180° W at the left edge to 180° E at the right (the USGS and NASA convention)
const lonFromLeft = (lonEast) => ((lonEast + 180) % 360 + 360) % 360;

function glowSprite(rgb, size) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, `rgba(${rgb},1)`); gr.addColorStop(0.4, `rgba(${rgb},0.5)`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.scale.setScalar(size);
  return s;
}

// a soft, banded cloud top drawn at start, used until the Akatsuki cloud map is built (the About box says which)
function drawnClouds(width) {
  const base = noiseCanvas(width / 2, 31, 2.2, 5, (n, lat) => {
    const band = Math.sin(lat * 0.11 + n * 4.0) * 0.5 + 0.5;
    const k = 0.78 + 0.16 * n + 0.06 * band;
    return [255 * k, 236 * k, 186 * k];
  });
  return upscale(base, width);
}

function dispose(root, extra) {
  root.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
  });
  extra.forEach((x) => x && x.dispose());
}

export function createVenus({ T, sun, planes, maps, reducedMotion }) {
  const root = new THREE.Group();
  const planet = new THREE.Group();
  planet.rotation.x = 0.25;
  root.add(planet);

  const surfMap = maps && maps.venus ? imageTexture(maps.venus) : null;
  const cloudMap = maps && maps.venus_clouds ? imageTexture(maps.venus_clouds) : canvasTexture(drawnClouds(Math.min(T.tex, 2048)));
  // drawn radii (a drawing choice), and the true ones with the cloud tops at radius 1
  const R_GROUND = val('examples.venus_drawn_ground').value, R_CLOUD_BASE = val('examples.venus_drawn_cloud_base').value;
  const R = val('venus.radius').value, top = val('venus.cloud_altitude').high, base = val('venus.cloud_altitude').low;
  const TRUE_GROUND = R / (R + top), TRUE_CLOUD_BASE = (R + base) / (R + top);
  const clouds = layer({ radius: 1, seg: T.seg, outside: new THREE.MeshStandardMaterial({ map: cloudMap, roughness: 0.9, emissive: 0x2a2010 }), insideColor: 0xe9dcae, planes });
  const air = layer({ radius: R_CLOUD_BASE, seg: T.seg, outside: new THREE.MeshStandardMaterial({ color: 0x9a5a26, roughness: 0.95 }), insideColor: 0x7a4418, planes });
  const ground = layer({ radius: R_GROUND, seg: T.seg, outside: new THREE.MeshStandardMaterial({ map: surfMap, color: surfMap ? 0xffffff : 0x8a6a4a, roughness: 0.95 }), insideColor: 0x5a4636, planes });
  planet.add(clouds, air, ground);
  const layers = [clouds, air, ground];

  const caps = makeCaps([
    { rIn: R_CLOUD_BASE, rOut: 1.0, kind: CAP.cloud, seed: 4 },
    { rIn: R_GROUND, rOut: R_CLOUD_BASE, kind: CAP.air, seed: 5 },
    { rIn: 0, rOut: R_GROUND, kind: CAP.rock, seed: 6 },
  ], sun);
  root.add(caps.group);

  // a point on the cut face in the middle of the cloud deck, for the droplet close-up (drawn view only)
  const dropPt = new THREE.Vector3(Math.cos(0.5), Math.sin(0.5), 0).multiplyScalar((1 + R_CLOUD_BASE) / 2).setZ(0.004);

  // True thickness: k runs from 0 (drawn) to 1 (true depth). The rock and air spheres are scaled, and the flat
  // faces of the cut are rebuilt with the new radii.
  let k = 0, kTo = 0, rG = R_GROUND, rC = R_CLOUD_BASE;
  const ease = (x) => x * x * (3 - 2 * x);
  function applyK() {
    const e = ease(k);
    rG = R_GROUND + (TRUE_GROUND - R_GROUND) * e;
    rC = R_CLOUD_BASE + (TRUE_CLOUD_BASE - R_CLOUD_BASE) * e;
    ground.scale.setScalar(rG / R_GROUND);
    air.scale.setScalar(rC / R_CLOUD_BASE);
    const radii = [[rC, 1], [rG, rC], [0, rG]];
    radii.forEach(([rIn, rOut], i) => {
      const a = caps.group.children[2 * i], b = caps.group.children[2 * i + 1];
      a.geometry.dispose();
      a.geometry = b.geometry = new THREE.RingGeometry(Math.max(rIn, 1e-4), rOut, 96, 1, -Math.PI / 2, Math.PI);
      a.material.uniforms.uIn.value = rIn; a.material.uniforms.uOut.value = rOut;
    });
  }

  const wedge = (r) => (out) => out.set(0.02, 0.9, 0.44).normalize().multiplyScalar(r());
  const anchors = {
    planet: (out) => out.set(-0.8, 1.15, 0.3),
    clouds: wedge(() => (1 + rC) / 2), air: wedge(() => (rC + rG) / 2), ground: wedge(() => rG * 0.53),
    rim: wedge(() => 1),
    droplet: (out) => out.copy(dropPt),
    dropletNormal: (out) => out.set(0, 0, 1),
  };
  let time = 0;
  return {
    root, layers, anchors,
    camera: { pos: [1.4, 1.0, 4.6], target: [0, 0, 0] },
    realMap: !!surfMap, cloudMap: !!(maps && maps.venus_clouds),
    setCut(on) { setCut(layers, planes, on); caps.group.visible = on; },
    // instant: jump straight there (on a rebuild, or when motion is reduced)
    setTrueScale(on, instant) {
      kTo = on ? 1 : 0;
      if (instant || reducedMotion) { k = kTo; applyK(); }
    },
    get trueScale() { return k > 0.5; },
    update(dt, moving) {
      if (moving) { time += dt; planet.rotation.y += dt * 0.03; }
      if (k !== kTo) { k = kTo > k ? Math.min(kTo, k + dt / 1.4) : Math.max(kTo, k - dt / 1.4); applyK(); }
      caps.update(time);
    },
    dispose() { dispose(root, [caps]); },
  };
}

function globe({ T, maps, key, color, tilt, site }) {
  const root = new THREE.Group();
  const planet = new THREE.Group();
  planet.rotation.x = tilt;
  root.add(planet);
  const map = maps && maps[key] ? imageTexture(maps[key]) : null;
  const ball = new THREE.Mesh(new THREE.SphereGeometry(1, T.seg, Math.round(T.seg / 2)),
    new THREE.MeshStandardMaterial({ map, color: map ? 0xffffff : color, roughness: 0.9 }));
  planet.add(ball);
  let marker = null, siteDir = null;
  if (site) {
    siteDir = dirFromLonLat(lonFromLeft(site.lon), site.lat, new THREE.Vector3());
    marker = glowSprite('255,214,120', 0.16);
    marker.position.copy(siteDir).multiplyScalar(1.01);
    planet.add(marker);
    // turn the planet so the site faces the opening view
    planet.rotation.y = Math.atan2(0.35, 0.94) - Math.atan2(siteDir.x, siteDir.z);
  }
  const tmp = new THREE.Vector3();
  return { root, planet, marker, map, siteDir, tmp, realMap: !!map };
}

export function createMars({ T, maps }) {
  const lat = val('mars.phoenix_lat').value, lon = val('mars.phoenix_lon').value;
  const g = globe({ T, maps, key: 'mars', color: 0xa0522d, tilt: 0.45, site: { lat, lon } });
  const anchors = {
    planet: (out) => out.set(-0.8, 1.15, 0.3),
    site: (out) => out.copy(g.siteDir).multiplyScalar(1.02).applyEuler(g.planet.rotation),
    siteNormal: (out) => out.copy(g.siteDir).applyEuler(g.planet.rotation),
    pole: (out) => out.set(0, 1.02, 0).applyEuler(g.planet.rotation),
    poleNormal: (out) => out.set(0, 1, 0).applyEuler(g.planet.rotation),
  };
  let time = 0;
  return {
    root: g.root, layers: [], anchors, realMap: g.realMap,
    camera: { pos: [0.9, 1.6, 4.4], target: [0, 0.1, 0] },
    setCut() {},
    update(dt, moving) {
      if (moving) { time += dt; g.planet.rotation.y += dt * 0.025; }
      g.marker.scale.setScalar(0.14 + 0.03 * Math.sin(time * 2.6));
    },
    dispose() { dispose(g.root, []); },
  };
}

export function createEarth({ T, maps }) {
  const g = globe({ T, maps, key: 'earth', color: 0x1d4f8a, tilt: 0.3 });
  // a pale rim of air, drawn for the look only
  const rim = new THREE.Mesh(new THREE.SphereGeometry(1.025, T.seg, Math.round(T.seg / 2)),
    new THREE.ShaderMaterial({
      vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      // the two includes make Low (straight to the screen) match the tiers drawn through the composer
      fragmentShader: `varying vec3 vN; void main(){ float r = pow(1.0 - abs(vN.z), 3.0); gl_FragColor = vec4(vec3(0.45, 0.7, 1.0) * r, r);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide,
    }));
  g.root.add(rim);
  // an open-ocean point in the Pacific, for the "surface ocean" label (a drawing choice, not a sampling site)
  const sea = dirFromLonLat(lonFromLeft(-150), 0, new THREE.Vector3());
  g.planet.rotation.y = Math.atan2(0.35, 0.94) - Math.atan2(sea.x, sea.z);
  const anchors = {
    planet: (out) => out.set(-0.8, 1.15, 0.3),
    ocean: (out) => out.copy(sea).multiplyScalar(1.02).applyEuler(g.planet.rotation),
    oceanNormal: (out) => out.copy(sea).applyEuler(g.planet.rotation),
  };
  return {
    root: g.root, layers: [], anchors, realMap: g.realMap,
    camera: { pos: [0.9, 1.0, 4.4], target: [0, 0, 0] },
    setCut() {},
    update(dt, moving) { if (moving) g.planet.rotation.y += dt * 0.03; },
    dispose() { dispose(g.root, []); },
  };
}

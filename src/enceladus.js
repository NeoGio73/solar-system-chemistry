// Enceladus: the moon, its warm south-polar cracks, the spray of vapour and ice grains, the layers seen in
// the cutaway, and Saturn far behind. Drawn for clarity, not to scale. The look follows what the sources
// describe in words: salt-rich grains are larger and stay close to the moon; small, salt-poor grains travel
// out into the E ring (Heidelberg University press release on Postberg et al. 2011).
import * as THREE from 'three';
import { rng, dirFromLonLat, lonLatOf, noiseCanvas, upscale, stamp, canvasTexture, imageTexture, makeGiant, layer, setCut, makeCaps, CAP } from './common.js';
import { val } from './text.js';

const TILT = -0.6;   // tips the south pole towards the viewer (radians), so the cracks and the spray both show

// The four cracks. With the maps file, their points are found in the Cassini map itself (tools/maps.py), so the
// spray rises exactly where the map shows them. Without it, four drawn cracks around the south pole (degrees of
// arc from the pole) stand in.
function drawnStripes() {
  const out = [];
  for (let k = 0; k < 4; k++) {
    const y0 = (k - 1.5) * 8.5, pts = [];
    for (let i = 0; i <= 60; i++) {
      const x = -17 + 34 * i / 60;
      const y = y0 + 2.2 * Math.sin(x / 9 + k) + 0.02 * x * x;
      const theta = Math.hypot(x, y), lon = (THREE.MathUtils.radToDeg(Math.atan2(y, x)) + 360) % 360;
      pts.push([lon, -90 + theta]);
    }
    out.push(pts);
  }
  return out;
}

function surfaceMap(width) {
  // bright, fresh ice: smooth plains, cratered regions, long grooves, and an uncratered south-polar region
  const base = noiseCanvas(width / 2, 7, 2.6, 5, (n, lat, v, noise) => {
    const old = noise(v.x * 1.6 + 5, v.y * 1.6, v.z * 1.6) > 0.52 && lat > -50 ? 1 : 0;
    const k = 226 + (n - 0.5) * 46 - old * 10 + (lat < -55 ? 8 : 0);
    return [k - 8, k - 1, k + 9];
  });
  const c = upscale(base, width), ctx = c.getContext('2d');
  const r = rng(99), a = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Quaternion(), v = new THREE.Vector3();
  // grooves: long, faint, bluish arcs
  for (let i = 0; i < 34; i++) {
    a.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize();
    b.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).cross(a).normalize();
    const len = 0.3 + 0.9 * r(), start = r() * Math.PI * 2, steps = Math.round(len * 140);
    for (let s = 0; s <= steps; s++) {
      q.setFromAxisAngle(a, start + len * s / steps); v.copy(b).applyQuaternion(q);
      const [lon, lat] = lonLatOf(v);
      if (lat < -52) continue;
      stamp(ctx, lon, lat, 0.35, '#8ea7b8', 0.12);
    }
  }
  // craters: small and soft, none in the young south-polar region
  for (let i = 0; i < width * 0.45; i++) {
    const lat = Math.asin(r() * 2 - 1) * 180 / Math.PI;
    if (lat < -52) continue;
    const lon = r() * 360, rad = 0.25 + 1.9 * Math.pow(r(), 4);
    stamp(ctx, lon, lat, rad, '#a9b2ba', 0.22);
    stamp(ctx, lon + rad * 0.18, lat + rad * 0.14, rad * 0.72, '#f2f6f9', 0.3);
  }
  // the cracks: a bluish band, then a narrow bright line along each
  for (const s of drawnStripes()) {
    for (const [lon, lat] of s) stamp(ctx, lon, lat, 1.6, '#5f93b8', 0.2);
    for (const [lon, lat] of s) stamp(ctx, lon, lat, 0.4, '#d6ecf8', 0.55);
  }
  return c;
}

export function createEnceladus({ T, sun, planes, maps }) {
  const root = new THREE.Group();
  const moon = new THREE.Group();
  moon.rotation.x = TILT;
  root.add(moon);

  const map = maps && maps.enceladus ? imageTexture(maps.enceladus) : canvasTexture(surfaceMap(T.tex));
  const ice = layer({ radius: 1, seg: T.seg, outside: new THREE.MeshStandardMaterial({ map, roughness: 0.78 }), insideColor: 0xcfe3ef, planes });
  const ocean = layer({ radius: 0.82, seg: T.seg, outside: new THREE.MeshStandardMaterial({ color: 0x1d5f9a, roughness: 0.3, emissive: 0x06203a }), insideColor: 0x1a5590, planes });
  const core = layer({ radius: 0.6, seg: T.seg, outside: new THREE.MeshStandardMaterial({ color: 0x6b5a4a, roughness: 0.95 }), insideColor: 0x5a4a3c, planes });
  moon.add(ice, ocean, core);
  const layers = [ice, ocean, core];

  // the faces of the cut
  const caps = makeCaps([
    { rIn: 0.82, rOut: 1.0, kind: CAP.ice, seed: 1 },
    { rIn: 0.6, rOut: 0.82, kind: CAP.water, seed: 2 },
    { rIn: 0, rOut: 0.6, kind: CAP.rock, seed: 3 },
  ], sun);
  root.add(caps.group);

  // spray: points that rise from the cracks, drawn in the moon's own frame so they turn with it
  const S = maps && maps.stripes ? [maps.stripes] : drawnStripes();
  const N = T.plume, r = rng(4242);
  const origin = new Float32Array(N * 3), dir = new Float32Array(N * 3), seed = new Float32Array(N * 3);
  const o = new THREE.Vector3(), up = new THREE.Vector3(), t1 = new THREE.Vector3(), t2 = new THREE.Vector3();
  for (let i = 0; i < N; i++) {
    const s = S[Math.floor(r() * S.length)], [lon, lat] = s[Math.floor(r() * s.length)];
    dirFromLonLat(lon, lat, o);
    up.copy(o);
    t1.set(0, 1, 0).cross(up); if (t1.lengthSq() < 1e-6) t1.set(1, 0, 0); t1.normalize(); t2.copy(up).cross(t1);
    const spread = 0.28 * Math.sqrt(r()), a = r() * Math.PI * 2;
    const d = up.clone().addScaledVector(t1, spread * Math.cos(a)).addScaledVector(t2, spread * Math.sin(a)).normalize();
    o.multiplyScalar(1.002);
    origin.set([o.x, o.y, o.z], i * 3); dir.set([d.x, d.y, d.z], i * 3);
    const rich = r() < 0.35 ? 1 : 0;   // drawn share only; the panel's numbers come from the data
    seed.set([r(), 0.6 + 0.8 * r(), rich], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(origin, 3));
  g.setAttribute('aDir', new THREE.BufferAttribute(dir, 3));
  g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 3));
  const plumeMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uScale: { value: 1 } },
    vertexShader: `attribute vec3 aDir; attribute vec3 aSeed; uniform float uTime, uScale; varying float vA; varying float vKind;
      void main(){
        float rich = aSeed.z;
        float age = fract(uTime * 0.05 * aSeed.y + aSeed.x);
        // salt-rich grains are large and fall back near the moon; small grains go on out
        float dist = rich > 0.5 ? 0.9 * age * (1.0 - 0.55 * age) : 3.2 * age;
        vec3 p = position + aDir * dist * (0.6 + 0.4 * aSeed.y);
        vA = smoothstep(0.0, 0.04, age) * pow(1.0 - age, rich > 0.5 ? 0.8 : 1.6);
        vKind = rich;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = (rich > 0.5 ? 5.0 : 2.6) * uScale * (3.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `varying float vA; varying float vKind;
      void main(){
        vec2 q = gl_PointCoord - 0.5;
        float a;
        vec3 col;
        if (vKind > 0.5) { a = 1.0 - smoothstep(0.38, 0.5, abs(q.x) + abs(q.y)); col = vec3(1.0, 0.78, 0.45); }   // diamond, warm
        else { a = 1.0 - smoothstep(0.25, 0.5, length(q)); col = vec3(0.78, 0.9, 1.0); }                            // round, cool
        gl_FragColor = vec4(col * a * vA * 0.9, a * vA);
      }`,
    blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
  });
  const plume = new THREE.Points(g, plumeMat);
  plume.frustumCulled = false;
  moon.add(plume);

  // Saturn and its rings, far behind. With the maps file, the planet's band colours are measured from a Cassini
  // portrait and the rings are a Cassini scan from the C ring out to the F ring, placed by radius from the data file.
  const saturn = new THREE.Group();
  const RS = 5;   // drawn radius (the background is not to scale with the moon)
  const req = val('saturn.equatorial_radius').value;
  const ringIn = RS * val('saturn.ring_c_inner').value / req;
  const ringOut = RS * val('saturn.ring_f').value * 1.004 / req;   // the scan runs just past the F ring
  const bands = maps && maps.saturn ? imageTexture(maps.saturn) : null;
  const ball = makeGiant({ radius: RS, colors: ['#c9b48a', '#e2d3ad', '#b79f74', '#efe3c4'], turbulence: 0.05, sun, seed: 3.0,
    bands, flatten: val('saturn.polar_radius').value / req });
  const ringTex = maps && maps.rings ? imageTexture(maps.rings) : null;
  if (ringTex) { ringTex.wrapS = ringTex.wrapT = THREE.ClampToEdgeWrapping; }
  const ringMat = new THREE.ShaderMaterial({
    uniforms: { uIn: { value: ringIn }, uOut: { value: ringOut }, uTex: { value: ringTex }, uHas: { value: ringTex ? 1 : 0 },
      uSun: { value: sun.clone().normalize() }, uCenter: { value: new THREE.Vector3() }, uR: { value: RS } },
    vertexShader: `varying vec3 vP; varying vec3 vW; void main(){ vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
      gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uIn, uOut, uR; uniform int uHas; uniform sampler2D uTex; uniform vec3 uSun, uCenter; varying vec3 vP; varying vec3 vW;
      void main(){ float r = (length(vP.xy) - uIn) / (uOut - uIn);
        vec3 col; float a;
        if (uHas == 1) { vec4 t = texture2D(uTex, vec2(clamp(r, 0.0, 1.0), 0.5)); col = t.rgb; a = t.a * 0.92; }
        else {
          float band = 0.55 + 0.25 * sin(r * 90.0) + 0.2 * sin(r * 23.0 + 1.0);
          float gap = smoothstep(0.62, 0.64, r) * (1.0 - smoothstep(0.67, 0.69, r));
          a = band * (1.0 - gap * 0.9) * 0.5; col = vec3(0.62, 0.57, 0.48);
        }
        a *= smoothstep(0.0, 0.01, r) * (1.0 - smoothstep(0.995, 1.0, r));
        // the planet's shadow across the rings
        vec3 oc = vW - uCenter; float b = dot(oc, uSun), c = dot(oc, oc) - uR * uR;
        float shade = (b < 0.0 && b * b - c > 0.0) ? 0.08 : 1.0;
        gl_FragColor = vec4(col * shade * a, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    side: THREE.DoubleSide, transparent: true, depthWrite: false, premultipliedAlpha: true,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(ringIn, ringOut, 256, 1), ringMat);
  ring.rotation.x = -Math.PI / 2 + 0.38;
  saturn.add(ball, ring);
  saturn.position.set(-31, 28, -58);
  saturn.rotation.z = 0.2;
  ringMat.uniforms.uCenter.value.copy(saturn.position);
  root.add(saturn);

  // label anchors
  // the cracks' label sits at the middle of all their points
  const stripeDir = new THREE.Vector3(), tmp = new THREE.Vector3();
  for (const s of S) for (const [lon, lat] of s) stripeDir.add(dirFromLonLat(lon, lat, tmp));
  stripeDir.normalize();
  // the seafloor close-up: a point on the cut face (the plane z = 0) where the ocean meets the core, marked
  // by a soft warm glow while the cut is open
  const floorDir = new THREE.Vector3(Math.cos(-0.45), Math.sin(-0.45), 0);
  const floorPt = floorDir.clone().multiplyScalar(0.6).setZ(0.004);
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,170,90,1)'); gr.addColorStop(0.4, 'rgba(240,120,50,0.5)'); gr.addColorStop(1, 'rgba(240,120,50,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  })();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.position.copy(floorPt); glow.scale.setScalar(0.16); glow.visible = false;
  root.add(glow);
  // the spray close-up: a point in the ice shell near the south pole, where the cracks reach down to water;
  // a pale glow, so the two close-ups are told apart by colour and by their button text
  const sprayPt = new THREE.Vector3(Math.cos(-1.22), Math.sin(-1.22), 0).multiplyScalar(0.88).setZ(0.004);
  const sprayTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(235,248,255,1)'); gr.addColorStop(0.4, 'rgba(170,215,245,0.5)'); gr.addColorStop(1, 'rgba(170,215,245,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; return tx;
  })();
  const sprayGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprayTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  sprayGlow.position.copy(sprayPt); sprayGlow.scale.setScalar(0.12); sprayGlow.visible = false;
  root.add(sprayGlow);

  // label points on the wedge's cut face (the plane x = 0), at each layer's depth, spread along the face
  const wedge = (r) => (out) => out.set(0.02, 0.9, 0.44).normalize().multiplyScalar(r);
  const anchors = {
    moon: (out) => out.set(-0.75, 1.15, 0.3),
    saturn: (out) => out.copy(saturn.position).add(tmp.set(0, 6.2, 0)),
    stripes: (out) => out.copy(stripeDir).multiplyScalar(1.0).applyEuler(moon.rotation),
    stripesNormal: (out) => out.copy(stripeDir).applyEuler(moon.rotation),
    plume: (out) => out.copy(stripeDir).multiplyScalar(1.9).applyEuler(moon.rotation),
    ice: wedge(0.92), ocean: wedge(0.72), core: wedge(0.3),
    seafloor: (out) => out.copy(floorPt),
    seafloorNormal: (out) => out.set(0, 0, 1),
    spray: (out) => out.copy(sprayPt),
    sprayNormal: (out) => out.set(0, 0, 1),
  };

  let time = 0;
  return {
    root, layers, anchors,
    camera: { pos: [1.2, -2.1, 5.0], target: [0, -0.7, 0] },
    setCut(on) { setCut(layers, planes, on); caps.group.visible = on; glow.visible = on; sprayGlow.visible = on; },
    setPlume(on) { plume.visible = on; },
    realMap: !!(maps && maps.enceladus),
    update(dt, moving, pr) {
      if (moving) { time += dt; moon.rotation.y += dt * 0.035; }
      plumeMat.uniforms.uTime.value = time;
      caps.update(time);
      glow.scale.setScalar(0.15 + 0.03 * Math.sin(time * 2.2));
      sprayGlow.scale.setScalar(0.11 + 0.025 * Math.sin(time * 2.9 + 1));
      plumeMat.uniforms.uScale.value = pr;
    },
    dispose() {
      root.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); } });
      map.dispose(); caps.dispose(); glowTex.dispose(); sprayTex.dispose();
      if (bands) bands.dispose();
      if (ringTex) ringTex.dispose();
    },
  };
}

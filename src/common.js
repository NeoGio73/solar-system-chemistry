// Pieces shared by both worlds: the star field, surface maps drawn at start, banded giant planets, the
// layered moon with its cutaway, and the labels placed over the 3D view. Everything here is drawn for
// effect; no value in this file is a measurement.
import * as THREE from 'three';

// a repeatable random number generator, so each world looks the same every time
export function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

// Direction on a unit sphere from map coordinates, matching how three.js wraps a map around SphereGeometry:
// lon in degrees across the map (0 at the left edge), lat in degrees (+90 at the top).
export function dirFromLonLat(lonDeg, latDeg, out = new THREE.Vector3()) {
  const p = THREE.MathUtils.degToRad(lonDeg), l = THREE.MathUtils.degToRad(latDeg);
  return out.set(-Math.cos(p) * Math.cos(l), Math.sin(l), Math.sin(p) * Math.cos(l));
}

// ---- star field (from the owner's Star to Black Hole tool) ----
export function makeStars(n) {
  const pos = new Float32Array(n * 3), size = new Float32Array(n), tint = new Float32Array(n * 3);
  const rnd = rng(12345);
  for (let i = 0; i < n; i++) {
    const z = rnd() * 2 - 1, a = rnd() * Math.PI * 2, r = Math.sqrt(1 - z * z);
    pos[i * 3] = r * Math.cos(a) * 900; pos[i * 3 + 1] = z * 900; pos[i * 3 + 2] = r * Math.sin(a) * 900;
    const m = rnd();
    size[i] = 0.9 + 2.4 * m * m * m;
    const c = rnd();
    const t = c < 0.12 ? [0.7, 0.8, 1.0] : c < 0.3 ? [1.0, 0.78, 0.55] : c < 0.55 ? [1.0, 0.93, 0.82] : [0.93, 0.95, 1.0];
    const v = 0.8 + 0.2 * rnd();
    tint[i * 3] = t[0] * v; tint[i * 3 + 1] = t[1] * v; tint[i * 3 + 2] = t[2] * v;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  g.setAttribute('aTint', new THREE.BufferAttribute(tint, 3));
  const m = new THREE.ShaderMaterial({
    uniforms: { uScale: { value: 1 } },
    vertexShader: `attribute float aSize; attribute vec3 aTint; varying vec3 vTint; varying float vA; uniform float uScale;
      void main(){ vTint = aTint; vA = clamp(aSize / 2.4, 0.25, 1.0); gl_PointSize = aSize * uScale; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec3 vTint; varying float vA;
      void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.12, d) * vA; gl_FragColor = vec4(vTint * a * 0.8, a); }`,
    blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
  });
  const p = new THREE.Points(g, m);
  p.frustumCulled = false; p.renderOrder = -3;
  return p;
}

// ---- surface maps, drawn on a canvas ----
// A smooth noise layer at half size (cheap), then sharp features (cracks, craters, stains) at full size.
function valueNoise3(seed) {
  const perm = new Uint8Array(512), r = rng(seed);
  const p = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const h = (x, y, z) => perm[(perm[(perm[x & 255] + y) & 511] + z) & 511] / 255;
  const s = (t) => t * t * (3 - 2 * t);
  return (x, y, z) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = s(x - xi), yf = s(y - yi), zf = s(z - zi);
    const l = (a, b, t) => a + (b - a) * t;
    return l(
      l(l(h(xi, yi, zi), h(xi + 1, yi, zi), xf), l(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), xf), yf),
      l(l(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), xf), l(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), xf), yf), zf);
  };
}

/** Fills a canvas with fbm noise on the sphere, coloured by colorAt(n, lat, dir, noise) → [r, g, b] in 0–255;
 *  noise(x, y, z) is a second noise source the colouring can use for patches. */
export function noiseCanvas(width, seed, freq, octaves, colorAt) {
  const W = width, H = width / 2;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(W, H), d = img.data;
  const n3 = valueNoise3(seed), n4 = valueNoise3(seed + 1000), v = new THREE.Vector3();
  for (let y = 0; y < H; y++) {
    const lat = 90 - (y + 0.5) / H * 180;
    for (let x = 0; x < W; x++) {
      dirFromLonLat((x + 0.5) / W * 360, lat, v);
      let a = 0.5, f = freq, s = 0, norm = 0;
      for (let o = 0; o < octaves; o++) { s += a * n3(v.x * f + 31.7, v.y * f + 11.3, v.z * f + 7.1); norm += a; a *= 0.5; f *= 2.07; }
      const col = colorAt(s / norm, lat, v, n4);
      const i = (y * W + x) * 4;
      d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

/** A blank full-size canvas with a smaller canvas stretched over it. */
export function upscale(src, width) {
  const c = document.createElement('canvas'); c.width = width; c.height = width / 2;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(src, 0, 0, c.width, c.height);
  return c;
}

/**
 * Stamps a soft dot at (lon, lat) of a map. Its width across the map grows towards the poles, so the
 * dot stays round on the sphere. Wraps across the map's left and right edges.
 */
export function stamp(ctx, lon, lat, radiusDeg, color, alpha) {
  const W = ctx.canvas.width, H = ctx.canvas.height;
  const cx = (lon / 360) * W, cy = ((90 - lat) / 180) * H;
  const ry = (radiusDeg / 180) * H;
  const rx = Math.min(W / 2, ry / Math.max(0.06, Math.cos(THREE.MathUtils.degToRad(lat))));
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  for (const dx of [0, -W, W]) {
    if (cx + dx + rx < 0 || cx + dx - rx > W) continue;
    ctx.beginPath(); ctx.ellipse(cx + dx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/** Map coordinates (degrees) of a direction. */
export function lonLatOf(v) {
  const lat = THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp(v.y, -1, 1)));
  let lon = THREE.MathUtils.radToDeg(Math.atan2(v.z, -v.x));
  if (lon < 0) lon += 360;
  return [lon, lat];
}

export function imageTexture(img, srgb = true) {
  const t = new THREE.Texture(img);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

// The surface maps (from NASA and USGS images; see THIRD-PARTY-NOTICES.md) live in maps/maps-<tier>.js, one
// classic script per graphics tier, so the tool still opens from a folder. Each is loaded the first time its tier
// is used. If a file is missing the scenes fall back to maps drawn at start.
// Lesson 2 has its own files (maps/acids-<tier>.js, window.SSC_MAPS_ACIDS), read with the `set` option.
const MAP_FILE = { ultra: 'ultra', high: 'high', medium: 'medium', low: 'medium' };
const MAP_SETS = {
  ocean: { global: 'SSC_MAPS', file: 'maps', names: ['enceladus', 'europa', 'jupiter', 'saturn', 'rings'] },
  acids: { global: 'SSC_MAPS_ACIDS', file: 'acids', names: ['venus', 'venus_clouds', 'mars', 'earth', 'enceladus'] },
  redox: { global: 'SSC_MAPS_REDOX', file: 'redox', names: ['io', 'titan'] },
};
const mapCache = {};
export function loadMaps(tier, { set = 'ocean', base = '' } = {}) {
  const S = MAP_SETS[set];
  const key = MAP_FILE[tier], ck = `${set}-${key}`;
  if (mapCache[ck]) return mapCache[ck];
  mapCache[ck] = new Promise((resolve) => {
    const done = () => {
      const m = window[S.global] && window[S.global][key];
      if (!m) { delete mapCache[ck]; resolve(null); return; }
      const names = S.names.filter((n) => m[n]);
      Promise.all(names.map((n) => new Promise((r) => {
        const img = new Image();
        img.onload = () => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(() => r(img));
        img.onerror = () => r(null);
        img.src = m[n];
      }))).then((imgs) => {
        const out = { stripes: m.stripes };
        names.forEach((n, i) => { out[n] = imgs[i]; });
        resolve(out);
      });
    };
    if (window[S.global] && window[S.global][key]) { done(); return; }
    const s = document.createElement('script');
    s.src = `${base}maps/${S.file}-${key}.js`;
    s.onload = done;
    s.onerror = () => { delete mapCache[ck]; resolve(null); };
    document.head.appendChild(s);
  });
  return mapCache[ck];
}

/** Turns a moon about its axis so a spot on its map faces a viewer at `toward` (both in the moon's own frame). */
export function turnToFace(dir, toward) {
  return Math.atan2(toward.x, toward.z) - Math.atan2(dir.x, dir.z);
}

export function canvasTexture(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

// ---- giant planet in the background ----
// mode 0: bands drawn from noise (used only if the maps file is missing); 1: a full map (Jupiter, from Cassini);
// 2: one colour per latitude (Saturn, measured from a Cassini portrait), with a little noise so the bands ripple.
export function makeGiant({ radius, colors = ['#888', '#aaa', '#777', '#bbb'], turbulence = 0.05, sun, seed = 1, map = null, bands = null, flatten = 1 }) {
  const mode = map ? 1 : bands ? 2 : 0;
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uSun: { value: sun.clone().normalize() },
      uC0: { value: new THREE.Color(colors[0]) }, uC1: { value: new THREE.Color(colors[1]) },
      uC2: { value: new THREE.Color(colors[2]) }, uC3: { value: new THREE.Color(colors[3]) },
      uTurb: { value: turbulence }, uSeed: { value: seed },
      uMap: { value: map || bands }, uMode: { value: mode },
    },
    vertexShader: `varying vec3 vN; varying vec3 vP; varying vec3 vWN; varying vec2 vUv;
      void main(){ vP = position; vUv = uv; vN = normalize(normalMatrix * normal); vWN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform vec3 uSun, uC0, uC1, uC2, uC3; uniform float uTurb, uSeed; uniform int uMode; uniform sampler2D uMap;
      varying vec3 vN; varying vec3 vP; varying vec3 vWN; varying vec2 vUv;
      float h(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float n(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
      void main(){
        vec3 p = normalize(vP);
        vec3 col;
        if (uMode == 1) {
          col = texture2D(uMap, vUv).rgb;
        } else if (uMode == 2) {
          float w = n(p * vec3(4.0, 22.0, 4.0) + uSeed) - 0.5;
          float lat = asin(clamp(p.y + 0.012 * w, -1.0, 1.0));
          col = texture2D(uMap, vec2(0.5, 0.5 + lat / 3.14159265)).rgb * (0.96 + 0.08 * n(p * 40.0 + uSeed));
        } else {
          float w = n(p * 3.0 + uSeed) * 0.6 + n(p * 9.0 + uSeed) * 0.3;
          float y = p.y + uTurb * (w - 0.45);
          float b = 0.5 + 0.5 * sin(y * 26.0) * 0.6 + 0.5 * sin(y * 61.0 + 1.3) * 0.25;
          col = mix(mix(uC0, uC1, smoothstep(0.2, 0.6, b)), mix(uC2, uC3, smoothstep(0.4, 0.9, b)), smoothstep(-0.5, 0.5, sin(y * 9.0)));
          col *= 0.85 + 0.3 * n(p * 24.0 + uSeed * 2.0);
        }
        float lit = max(dot(normalize(vWN), uSun), 0.0);
        float limb = pow(max(dot(normalize(vN), vec3(0.0, 0.0, 1.0)), 0.0), 0.35);
        gl_FragColor = vec4(col * (0.02 + 1.05 * lit) * limb, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 128, 80), mat);
  mesh.scale.y = flatten;
  return mesh;
}

// ---- layered moon with a wedge cut away ----
// The cut is two planes fixed in the world, so the open wedge always faces the viewer. Each layer is drawn
// twice: its outside, and its inside in a plain colour, so the cut shows solid layers.
export function makeClipPlanes() {
  return [new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)];
}

export function layer({ radius, seg, outside, insideColor, planes }) {
  const g = new THREE.SphereGeometry(radius, seg, Math.round(seg / 2));
  const outMat = outside;
  outMat.clippingPlanes = planes; outMat.clipIntersection = true;
  const inMat = new THREE.MeshStandardMaterial({ color: insideColor, roughness: 0.85, side: THREE.BackSide, clippingPlanes: planes, clipIntersection: true });
  const grp = new THREE.Group();
  grp.add(new THREE.Mesh(g, outMat), new THREE.Mesh(g, inMat));
  grp.userData.inMat = inMat; grp.userData.outMat = outMat;
  return grp;
}

/** Turns the cut on or off for a set of layers. */
export function setCut(layers, planes, on) {
  for (const l of layers) {
    for (const m of [l.userData.inMat, l.userData.outMat]) { m.clippingPlanes = on ? planes : []; m.needsUpdate = true; }
  }
}

// ---- the faces of the cut, like an orange with a wedge taken out ----
// Two flat half-rings per layer, one on each cut plane, textured in the shader: ice (pale, faintly layered,
// with cracks), water (deep blue, darker with depth, slowly shimmering), rock (grainy, with lighter specks).
// The faces are fixed in the world, like the cut. Thicknesses are drawn for clarity, not to scale.
export const CAP = { ice: 0, water: 1, rock: 2, cloud: 3, air: 4 };
export function makeCaps(parts, sun) {
  const group = new THREE.Group();
  const mats = [];
  for (const part of parts) {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uKind: { value: part.kind }, uIn: { value: part.rIn }, uOut: { value: part.rOut },
        uSun: { value: sun.clone().normalize() }, uTime: { value: 0 }, uSeed: { value: part.seed || 1 },
      },
      vertexShader: `varying vec3 vW; varying vec3 vNW;
        void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vNW = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform int uKind; uniform float uIn, uOut, uTime, uSeed; uniform vec3 uSun; varying vec3 vW; varying vec3 vNW;
        float h(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
        float fbm(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
        void main(){
          vec3 p = vW + uSeed * 3.1;
          float r = length(vW);
          float d = clamp((r - uIn) / max(uOut - uIn, 1e-3), 0.0, 1.0);   // 0 at the bottom of the layer, 1 at its top
          vec3 col; float glow = 0.0;
          if (uKind == 0) {
            // ice: blue-white, deeper blue lower down, faint layers that follow the surface, and thin cracks
            col = mix(vec3(0.40, 0.60, 0.78), vec3(0.76, 0.86, 0.92), smoothstep(0.0, 1.0, d));
            float layers = sin(r * 140.0 + fbm(p * 6.0) * 6.0);
            col *= 0.94 + 0.05 * layers;
            col *= 0.9 + 0.18 * fbm(p * 18.0);
            float crack = abs(fbm(p * vec3(5.0, 3.0, 5.0)) - 0.5);
            col = mix(col, vec3(0.36, 0.55, 0.72), (1.0 - smoothstep(0.0, 0.012, crack)) * 0.7);
            col += vec3(0.05) * step(0.9, n(p * 90.0));                 // small bubbles in the ice
            glow = 0.04;
          } else if (uKind == 1) {
            // water: darker with depth; light ripples drifting slowly through it
            col = mix(vec3(0.015, 0.09, 0.22), vec3(0.06, 0.32, 0.56), pow(d, 0.8));
            vec3 q = p * 5.0 + vec3(0.0, uTime * 0.10, uTime * 0.04);
            col *= 0.78 + 0.45 * smoothstep(0.3, 0.75, fbm(q)) * (0.4 + 0.6 * d);   // soft, drifting light
            col += vec3(0.25, 0.35, 0.4) * step(0.94, n(p * 120.0 + vec3(0.0, uTime * 0.2, 0.0))) * 0.25;   // specks drifting in the water
            glow = 0.3;
          } else if (uKind == 3) {
            // cloud deck (lesson 2, Venus): pale yellow haze, denser lower down, with fine drifting droplets
            col = mix(vec3(0.78, 0.66, 0.36), vec3(0.95, 0.89, 0.70), smoothstep(0.0, 1.0, d));
            col *= 0.86 + 0.22 * fbm(p * 7.0 + vec3(uTime * 0.05, 0.0, 0.0));
            col += vec3(0.10, 0.09, 0.05) * step(0.93, n(p * 140.0 + vec3(uTime * 0.12, 0.0, 0.0)));
            glow = 0.12;
          } else if (uKind == 4) {
            // clear lower atmosphere (lesson 2, Venus): thick, hot and orange-brown, darker towards the ground
            col = mix(vec3(0.36, 0.17, 0.06), vec3(0.62, 0.38, 0.16), smoothstep(0.0, 1.0, d));
            col *= 0.92 + 0.12 * fbm(p * 4.0);
            glow = 0.1;
          } else {
            // rock: grainy brown-grey, darker pores and lighter mineral specks
            float g = fbm(p * 10.0);
            col = mix(vec3(0.17, 0.14, 0.11), vec3(0.42, 0.34, 0.26), smoothstep(0.25, 0.75, g));
            col *= 0.88 + 0.24 * n(p * 70.0);
            col = mix(col, vec3(0.62, 0.56, 0.47), step(0.9, n(p * 80.0 + 3.0)) * 0.45);
            col = mix(col, vec3(0.08, 0.06, 0.05), step(0.88, n(p * 45.0 + 9.0)) * 0.5);
            col *= 0.75 + 0.25 * d;
            glow = 0.04;
          }
          vec3 nrm = normalize(gl_FrontFacing ? vNW : -vNW);
          float lit = 0.28 + 0.6 * max(dot(nrm, uSun), 0.0);
          gl_FragColor = vec4(col * (lit + glow), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
    });
    mats.push(mat);
    const segs = 96;
    // the face on the plane z = 0 (x ≥ 0), and the face on the plane x = 0 (z ≥ 0)
    const g = new THREE.RingGeometry(Math.max(part.rIn, 1e-4), part.rOut, segs, 1, -Math.PI / 2, Math.PI);
    const a = new THREE.Mesh(g, mat);
    const b = new THREE.Mesh(g, mat);
    b.rotation.y = -Math.PI / 2;
    group.add(a, b);
  }
  return {
    group,
    setKind(i, kind) { mats[i].uniforms.uKind.value = kind; },
    update(t) { for (const m of mats) m.uniforms.uTime.value = t; },
    // the two faces of a cut share one geometry: free each geometry once
    dispose() { new Set(group.children.map((m) => m.geometry)).forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); },
  };
}

// ---- labels over the 3D view ----
// Each label has a world position (a function, so it can follow a turning moon) and, optionally, a surface
// normal: a label on the far side of the moon is hidden.
export function createLabels(container, camera) {
  const items = [];
  const v = new THREE.Vector3(), n = new THREE.Vector3(), toCam = new THREE.Vector3();
  return {
    add(text, pos, opts = {}) {
      const el = document.createElement('div');
      el.className = 'lbl' + (opts.flat ? ' flat' : '');
      el.textContent = text;
      container.appendChild(el);
      items.push({ el, pos, normal: opts.normal, when: opts.when });
    },
    clear() { for (const it of items) it.el.remove(); items.length = 0; },
    // Place the labels each frame. A label sits above its point (a flat one is centered on it), then is kept
    // inside the view, off the corner text and buttons given in `avoid` (rectangles in view pixels), and off
    // the labels already placed: it slides down (or up) past whatever it would cover. A label that had to move
    // loses its pointer line, since it no longer sits right on its point.
    update(show, w, h, avoid = []) {
      const PAD = 8, GAP = 5, placed = [];   // kept a little inside the view and apart from the corner text
      const vis = [];
      for (const it of items) {
        let on = show && (!it.when || it.when());
        if (on) {
          it.pos(v);
          if (it.normal) {
            it.normal(n);
            toCam.copy(camera.position).sub(v).normalize();
            if (n.dot(toCam) < 0.15) on = false;
          }
          v.project(camera);
          if (v.z > 1 || v.x < -1.05 || v.x > 1.05 || v.y < -1.05 || v.y > 1.05) on = false;
        }
        it.el.style.display = on ? '' : 'none';
        if (on) { it.ax = (v.x + 1) / 2 * w; it.ay = (1 - v.y) / 2 * h; vis.push(it); }
      }
      vis.sort((a, b) => a.ay - b.ay);
      const hit = (r, o) => r.x < o.r && r.r > o.x && r.y < o.b && r.b > o.y;
      for (const it of vis) {
        const flat = it.el.classList.contains('flat');
        const bw = it.el.offsetWidth, bh = it.el.offsetHeight;
        const y0 = flat ? it.ay - bh / 2 : it.ay - bh;
        let x = Math.min(Math.max(it.ax - bw / 2, PAD), w - PAD - bw);
        let y = Math.min(Math.max(y0, PAD), h - PAD - bh);
        // search one way only, so a label never bounces between two obstacles: first in the direction of its
        // own point, past everything in the way, then the other way; if neither fits it stays where it was
        const free = (yy) => { const r = { x, y: yy, r: x + bw, b: yy + bh }; return avoid.find((a) => hit(r, a)) || placed.find((a) => hit(r, a)); };
        const search = (dir) => {
          let yy = y;
          for (let k = 0; k < 12; k++) {
            const o = free(yy);
            if (!o) return yy;
            yy = dir > 0 ? o.b + GAP : o.y - GAP - bh;
            if (yy < PAD || yy + bh > h - PAD) return null;
          }
          return null;
        };
        if (free(y)) {
          const first = it.ay - bh / 2 >= y ? 1 : -1;
          const got = search(first) ?? search(-first);
          if (got != null) y = got;
        }
        placed.push({ x, y, r: x + bw, b: y + bh });
        const moved = Math.abs(x - (it.ax - bw / 2)) > 1 || Math.abs(y - y0) > 1;
        it.el.classList.toggle('moved', moved);
        it.el.style.left = (x + bw / 2).toFixed(1) + 'px';
        it.el.style.top = (flat ? y + bh / 2 : y + bh).toFixed(1) + 'px';
      }
    },
  };
}

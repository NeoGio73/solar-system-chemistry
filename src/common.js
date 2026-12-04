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

export function canvasTexture(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

// ---- banded giant planet in the background ----
export function makeGiant({ radius, colors, turbulence, sun, seed }) {
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uSun: { value: sun.clone().normalize() },
      uC0: { value: new THREE.Color(colors[0]) }, uC1: { value: new THREE.Color(colors[1]) },
      uC2: { value: new THREE.Color(colors[2]) }, uC3: { value: new THREE.Color(colors[3]) },
      uTurb: { value: turbulence }, uSeed: { value: seed },
    },
    vertexShader: `varying vec3 vN; varying vec3 vP; varying vec3 vWN;
      void main(){ vP = position; vN = normalize(normalMatrix * normal); vWN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform vec3 uSun, uC0, uC1, uC2, uC3; uniform float uTurb, uSeed; varying vec3 vN; varying vec3 vP; varying vec3 vWN;
      float h(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float n(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
      void main(){
        vec3 p = normalize(vP);
        float w = n(p * 3.0 + uSeed) * 0.6 + n(p * 9.0 + uSeed) * 0.3;
        float y = p.y + uTurb * (w - 0.45);
        float b = 0.5 + 0.5 * sin(y * 26.0) * 0.6 + 0.5 * sin(y * 61.0 + 1.3) * 0.25;
        vec3 col = mix(mix(uC0, uC1, smoothstep(0.2, 0.6, b)), mix(uC2, uC3, smoothstep(0.4, 0.9, b)), smoothstep(-0.5, 0.5, sin(y * 9.0)));
        col *= 0.85 + 0.3 * n(p * 24.0 + uSeed * 2.0);
        float lit = max(dot(normalize(vWN), uSun), 0.0);
        float limb = pow(max(dot(normalize(vN), vec3(0.0, 0.0, 1.0)), 0.0), 0.35);
        gl_FragColor = vec4(col * (0.02 + 1.05 * lit) * limb, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(radius, 96, 64), mat);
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
    update(show, w, h) {
      for (const it of items) {
        let vis = show && (!it.when || it.when());
        if (vis) {
          it.pos(v);
          if (it.normal) {
            it.normal(n);
            toCam.copy(camera.position).sub(v).normalize();
            if (n.dot(toCam) < 0.15) vis = false;
          }
          v.project(camera);
          if (v.z > 1 || v.x < -1.05 || v.x > 1.05 || v.y < -1.05 || v.y > 1.05) vis = false;
        }
        it.el.style.display = vis ? '' : 'none';
        if (vis) it.el.style.left = ((v.x + 1) / 2 * w).toFixed(1) + 'px', it.el.style.top = ((1 - v.y) / 2 * h).toFixed(1) + 'px';
      }
    },
  };
}

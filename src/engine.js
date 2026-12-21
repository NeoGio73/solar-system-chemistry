// Renderer, post-processing and the four graphics tiers (Ultra, High, Medium, Low, as in Daughter). Text, data and every number are the same in all
// tiers; only the look changes. The tier method follows the owner's earlier tools (Daughter in the CHM1025
// repository, Star to Black Hole): measure about 90 frames at Medium on the start screen, try High if that
// was fast and keep it only if it stays fast, drop to Low if it was slow, and in Auto lower the render
// scale (then the tier) if the frame rate stays low during a run.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export const TIERS = {
  ultra: {
    scale: 1.0, minScale: 0.85,
    maxDpr: 2.5,
    tex: 4096,
    seg: 192,
    plume: 14000,
    stars: 9000,
    lines: 18,
    steps: 240,
    bloom: { strength: 0.5, radius: 0.5, threshold: 0.8, res: 1.0 },
  },
  high: {
    scale: 1.0, minScale: 0.75,   // render scale (fraction of the device pixel ratio), and how far Auto may lower it
    maxDpr: 2,                     // maximum device pixel ratio
    tex: 2048,                     // width of the moon surface maps drawn at start (height is half)
    seg: 128,                      // sphere segments
    plume: 7000,                   // ice grains in the spray
    stars: 6000,                   // points in the star field
    lines: 14,                     // magnetic field lines around Europa
    steps: 180,                    // steps along each field line
    bloom: { strength: 0.45, radius: 0.45, threshold: 0.82, res: 1.0 },
  },
  medium: {
    scale: 0.85, minScale: 0.7,
    maxDpr: 1.5,
    tex: 1024,
    seg: 96,
    plume: 3500,
    stars: 3500,
    lines: 10,
    steps: 120,
    bloom: { strength: 0.4, radius: 0.4, threshold: 0.85, res: 0.5 },
  },
  low: {
    scale: 0.65, minScale: 0.5,
    maxDpr: 1,
    tex: 512,
    seg: 48,
    plume: 2400,
    stars: 1500,
    lines: 7,
    steps: 80,
    bloom: null,
  },
};
export const ORDER = ['low', 'medium', 'high', 'ultra'];

// Thresholds of the start-screen check (milliseconds per frame), as in the owner's game.
export const BENCH = { frames: 90, fast: 18.5, keepHigh: 19.5, slow: 34, timeout: 6000, minFrames: 15 };
// During a run in Auto: below this frame rate for this long, step down.
export const ADAPT = { fps: 30, seconds: 4, step: 0.1 };

export function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) { return false; }
}

export function createRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.localClippingEnabled = true;   // the cutaways
  renderer.setClearColor(0x010207, 1);
  return renderer;
}

/** Draws the scene with bloom on High and Medium, and straight to the screen on Low. */
export function createPost(renderer, scene, camera) {
  let composer = null, bloom = null, T = null;
  return {
    build(tier) {
      T = tier;
      // the composer frees only its own buffers: each pass (the bloom above all) frees its own
      if (composer) { composer.passes.forEach((p) => p.dispose && p.dispose()); composer.dispose(); composer = null; bloom = null; }
      if (!T.bloom) return;
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), T.bloom.strength, T.bloom.radius, T.bloom.threshold);
      composer.addPass(bloom);
      composer.addPass(new OutputPass());
    },
    resize(w, h, pr) {
      if (!composer) return;
      composer.setPixelRatio(pr);
      composer.setSize(w, h);
      bloom.resolution.set(w * pr * T.bloom.res, h * pr * T.bloom.res);
    },
    render() { if (composer) composer.render(); else renderer.render(scene, camera); },
  };
}

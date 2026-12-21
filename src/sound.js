// Sound. Space is silent, so the tool keeps two kinds of sound apart and says which is which:
//  - mood sound, made here in the browser with the Web Audio API (a slow drone, a hiss while the spray is on
//    at Enceladus, a hum that follows Jupiter's swinging field at Europa). It is not a recording of anything.
//    The hiss sits at the cracks and the hum at Europa, so they follow the view like sounds in a game.
//  - real recordings: radio and plasma waves measured by Cassini and Juno, turned into sound by the mission
//    teams (sounds/sounds.js, built by tools/sounds.py; credits in THIRD-PARTY-NOTICES.md). They play only
//    when a student presses "Listen", and the mood sound drops while they play.
// Sound is off when the tool opens (classrooms, and browsers will not start sound without a click), and the
// choice is not stored. All levels here are drawing choices for the mix, not measurements.

let ctx = null, master = null, mood = null, nodes = null, world = 'enceladus', on = false;
let clip = null;

function noiseBuffer(c, seconds, brown) {
  const n = Math.floor(c.sampleRate * seconds), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
  let last = 0;
  for (let i = 0; i < n; i++) {
    const w = Math.random() * 2 - 1;
    if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w;
  }
  return b;
}

// a sound source placed in the 3D scene (same units as the scene)
function panner(ref, rolloff) {
  const p = ctx.createPanner();
  p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = ref; p.rolloffFactor = rolloff; p.maxDistance = 1000;
  return p;
}
function setVec(node, names, v, fallback) {
  if (node[names[0]]) { const t = ctx.currentTime; names.forEach((n, i) => node[n].setTargetAtTime(v[i], t, 0.05)); }
  else if (fallback) fallback(v);
}

function build() {
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
  mood = ctx.createGain(); mood.gain.value = 1; mood.connect(master);

  // the drone: two soft tones a fifth apart through a slowly opening and closing low-pass filter
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100; lp.Q.value = 3; lp.connect(mood);
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.045;
  const lfoAmt = ctx.createGain(); lfoAmt.gain.value = 600; lfo.connect(lfoAmt).connect(lp.frequency); lfo.start();
  const droneGain = ctx.createGain(); droneGain.gain.value = 0.09; droneGain.connect(lp);
  // pitched where laptop and phone speakers can play it, with harmonics (sawtooth) so it carries
  const tones = [1, 1.5, 2.005].map((ratio, i) => {
    const o = ctx.createOscillator(); o.type = i === 1 ? 'triangle' : 'sawtooth';
    o.connect(droneGain); o.start(); return { o, ratio };
  });
  // a faint wind of brown noise behind it
  const wind = ctx.createBufferSource(); wind.buffer = noiseBuffer(ctx, 6, true); wind.loop = true;
  const windF = ctx.createBiquadFilter(); windF.type = 'lowpass'; windF.frequency.value = 300;
  const windG = ctx.createGain(); windG.gain.value = 0.08;
  wind.connect(windF).connect(windG).connect(mood); wind.start();

  // the spray: band-passed white noise that breathes slowly
  const hiss = ctx.createBufferSource(); hiss.buffer = noiseBuffer(ctx, 4, false); hiss.loop = true;
  const hissF = ctx.createBiquadFilter(); hissF.type = 'bandpass'; hissF.frequency.value = 3200; hissF.Q.value = 0.7;
  const hissG = ctx.createGain(); hissG.gain.value = 0;
  // placed at the cracks: louder as the view comes closer, softer when they face away, panned left and right
  const hissPan = panner(1.5, 1.2);
  hissPan.coneInnerAngle = 140; hissPan.coneOuterAngle = 280; hissPan.coneOuterGain = 0.3;
  hiss.connect(hissF).connect(hissG).connect(hissPan).connect(mood); hiss.start();

  // the field hum: a low tone whose loudness and pitch follow the swinging field
  const hum = ctx.createOscillator(); hum.type = 'triangle'; hum.frequency.value = 196;
  const humG = ctx.createGain(); humG.gain.value = 0;
  // placed at Europa: it fills the space near the moon and fades as the view pulls back
  const humPan = panner(3, 1);
  hum.connect(humG).connect(humPan).connect(mood); hum.start();

  nodes = { tones, hissG, humG, hum, hissPan, humPan };
  tune();
}

// each world gets its own key: a colder, higher drone at Enceladus, a deeper one at Europa
function tune() {
  if (!nodes) return;
  const base = world === 'enceladus' ? 130.8 : 98;
  const t = ctx.currentTime;
  for (const { o, ratio } of nodes.tones) o.frequency.setTargetAtTime(base * ratio, t, 1.5);
  if (world !== 'enceladus') nodes.hissG.gain.setTargetAtTime(0, t, 0.5);
  if (world !== 'europa') nodes.humG.gain.setTargetAtTime(0, t, 0.5);
}

export const sound = {
  get on() { return on; },
  /** Turns sound on or off. Must first be called from a click (browsers require it). */
  set(v) {
    on = v;
    if (on && !ctx) build();
    if (!ctx) return;
    if (on && ctx.state === 'suspended') ctx.resume();
    master.gain.setTargetAtTime(on ? 0.7 : 0, ctx.currentTime, 0.4);
    // a recording stopped this way still tells its Listen button it has ended
    if (!on && clip) { const a = clip; a.pause(); clip = null; mood.gain.setTargetAtTime(1, ctx.currentTime, 0.3); a.dispatchEvent(new Event('ended')); }
  },
  setWorld(k) { world = k; tune(); },
  /** Moves the listener to the camera: position, the way it looks, and its up direction (arrays of 3). */
  listener(pos, fwd, up) {
    if (!ctx) return;
    const L = ctx.listener;
    setVec(L, ['positionX', 'positionY', 'positionZ'], pos, (v) => L.setPosition(...v));
    if (L.forwardX) setVec(L, ['forwardX', 'forwardY', 'forwardZ', 'upX', 'upY', 'upZ'], [...fwd, ...up]);
    else L.setOrientation(...fwd, ...up);
  },
  /** Places the spray hiss at the cracks (pos), facing out along dir; and the field hum at Europa. */
  placeHiss(pos, dir) {
    if (!nodes) return;
    const p = nodes.hissPan;
    setVec(p, ['positionX', 'positionY', 'positionZ'], pos, (v) => p.setPosition(...v));
    setVec(p, ['orientationX', 'orientationY', 'orientationZ'], dir, (v) => p.setOrientation(...v));
  },
  placeHum(pos) {
    if (!nodes) return;
    const p = nodes.humPan;
    setVec(p, ['positionX', 'positionY', 'positionZ'], pos, (v) => p.setPosition(...v));
  },
  /** The spray's hiss, at Enceladus only. */
  plume(visible) { if (nodes && world === 'enceladus') nodes.hissG.gain.setTargetAtTime(visible ? 0.6 : 0, ctx.currentTime, 0.6); },
  /** The field hum at Europa: s is the swinging part of the field, from −1 to 1. */
  field(s, visible) {
    if (!nodes || world !== 'europa') return;
    const t = ctx.currentTime;
    nodes.humG.gain.setTargetAtTime(visible ? 0.13 + 0.26 * Math.abs(s) : 0, t, 0.2);
    nodes.hum.frequency.setTargetAtTime(196 * (1 + 0.06 * s), t, 0.2);
  },
  /**
   * Plays a real recording (a data: URL), with the mood sound turned down while it plays. Sound is switched on
   * if it was off. onEnd is called when it finishes or is stopped.
   */
  play(url, onEnd) {
    if (!on) this.set(true);
    // the recording it replaces ends first, so that one's Listen button goes back to Listen
    if (clip) { const old = clip; old.pause(); clip = null; old.dispatchEvent(new Event('ended')); }
    const a = new Audio(url);
    clip = a;
    mood.gain.setTargetAtTime(0.2, ctx.currentTime, 0.3);
    const done = () => { if (clip === a) { clip = null; mood.gain.setTargetAtTime(1, ctx.currentTime, 0.6); } if (onEnd) onEnd(); };
    a.addEventListener('ended', done, { once: true });
    a.play().catch(done);
    return a;
  },
  stop() { if (clip) { const a = clip; a.pause(); clip = null; mood.gain.setTargetAtTime(1, ctx.currentTime, 0.6); a.dispatchEvent(new Event('ended')); } },
  get playing() { return !!clip; },
};

// the recordings live in sounds/sounds.js (a classic script, so the tool still opens from a folder), loaded
// the first time a student asks to listen
let loading = null;
export function loadRecordings() {
  if (window.SSC_SOUNDS) return Promise.resolve(window.SSC_SOUNDS);
  if (loading) return loading;
  loading = new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = '../sounds/sounds.js';   // lesson 1 lives in salt/; the recordings are shared at the top of the site
    s.onload = () => resolve(window.SSC_SOUNDS || null);
    s.onerror = () => { loading = null; resolve(null); };
    document.head.appendChild(s);
  });
  return loading;
}

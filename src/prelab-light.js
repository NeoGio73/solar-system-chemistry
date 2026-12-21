// The lesson 4 pre-lab (light/prelab/index.html), laid out like lessons 2 and 3: a masthead with the way into the
// simulation, numbered sections, a configuration checker, the numbered procedure, and self-check questions that are
// not graded and save nothing. Words come from data/strings.en.json (light.prelab), numbers and the checker's
// elements from data/worlds.json; the formulas were made into HTML with KaTeX when the page was built.
//   ?level=general   adds frequency, the Bohr model, quantum numbers and ionization energy (never stored)
import FORMULAS from 'virtual:formulas';
import { t, val, esc, numText, qsub, keepReview } from './text.js';
import { $, section, para, quizHTML, wireQuiz, sourcesHTML } from './prelabkit.js';

const params = new URLSearchParams(location.search);
const level = params.get('level') === 'general' ? 'general' : 'intro';
const gen = level === 'general';
const P = (k, v) => t('light.prelab.' + k, v);
const E = (k, v) => qsub(esc(P(k, v)));
const F = (k) => FORMULAS['light.prelab.' + k] || '';
const math = (k) => `<div class="math-block">${F(k)}</div>`;
const num = (path, sig) => { const v = val(path); return `${numText(v, sig)}${v.unit ? ' ' + v.unit : ''}`; };
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup = (n) => String(n).replace(/\d/g, (c) => SUP[c]);
const unsup = (s) => Number(s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => SUP.indexOf(c)));
const sci = (x, n = 3) => numText({ value: x }, n);

// ---- masthead
document.title = P('title');
const simHref = keepReview(`../index.html${gen ? '?level=general' : ''}`);
$('eyebrow').textContent = P('eyebrow');
$('hook').textContent = P('hook');
$('dek').textContent = P(gen ? 'dek_general' : 'dek');
for (const id of ['open-top', 'open-bottom']) { $(id).textContent = P('open'); $(id).href = simHref; }
$('level-note').innerHTML = `${E('level_note', { level: t('light.level.' + level) })} <a href="${keepReview('?' + (gen ? '' : 'level=general'))}">${E(gen ? 'switch_intro' : 'switch_general')}</a>`;

// ---- sections
let n = 0;
const out = [];
out.push(section('wave', ++n, P('wave.head'), para(E('wave.p1', { lo: num('examples.visible_low'), hi: num('examples.visible_high') })) + para(E('wave.p2')) + math('wave.f1')));
out.push(section('photon', ++n, P('photon.head'), para(E('photon.p1')) + math('photon.f1') + para(E('photon.p2', { nm: num('spectra.na_d2') })) + math('photon.f2')
  + (gen ? para(E('photon.p3')) + math('photon.f3') : '')));
out.push(section('config', ++n, P('config.head'), para(E('config.p1')) + para(E('config.p2')) + para(E('config.p3'))));
const ELS = val('spectra.elements').value;
out.push(section('checker', ++n, P('checker.head'),
  `<div class="explorer"><p class="explorer-help">${E('checker.help')}</p>`
  + `<div class="jumps" role="group" aria-label="${E('checker.pick')}">`
  + ELS.map((e) => `<button type="button" class="jump" data-el="${e.key}" aria-pressed="false">${esc(e.sym)} · ${E('checker.el.' + e.key)}</button>`).join('')
  + `</div><ol class="procedure-list" id="cfg-steps"></ol><div class="orbitals" id="orbitals" role="img"></div>`
  + `<p class="readout config" id="readout" aria-live="polite"></p><p><button type="button" class="jump" id="excite"></button></p></div>`));
out.push(section('lines', ++n, P('lines.head'), ['p1', 'p2', 'p3', 'p4'].map((k) => para(E('lines.' + k))).join('')));
if (gen) {
  out.push(section('bohr', ++n, P('bohr.head'), para(E('bohr.p1', { k: num('chemistry.bohr_k', 4) })) + math('bohr.f1') + para(E('bohr.p2')) + math('bohr.f2')
    + para(E('bohr.p3')) + para(E('bohr.p4', { kj: num('worked.h_ie_kjmol') }))));
  out.push(section('qn', ++n, P('qn.head'), para(E('qn.p1')) + para(E('qn.p2'))));
}
out.push(section('known', ++n, P('known.head'),
  para(E('known.p1')) + '<ul class="known">'
  + [['sun', 'measured'], ['io', 'measured'], ['io_how', 'inferred'], ['europa', 'measured'], ['europa_salt', 'inferred'], ['jupiter', 'measured']]
    .map(([k, kind]) => `<li><span class="tag ${kind}">${E('known.' + kind)}</span> ${E('known.' + k)}</li>`).join('') + '</ul>'));
out.push(section('sim', ++n, P('sim.head'), para(E('sim.p1')) + `<ol class="procedure-list">${['s1', 's2', 's3', 's4', 's5', 's6'].map((k) => `<li>${esc(t('light.procedure.' + k))}</li>`).join('')}</ol>`));

// ---- self-check: not graded, nothing saved. The order of the options is fixed and mixed, so the right one (a1)
// is not always first.
const QS = [['q1', [2, 1, 3, 4]], ['q2', [2, 1, 4, 3]], ['q3', [3, 1, 2, 4]], ['q4', [2, 3, 1, 4]]];
if (gen) QS.push(['q5', [2, 4, 1, 3]], ['q6', [3, 1, 2, 4]]);
const c = val('constants.light_speed').value, lam = val('worked.na_lambda_m').value, nu = c / lam;
const D = Object.fromEntries(val('sun.fraunhofer').value.map((l) => [l.name, `${l.nm.toFixed(1)} ${val('sun.fraunhofer').unit}`]));
const QV = { blue: num('europa.nacl_band'), red: num('examples.visible_high'), d2: D.D2, d1: D.D1, nm: num('spectra.na_d2'),
  c: `${sci(c, 4)} m/s`, m: `${sci(lam, 6)} m`, nu: `${sci(nu)} Hz`,
  // wrong answers a student could reach: λ left in nm, λ/c turned over, c and λ multiplied
  w1: `${sci(c / val('spectra.na_d2').value)} Hz`, w2: `${sci(lam / c)} Hz`, w3: `${sci(c * lam)} Hz` };
const qText = (k, v) => E(k, { ...QV, ...v });
out.push(section('check', ++n, P('check.head'), quizHTML(QS, qText) + `<p class="prose">${E('check.ready')}</p>`));

// ---- sources: every value the page uses, linked
out.push(sourcesHTML(['constants.planck', 'spectra.na', 'spectra.elements', 'sun.fraunhofer', 'sun.helium_1868', 'io.sodium_cloud', 'io.sodium_excitation', 'europa.nacl_band',
  'jupiter.aurora_lya', 'titan.window_938', ...(gen ? ['chemistry.bohr_k'] : [])], P('sources.head')));
$('sections').innerHTML = out.join('');

// ---- the configuration checker: subshells filled in order, then the outer electron lifted to the next empty one
// the order subshells fill in (aufbau), through 7p, so any element added to the data has a next subshell
const ORDER = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'];
const CAP = { s: 2, p: 6, d: 10 };
const parse = (cfg) => cfg.split(/\s+/).map((tok) => ({ sub: tok.slice(0, 2), n: unsup(tok.slice(2)) }));
const text = (subs) => subs.filter((s) => s.n > 0).map((s) => `${s.sub}${sup(s.n)}`).join(' ');
let cur = null, excited = false;
function excitedOf(subs) {
  // the outer electron moves to the lowest subshell above it that is empty
  const last = subs[subs.length - 1], next = ORDER[ORDER.indexOf(last.sub) + 1];
  if (!next) return null;
  const outSubs = subs.map((s) => ({ ...s }));
  outSubs[outSubs.length - 1].n -= 1;
  outSubs.push({ sub: next, n: 1, moved: true });
  return { subs: outSubs, from: last.sub, to: next };
}
function boxes(subs) {
  return subs.map((s) => {
    const nb = CAP[s.sub[1]] / 2, ups = Math.min(s.n, nb), downs = Math.max(0, s.n - nb);
    let b = '';
    for (let i = 0; i < nb; i++) b += `<span class="box${s.moved && i === 0 ? ' moved' : ''}">${i < ups ? '↑' : ''}${i < downs ? '↓' : ''}</span>`;
    return `<div class="sub"><div class="boxes">${b}</div><div class="label">${s.sub}</div></div>`;
  }).join('');
}
function show(key) {
  cur = key; excited = false;
  const e = ELS.find((x) => x.key === key), subs = parse(e.config);
  let total = 0;
  $('cfg-steps').innerHTML = subs.map((s) => { total += s.n; return `<li>${E('checker.step', { sub: s.sub, n: s.n, word: P(s.n === 1 ? 'checker.electron' : 'checker.electrons'), total })}</li>`; }).join('');
  draw();
  document.querySelectorAll('.jump[data-el]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.el === key)));
}
function draw() {
  const e = ELS.find((x) => x.key === cur), subs = parse(e.config), name = P('checker.el.' + cur);
  const x = excited ? excitedOf(subs) : null;
  if (!x) {
    $('orbitals').innerHTML = boxes(subs);
    $('readout').textContent = P('checker.ground', { name, config: text(subs) });
  } else {
    $('orbitals').innerHTML = boxes(x.subs);
    $('readout').textContent = P('checker.excited', { name, config: text(x.subs), from: x.from, to: x.to });
  }
  $('orbitals').setAttribute('aria-label', $('readout').textContent);
  $('excite').textContent = P(excited ? 'checker.ground_btn' : 'checker.excite');
}
document.querySelectorAll('.jump[data-el]').forEach((b) => b.addEventListener('click', () => show(b.dataset.el)));
$('excite').addEventListener('click', () => { excited = !excited; draw(); });
show('na');

// ---- the questions
wireQuiz(QS.length, qText, (q) => E(`check.${q}.why`, QV));
window.__prelab = { ready: true, level };

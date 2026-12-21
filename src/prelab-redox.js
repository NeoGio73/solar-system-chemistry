// The lesson 3 pre-lab (redox/prelab/index.html), laid out like lesson 2's: a masthead with the way into the
// simulation, numbered sections, an oxidation-number checker, the numbered procedure, and self-check questions
// that are not graded and save nothing. Words come from data/strings.en.json (redox.prelab), numbers and the
// checker's compounds from data/worlds.json; the formulas were made into HTML with KaTeX when the page was built.
//   ?level=organic   adds reduction potentials and free energy (never stored)
import FORMULAS from 'virtual:formulas';
import { t, val, esc, numText, keepReview } from './text.js';
import { $, section, para, quizHTML, wireQuiz, sourcesHTML } from './prelabkit.js';

const params = new URLSearchParams(location.search);
const level = params.get('level') === 'organic' ? 'organic' : 'intro';
const org = level === 'organic';
const P = (k, v) => t('redox.prelab.' + k, v);
const E = (k, v) => esc(P(k, v));
const F = (k) => FORMULAS['redox.prelab.' + k] || '';
const math = (k) => `<div class="math-block">${F(k)}</div>`;
const num = (path) => { const v = val(path); return `${numText(v)}${v.unit ? ' ' + v.unit : ''}`; };
// an oxidation number as it is printed: a sign on every non-zero value, and a true minus sign
const ox = (n) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');

// ---- masthead
document.title = P('title');
const simHref = keepReview(`../index.html${org ? '?level=organic' : ''}`);
$('eyebrow').textContent = P('eyebrow');
$('hook').textContent = P('hook');
$('dek').textContent = P(org ? 'dek_organic' : 'dek');
for (const id of ['open-top', 'open-bottom']) { $(id).textContent = P('open'); $(id).href = simHref; }
$('level-note').innerHTML = `${E('level_note', { level: t('redox.level.' + level) })} <a href="${keepReview('?' + (org ? '' : 'level=organic'))}">${E(org ? 'switch_intro' : 'switch_organic')}</a>`;

// ---- sections
let n = 0;
const out = [];
out.push(section('transfer', ++n, P('transfer.head'), para(E('transfer.p1')) + para(E('transfer.p2')) + math('transfer.f1') + para(E('transfer.p3'))));
out.push(section('rules', ++n, P('rules.head'),
  para(E('rules.p1')) + '<ol class="procedure-list">' + [1, 2, 3, 4, 5, 6].map((i) => `<li>${E('rules.l' + i)}</li>`).join('') + '</ol>'
  + para(E('rules.p2')) + math('rules.f1') + para(E('rules.p3'))));
const COMPOUNDS = val('chemistry.ox_checker').value;
out.push(section('checker', ++n, P('checker.head'),
  `<div class="explorer"><p class="explorer-help">${E('checker.help')}</p>`
  + `<div class="jumps" role="group" aria-label="${E('checker.pick')}">`
  + COMPOUNDS.map((c, i) => `<button type="button" class="jump" data-i="${i}" aria-pressed="false">${esc(c.formula)}</button>`).join('')
  + `</div><ol class="procedure-list" id="ox-steps" aria-live="polite"></ol><p class="readout" id="readout"></p></div>`));
out.push(section('agents', ++n, P('agents.head'), para(E('agents.p1')) + math('agents.f1') + para(E('agents.p2'))));
out.push(section('battery', ++n, P('battery.head'), para(E('battery.p1')) + math('battery.f1') + para(E('battery.p2'))));
out.push(section('known', ++n, P('known.head'),
  para(E('known.p1')) + '<ul class="known">'
  + [['mars', 'measured'], ['europa', 'measured'], ['delivery', 'inferred'], ['io', 'measured'], ['core', 'inferred'], ['titan', 'inferred']]
    .map(([k, kind]) => `<li><span class="tag ${kind}">${E('known.' + kind)}</span> ${E('known.' + k)}</li>`).join('') + '</ul>'));
if (org) {
  out.push(section('potential', ++n, P('potential.head'),
    para(E('potential.p1')) + para(E('potential.p2')) + math('potential.f1') + para(E('potential.p3')) + math('potential.f2') + para(E('potential.p4'))));
}
out.push(section('sim', ++n, P('sim.head'), para(E('sim.p1')) + `<ol class="procedure-list">${['s1', 's2', 's3', 's4', 's5', 's6'].map((k) => `<li>${esc(t('redox.procedure.' + k))}</li>`).join('')}</ol>`));

// ---- self-check: not graded, nothing saved. The order of the options is fixed and mixed, so the right one (a1)
// is not always first.
const QS = [['q1', [2, 1, 3, 4]], ['q2', [2, 1, 4, 3]], ['q3', [3, 1, 2, 4]], ['q4', [2, 3, 1, 4]]];
if (org) QS.push(['q5', [2, 4, 1, 3]], ['q6', [3, 1, 2, 4]]);
const eh = val('chemistry.e_h2o2'), ef = val('chemistry.e_fe3'), cell = val('worked.h2o2_fe_cell');
const QV = { eh: num('chemistry.e_h2o2'), ef: num('chemistry.e_fe3'), cell: num('worked.h2o2_fe_cell'),
  sum: `${numText({ value: eh.value + ef.value }, cell.sig)} ${cell.unit}` };
const qText = (k, v) => E(k, { ...QV, ...v });
out.push(section('check', ++n, P('check.head'), quizHTML(QS, qText) + `<p class="prose">${E('check.ready')}</p>`));

// ---- sources: every value the page uses, linked
out.push(sourcesHTML(['chemistry.ox_checker', 'mars.hematite', 'europa.h2o2_abundance', 'europa.oxidant_delivery', 'europa.sulfuric_acid', 'io.so2_share', 'io.core',
  'enceladus.hydrogen', 'titan.h2_down', 'titan.life_caution', ...(org ? ['chemistry.e_h2o2', 'chemistry.e_fe3', 'constants.faraday'] : [])], P('sources.head')));
$('sections').innerHTML = out.join('');

// ---- the oxidation-number checker: the known atoms from the rules, the sum from the charge, the last atom solved
function show(i) {
  const c = COMPOUNDS[i];
  const lines = [];
  if (!c.known.length && c.charge === 0) lines.push(P('checker.step_none', { formula: c.formula }));
  let known = 0;
  for (const k of c.known) {
    known += k.n * k.ox;
    lines.push(P('checker.step_known', { n: k.n, el: k.el, ox: ox(k.ox), rule: P('checker.rule_' + k.rule), sum: ox(k.n * k.ox) }));
  }
  if (c.known.length) {
    lines.push(P('checker.step_sum', { why: c.charge ? P('checker.charge', { q: ox(c.charge) }) : P('checker.charge0') }));
    lines.push(P('checker.step_solve', { n: c.find.n, el: c.find.el, rest: ox(c.charge - known), ox: ox(c.ox) }));
  }
  $('ox-steps').innerHTML = lines.map((s) => `<li>${esc(s)}</li>`).join('');
  $('readout').textContent = P('checker.result', { el: c.find.el, formula: c.formula, ox: ox(c.ox), world: P('checker.world.' + c.world) });
  document.querySelectorAll('.jump').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.i === String(i))));
}
document.querySelectorAll('.jump').forEach((b) => b.addEventListener('click', () => show(Number(b.dataset.i))));
show(1);

// ---- the questions
wireQuiz(QS.length, qText, (q) => E(`check.${q}.why`, QV));
window.__prelab = { ready: true, level };

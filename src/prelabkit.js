// Shared parts of the pre-lab pages (prelab/ for lesson 1, acids/prelab/ for lesson 2), laid out like the pre-labs
// of the owner's CHM1020 virtual labs: numbered sections, self-check questions that are not graded and save
// nothing, and a list of every source the page uses. No words or numbers live here.
import { t, val, esc, reviewMode, CONFIG } from './text.js';

export const $ = (id) => document.getElementById(id);

/** A numbered section: the number sits in a circle before the heading. */
export const section = (id, n, head, body) =>
  `<section id="${id}" aria-labelledby="${id}-title"><h2 id="${id}-title"><span class="step" aria-hidden="true">${n}</span>${esc(head)}</h2>${body}</section>`;
export const para = (s) => `<p class="prose">${s}</p>`;
export const mathBlock = (html) => `<div class="math-block">${html}</div>`;

/** The self-check list. qs = [[key, order of a1..a4]]; the right answer is always a1, shown in the given order.
 *  text(key) returns the words for 'check.<q>.<part>'. */
export function quizHTML(qs, text) {
  return `<p class="prose soft">${text('check.help')}</p><ol class="quiz">`
    + qs.map(([q, order], qi) => `<li class="q" data-q="${q}"><p class="q-text" id="qt${qi}">${text(`check.${q}.q`)}</p>`
      + `<div class="options" role="group" aria-labelledby="qt${qi}">`
      + order.map((i) => `<button type="button" data-right="${i === 1}">${text(`check.${q}.a${i}`)}</button>`).join('')
      + `</div><p class="feedback" aria-live="polite"></p></li>`).join('')
    + `</ol><p class="score" id="score" aria-live="polite"></p>`;
}

/** Feedback on each answer and a running score; nothing is stored. why(q) gives the explanation of a right answer. */
export function wireQuiz(total, text, why) {
  const state = {};
  document.querySelectorAll('.q').forEach((li) => {
    const fb = li.querySelector('.feedback'), q = li.dataset.q;
    li.querySelectorAll('.options button').forEach((btn) => btn.addEventListener('click', () => {
      const right = btn.dataset.right === 'true';
      state[q] = right;
      li.querySelectorAll('.options button').forEach((b) => { b.removeAttribute('data-state'); b.setAttribute('aria-pressed', String(b === btn)); });
      btn.setAttribute('data-state', right ? 'right' : 'wrong');
      fb.innerHTML = `<b class="${right ? 'right' : 'wrong'}">${text(right ? 'check.right' : 'check.wrong')}</b> ` + (right ? why(q) : text('check.try'));
      const got = Object.values(state).filter(Boolean).length;
      $('score').textContent = text('check.score', { n: got, total });
    }));
  });
}

/** Every value the page uses, linked to its source once; the author line is left out in review mode. */
export function sourcesHTML(paths, head) {
  const seen = new Set();
  const items = paths.map((p) => val(p)).filter((v) => v.source && !/^Worked out here$/.test(v.source))
    .filter((v) => { const k = v.url || v.source; if (seen.has(k)) return false; seen.add(k); return true; })
    .map((v) => `<li>${v.url ? `<a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.source)}</a>` : esc(v.source)}</li>`).join('');
  return `<section class="sources" aria-labelledby="sources-title"><h2 id="sources-title">${esc(head)}</h2><ul>${items}</ul>`
    + (reviewMode() ? '' : `<p class="soft small">${esc(t('about.made_by', { author: CONFIG.author, affiliation: CONFIG.affiliation }))}</p>`) + '</section>';
}

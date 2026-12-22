// The landing page (index.html at the top of the site): a card for each lesson with its chemistry, worlds and
// levels, links to the lesson and its pre-lab, then notes for teachers and about the tool. Words come from
// data/strings.en.json (home), the author's name from data/config.json (hidden with ?review=1).
// Lesson 1 used to live at the top of the site: an old link to it (with ?world=, ?tier= or ?sound=) is sent on
// to salt/, where it lives now. ?review=1 alone stays here, and every lesson link keeps it.
import { t, esc, reviewMode, keepReview, CONFIG } from './text.js';

const OLD = ['world', 'tier', 'sound'];
const q = new URLSearchParams(location.search);
if (OLD.some((k) => q.has(k)) && !q.has('home')) location.replace('salt/index.html' + location.search);

const H = (k, v) => t('home.' + k, v);
const $ = (id) => document.getElementById(id);
const LESSONS = [
  { k: 'l1', dir: 'salt', pic: 'images/home-salt.jpg' },
  { k: 'l2', dir: 'acids', pic: 'images/home-acids.jpg' },
  { k: 'l3', dir: 'redox', pic: 'images/home-redox.jpg' },
  { k: 'l4', dir: 'light', pic: 'images/home-light.jpg' },
];

document.title = `${CONFIG.title} · ${CONFIG.subtitle}`;
$('home-eyebrow').textContent = H('eyebrow');
$('home-title').textContent = CONFIG.title;
$('home-sub').textContent = CONFIG.subtitle;
$('home-lead').textContent = H('lead');
$('lessons-head').textContent = H('lessons_head');
$('lessons').innerHTML = LESSONS.map((L, i) => `<article class="lesson-card" aria-labelledby="lt-${L.k}">
  <a href="${keepReview(L.dir + '/index.html')}" tabindex="-1" aria-hidden="true"><img src="${L.pic}" alt="" loading="lazy"></a>
  <div class="body">
    <div class="eyebrow accent">${esc(H('lesson', { n: i + 1 }))}</div>
    <h3 id="lt-${L.k}">${esc(H(L.k + '.title'))}</h3>
    <dl>
      <dt>${esc(H('topics'))}</dt><dd>${esc(H(L.k + '.topics'))}</dd>
      <dt>${esc(H('worlds'))}</dt><dd>${esc(H(L.k + '.worlds'))}</dd>
      <dt>${esc(H('levels'))}</dt><dd>${esc(H(L.k + '.levels'))}</dd>
    </dl>
    <div class="actions">
      <a class="btn primary" href="${keepReview(L.dir + '/index.html')}">${esc(H('open'))}<span class="sr-only"> · ${esc(H(L.k + '.title'))}</span></a>
      <a class="btn" href="${keepReview(L.dir + '/prelab/index.html')}">${esc(H('prelab'))}<span class="sr-only"> · ${esc(H(L.k + '.title'))}</span></a>
    </div>
  </div>
</article>`).join('');
// the pictures are screenshots of each lesson; their words go on the image itself for screen readers
document.querySelectorAll('.lesson-card img').forEach((img, i) => { img.alt = H('pic_alt.' + LESSONS[i].k); img.parentElement.removeAttribute('aria-hidden'); });
$('teachers-head').textContent = H('teachers_head');
$('teachers').innerHTML = Object.values(t('home.teachers')).map((s) => `<li>${esc(s)}</li>`).join('');
$('about-head').textContent = H('about_head');
const rev = reviewMode();
$('about').innerHTML = [
  H('not_to_scale'),
  rev ? t('about.made_by_review') : t('about.made_by', { author: CONFIG.author, affiliation: CONFIG.affiliation }),
  t('about.ai'),
  t('about.licence'),
].map((s) => `<p>${esc(s)}</p>`).join('')
  + `<p><a href="${esc(CONFIG.repository)}/blob/main/THIRD-PARTY-NOTICES.md" target="_blank" rel="noopener">${esc(H('credits'))}</a>`
  + (rev ? '' : ` · <a href="${esc(CONFIG.repository)}" target="_blank" rel="noopener">${esc(H('code'))}</a> · <a href="${esc(CONFIG.orcid)}" target="_blank" rel="noopener">ORCID</a>`) + '</p>'
  // the archived release (Zenodo); hidden in review mode, since the record names the author
  + (rev || !CONFIG.doi ? '' : `<p><a href="https://doi.org/${esc(CONFIG.doi)}" target="_blank" rel="noopener">${esc(H('cite', { doi: CONFIG.doi }))}</a></p>`);
window.__home = { ready: true };

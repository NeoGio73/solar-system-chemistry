"""Opens the tool in headless Chrome and takes screenshots of each view; fails on console errors, three.js
warnings, and labels or buttons that are clipped or overlap at phone and tablet sizes.
Usage: python3 test/browser.py [file|http] [outdir]   (or: npm test)
Needs Python Playwright and a Chrome or Chromium (see CHROME below); WebGL runs in software (SwiftShader), so
frame rates are low here."""
import sys, os, subprocess, time, pathlib, re, json, tempfile
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
mode = sys.argv[1] if len(sys.argv) > 1 else 'file'
out = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else pathlib.Path(tempfile.gettempdir()) / 'ssc-shots'); out.mkdir(parents=True, exist_ok=True)
# the author's surname, read from the config, for the review-mode checks
SURNAME = json.loads((ROOT / 'data' / 'config.json').read_text(encoding='utf-8'))['author'].split()[-1]

server = None
if mode == 'http':
    server = subprocess.Popen([sys.executable, '-m', 'http.server', '8765', '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    base = 'http://127.0.0.1:8765/salt/index.html'
    base2 = 'http://127.0.0.1:8765/acids/index.html'
else:
    base = (ROOT / 'salt' / 'index.html').as_uri()
    base2 = (ROOT / 'acids' / 'index.html').as_uri()

problems = []
with sync_playwright() as p:
    # Chrome: $CHROME if set, else the system Chrome on Linux, else Playwright's own Chromium (any platform;
    # install it once with `python3 -m playwright install chromium`)
    exe = os.environ.get('CHROME') or ('/usr/bin/google-chrome' if os.path.exists('/usr/bin/google-chrome') else None)
    b = p.chromium.launch(executable_path=exe, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'])
    pg = b.new_page(viewport={'width': 1400, 'height': 850})
    def on_console(m):
        txt = m.text
        if m.type in ('error', 'warning') or 'THREE' in txt:
            if 'GPU stall' in txt or 'Automatic fallback to software WebGL' in txt: return
            problems.append(f'{m.type}: {txt}')
    pg.on('console', on_console)
    pg.on('pageerror', lambda e: problems.append(f'pageerror: {e}'))

    def go(q, wait=2500, world=True):
        pg.goto(base + q)
        pg.wait_for_function('window.__ssc && window.__ssc.ready', timeout=60000)
        pg.wait_for_timeout(wait)
        if world and not pg.evaluate('window.__ssc.realMaps'): problems.append(f'{q}: the NASA/USGS maps did not load')

    def zoom_check(w, n_evidence, shot, name=None):
        # a close-up: a button on the cut face flies in and opens the box; closing flies back
        hs = pg.locator('button.hotspot:visible', has_text=name) if name else pg.locator('button.hotspot:visible')
        if hs.count() > 1: hs = hs.first
        if not hs.is_visible(): problems.append(f'{w}: no close-up button on the cut face'); return
        hs.click()
        dz = pg.locator('#dlg-zoom')
        try: dz.wait_for(state='visible', timeout=6000)
        except Exception: problems.append(f'{w}: the close-up did not open'); return
        pg.wait_for_timeout(600)
        if not dz.locator('canvas').count(): problems.append(f'{w} close-up: no picture')
        if dz.locator('.katex-error').count(): problems.append(f'{w} close-up: a formula did not render')
        if dz.locator('.ev-tag').count() != n_evidence: problems.append(f'{w} close-up: evidence list incomplete')
        if '{' in dz.inner_text() or '[[' in dz.inner_text(): problems.append(f'{w} close-up: an unfilled placeholder')
        dz.screenshot(path=str(out / f'{shot}.png'))
        pg.evaluate("document.getElementById('zoom-body').scrollTop = 1e6"); pg.wait_for_timeout(200)
        dz.screenshot(path=str(out / f'{shot}-end.png'))
        pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
        if dz.is_visible(): problems.append(f'{w} close-up: Escape did not close it')
        try: hs.wait_for(state='visible', timeout=6000)
        except Exception: problems.append(f'{w} close-up: the button did not come back after closing')

    go('?tier=low', world=False)
    pg.wait_for_timeout(2500)
    pg.screenshot(path=str(out / '1-start.png'))
    for tier in ['low', 'high', 'ultra']:
        go(f'?tier={tier}&world=enceladus', 3000)
        pg.screenshot(path=str(out / f'2-enceladus-{tier}.png'))
    pg.get_by_role('button', name='Cutaway').click(); pg.wait_for_timeout(800)
    pg.screenshot(path=str(out / '3-enceladus-cut.png'))
    if pg.locator('button.hotspot:visible').count() != 2: problems.append('enceladus: expected two close-up buttons')
    zoom_check('enceladus', 6, '3b-seafloor-closeup', 'Seafloor')
    zoom_check('enceladus spray', 8, '3c-spray-closeup', 'spray starts')
    pg.get_by_role('tab', name='Samples').click()
    for _ in range(4): pg.get_by_role('button', name='Sample near the vents').click()
    for _ in range(3): pg.get_by_role('button', name='Sample in the E ring').click()
    pg.wait_for_timeout(300)
    pg.screenshot(path=str(out / '4-enceladus-samples.png'))
    go('?tier=high&world=europa', 3000)
    pg.screenshot(path=str(out / '5-europa.png'))
    pg.get_by_role('button', name='Cutaway').click(); pg.wait_for_timeout(800)
    pg.screenshot(path=str(out / '5b-europa-cut-ocean.png'))
    zoom_check('europa', 8, '5c-europa-ice-closeup')
    pg.get_by_role('button', name='Cutaway').click(); pg.wait_for_timeout(300)
    pg.get_by_role('tab', name='Try it').click()
    pg.locator('#tab-samples').get_by_role('radio', name='Solid ice only').click()
    pg.get_by_role('button', name='Salt water (NaCl)').click()
    pg.wait_for_timeout(1200)
    pg.screenshot(path=str(out / '6-europa-ice.png'))
    pg.get_by_role('button', name='Cutaway').click(); pg.wait_for_timeout(800)
    pg.screenshot(path=str(out / '7-europa-cut.png'))
    if pg.locator('button.hotspot:visible').count(): problems.append('europa: ice-ocean button shown with no ocean')
    pg.get_by_role('button', name='About', exact=True).click(); pg.wait_for_timeout(300)
    pg.screenshot(path=str(out / '8-about.png'))
    pg.keyboard.press('Escape')
    # sound: off at the start; the toggle starts the mood sound; Listen plays the recording (if built)
    for w in ['enceladus', 'europa']:
        go(f'?tier=low&world={w}', 800)
        snd = pg.locator('#view-controls button', has_text='Sound')
        if snd.get_attribute('aria-pressed') != 'false': problems.append(f'{w}: sound is on at the start')
        snd.click(); pg.wait_for_timeout(1200)
        if snd.get_attribute('aria-pressed') != 'true': problems.append(f'{w}: the Sound button did not turn on')
        pg.locator('#tab-data .listen-btn').click(); pg.wait_for_timeout(1500)
        st = pg.locator('#tab-data .card.listen [role=status]').inner_text()
        built = (ROOT / 'sounds' / 'sounds.js').exists()
        if built and 'Playing' not in st: problems.append(f'{w}: the recording did not start ({st!r})')
        if not built and 'missing' not in st: problems.append(f'{w}: no message for the missing recording')
        snd.click(); pg.wait_for_timeout(300)
    # every "About this value" box in both worlds: opens, has a picture or working, and its formulas rendered
    for w in ['enceladus', 'europa']:
        go(f'?tier=low&world={w}', 800)
        btns = pg.locator('#tab-data button.src')
        for i in range(btns.count()):
            btns.nth(i).click(); pg.wait_for_timeout(250)
            body = pg.locator('#source-body')
            if body.locator('.katex-error').count(): problems.append(f'{w} box {i + 1}: a formula did not render')
            if not body.locator('.ex-head').count(): problems.append(f'{w} box {i + 1}: no explanation beyond the source')
            if i == 0: pg.locator('#dlg-source').screenshot(path=str(out / f'8b-{w}-value.png'))
            pg.keyboard.press('Escape'); pg.wait_for_timeout(150)
    go('?review=1&tier=low&world=europa', 1500)
    pg.get_by_role('button', name='About', exact=True).click()
    if SURNAME in pg.locator('#about-body').inner_text(): problems.append('review mode shows the author name')
    pg.keyboard.press('Escape')
    # phone and tablet layouts: no 3D label or close-up button may stick out of the view or overlap another
    # label, button or the corner text, with the cutaway off and on, in both worlds
    LAYOUT = """() => {
      const vp = document.getElementById('viewport').getBoundingClientRect(), out = [];
      const shown = (e) => e.offsetParent !== null && getComputedStyle(e).display !== 'none' && !e.hidden && e.textContent.trim();
      const box = (e) => { const r = e.getBoundingClientRect(); return { t: e.textContent.trim().slice(0, 30), hud: e.classList.contains('hud'), x: r.left, y: r.top, r: r.right, b: r.bottom }; };
      const items = [...document.querySelectorAll('.lbl, button.hotspot, .viewport .hud')].filter(shown).map(box);
      for (const a of items) if (!a.hud && (a.x < vp.left - 0.5 || a.r > vp.right + 0.5 || a.y < vp.top - 0.5 || a.b > vp.bottom + 0.5)) out.push('clipped: ' + a.t);
      for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
        const a = items[i], c = items[j];
        if (a.hud && c.hud) continue;
        if (Math.min(a.r, c.r) - Math.max(a.x, c.x) > 0.5 && Math.min(a.b, c.b) - Math.max(a.y, c.y) > 0.5) out.push(`overlap: "${a.t}" / "${c.t}"`);
      }
      return out;
    }"""
    for (vw, vh, size) in [(375, 812, 'phone-small'), (390, 844, 'phone'), (769, 1024, 'tablet')]:
        pg.set_viewport_size({'width': vw, 'height': vh})
        for w in ['enceladus', 'europa']:
            go(f'?tier=low&world={w}', 1500)
            for cut in (False, True):
                if cut: pg.get_by_role('button', name='Cutaway').click(); pg.wait_for_timeout(700)
                for msg in pg.evaluate(LAYOUT): problems.append(f'{size} {w}{" cutaway" if cut else ""}: {msg}')
            pg.screenshot(path=str(out / f'9-{size}-{w}.png'))

    # ---------------- lesson 2, Acid Clouds and Alkaline Oceans (acids/index.html)
    pg.set_viewport_size({'width': 1400, 'height': 850})
    def go2(q, wait=1500, world=True):
        pg.goto(base2 + q)
        pg.wait_for_function('window.__ssc && window.__ssc.ready', timeout=60000)
        pg.wait_for_timeout(wait)
        if world and not pg.evaluate('window.__ssc.realMaps'): problems.append(f'lesson 2 {q}: the NASA/USGS maps did not load')
    def unfilled(where, sel):
        txt = pg.locator(sel).inner_text()
        if '{' in txt or '[[' in txt or 'acids.' in txt or 'NaN' in txt: problems.append(f'lesson 2 {where}: an unfilled placeholder, a missing text or NaN')
    go2('?tier=low', world=False)
    pg.screenshot(path=str(out / 'L2-1-start.png'))
    pg.get_by_role('button', name='Venus Clouds of sulfuric acid').click(); pg.wait_for_timeout(1500)
    for w in ['venus', 'mars', 'earth', 'enceladus']:
        pg.evaluate(f"window.__ssc.enterWorld('{w}')"); pg.wait_for_timeout(1500)
        if not pg.evaluate('window.__ssc.realMaps'): problems.append(f'lesson 2 {w}: the maps did not load')
        if w == 'venus':
            pg.get_by_role('button', name='Cutaway').click(); pg.wait_for_timeout(800)
            if pg.locator('.lbl:visible').count() < 3: problems.append('lesson 2 venus: the cutaway labels are missing')
            pg.get_by_role('button', name='True thickness').click(); pg.wait_for_timeout(1800)
            pg.get_by_role('button', name='True thickness').click(); pg.wait_for_timeout(1800)
            pg.locator('#tab-data button.src').first.click(); pg.wait_for_timeout(250); pg.keyboard.press('Escape')
        pg.screenshot(path=str(out / f'L2-2-{w}.png'))
        unfilled(w, '#tab-data')
        btns = pg.locator('#tab-data button.src')
        for i in range(btns.count()):
            btns.nth(i).click(); pg.wait_for_timeout(200)
            if pg.locator('#source-body .katex-error').count(): problems.append(f'lesson 2 {w} box {i + 1}: a formula did not render')
            # a sourced value links to its source; a worked one says it was worked out here
            if not pg.locator('#source-body a').count() and 'Worked out here' not in pg.locator('#source-body').inner_text():
                problems.append(f'lesson 2 {w} box {i + 1}: no link to the source')
            pg.keyboard.press('Escape'); pg.wait_for_timeout(120)
    pg.get_by_role('tab', name='pH ladder').click(); pg.wait_for_timeout(300)
    if not pg.locator('#tab-ladder svg.ladder[aria-label]').count(): problems.append('lesson 2: no pH ladder')
    unfilled('ladder', '#tab-ladder')
    pg.locator('#tab-ladder').screenshot(path=str(out / 'L2-3-ladder.png'))
    pg.get_by_role('tab', name='Procedure').click(); pg.wait_for_timeout(300)
    if pg.locator('#tab-procedure .step.done').count() != 6: problems.append(f'lesson 2: {pg.locator("#tab-procedure .step.done").count()} of 6 steps marked done after doing all six')
    unfilled('procedure', '#tab-procedure')
    pg.locator('#tab-procedure').screenshot(path=str(out / 'L2-4-procedure.png'))
    # the droplet close-up: its button sits on the cut face, it opens, both droplets switch, formulas render
    go2('?tier=low&world=venus')
    pg.get_by_role('button', name='Cutaway').click(); pg.wait_for_timeout(1200)
    hs = pg.locator('.hotspot:visible')
    if not hs.count(): problems.append('lesson 2 venus: no close-up button on the cut face')
    else:
        hs.first.click(); pg.wait_for_selector('#dlg-zoom[open]', timeout=8000); pg.wait_for_timeout(600)
        unfilled('droplet close-up', '#dlg-zoom')
        if pg.locator('#dlg-zoom .katex-error').count(): problems.append('lesson 2 droplet close-up: a formula did not render')
        up = pg.inner_text('#zoom-readout')
        pg.locator('#zoom-body [data-mix=base]').click(); pg.wait_for_timeout(300)
        if pg.inner_text('#zoom-readout') == up or '98' not in pg.inner_text('#zoom-readout'): problems.append('lesson 2 droplet close-up: the cloud-base droplet did not switch')
        pg.locator('#dlg-zoom').screenshot(path=str(out / 'L2-6-droplet.png'))
        pg.locator('#zoom-body [data-mix=upper]').click(); pg.wait_for_timeout(200)
        pg.locator('.zoom-stage').screenshot(path=str(out / 'L2-6-droplet-upper.png'))
        pg.keyboard.press('Escape'); pg.wait_for_timeout(1500)
        if pg.locator('#dlg-zoom[open]').count(): problems.append('lesson 2 droplet close-up: Escape did not close it')
    # True thickness: opens the cutaway, shrinks the air and clouds to a rim, hides the droplet button; and back
    go2('?tier=low&world=venus')
    pg.get_by_role('button', name='True thickness').click(); pg.wait_for_timeout(2200)
    if not pg.evaluate('window.__ssc.trueScale'): problems.append('lesson 2 venus: True thickness did not shrink the air')
    if pg.get_attribute('[data-view=cut]', 'aria-pressed') != 'true': problems.append('lesson 2 venus: True thickness did not open the cutaway')
    if not pg.locator('.lbl:visible', has_text='to scale').count(): problems.append('lesson 2 venus: no label for the thin rim')
    if pg.locator('.hotspot:visible').count(): problems.append('lesson 2 venus: the droplet button shows on the thin rim')
    if 'True thickness is on' not in pg.evaluate("document.getElementById('describe').textContent"):
        problems.append('lesson 2 venus: the Text view does not describe the true thickness')
    pg.screenshot(path=str(out / 'L2-7-true-thickness.png'))
    pg.get_by_role('button', name='True thickness').click(); pg.wait_for_timeout(2200)
    if pg.evaluate('window.__ssc.trueScale') or not pg.locator('.hotspot:visible').count(): problems.append('lesson 2 venus: True thickness did not go back to the drawn view')
    card = pg.locator('#tab-data .card', has_text='How deep is the air?')
    if not card.count(): problems.append('lesson 2 venus: no card on how deep the air is')
    else:
        card.locator('button.src').click(); pg.wait_for_timeout(300)
        if not pg.locator('#source-body svg.pic').count(): problems.append('lesson 2 venus: the air-depth box has no picture')
        if pg.locator('#source-body .katex').count() < 4: problems.append('lesson 2 venus: the air-depth box is missing its working')
        pg.locator('#source-body details').first.evaluate('d => d.open = true')
        pg.locator('#dlg-source').screenshot(path=str(out / 'L2-8-air-depth-box.png'))
        pg.keyboard.press('Escape')
    go2('?tier=low&world=venus&level=organic')
    if not pg.locator('#tab-data .card', has_text='Hammett').count(): problems.append('lesson 2 organic: no Hammett acidity card')
    unfilled('organic venus', '#tab-data')
    go2('?review=1&tier=low&world=mars')
    pg.get_by_role('button', name='About', exact=True).click()
    if SURNAME in pg.locator('#about-body').inner_text(): problems.append('lesson 2 review mode shows the author name')
    unfilled('about', '#about-body')
    pg.keyboard.press('Escape')
    for (vw, vh, size) in [(375, 812, 'phone-small'), (390, 844, 'phone'), (769, 1024, 'tablet')]:
        pg.set_viewport_size({'width': vw, 'height': vh})
        for w in ['venus', 'mars', 'earth', 'enceladus']:
            go2(f'?tier=low&world={w}', 1200)
            for cut in ((False, True) if w in ('venus', 'enceladus') else (False,)):
                if cut: pg.get_by_role('button', name='Cutaway').click(); pg.wait_for_timeout(700)
                for msg in pg.evaluate(LAYOUT): problems.append(f'lesson 2 {size} {w}{" cutaway" if cut else ""}: {msg}')
            pg.screenshot(path=str(out / f'L2-9-{size}-{w}.png'))
    # the lesson 2 pre-lab, at both levels: text filled, formulas drawn, every question answers back
    pg.set_viewport_size({'width': 1100, 'height': 900})
    pre = (base2.rsplit('/', 1)[0] + '/prelab/index.html')
    for lv, nq in (('', 4), ('?level=organic', 6)):
        pg.goto(pre + lv)
        pg.wait_for_function('window.__prelab && window.__prelab.ready', timeout=20000)
        txt = pg.inner_text('body')
        if '{' in txt or '[[' in txt or 'acids.' in txt: problems.append(f'pre-lab {lv or "intro"}: an unfilled placeholder or a missing text')
        if pg.locator('.katex-error').count(): problems.append(f'pre-lab {lv or "intro"}: a formula did not render')
        if pg.locator('.math-block:empty').count(): problems.append(f'pre-lab {lv or "intro"}: a formula is missing from the page')
        if pg.locator('.q').count() != nq: problems.append(f'pre-lab {lv or "intro"}: expected {nq} questions')
        for q in pg.locator('.q').all():
            q.locator('.options button[data-right=true]').click()
        if pg.locator('.feedback b.right').count() != nq: problems.append(f'pre-lab {lv or "intro"}: not every right answer was marked right')
        pg.locator('.jump').first.click()
        if 'M' not in pg.inner_text('#readout'): problems.append('pre-lab: the scale explorer readout is empty')
        pg.screenshot(path=str(out / f'L2-5-prelab{lv.replace("?", "-").replace("=", "-")}.png'), full_page=True)
    # the lesson 1 pre-lab, a page of its own: text filled, formulas drawn, the tester and every question answer back
    pre1 = base2.rsplit('/', 2)[0] + '/salt/prelab/index.html'
    for vw in (1100, 390):
        pg.set_viewport_size({'width': vw, 'height': 900})
        pg.goto(pre1)
        pg.wait_for_function('window.__prelab && window.__prelab.ready', timeout=20000)
        txt = pg.inner_text('body')
        if '{' in txt or '[[' in txt or 'prelab.' in txt or 'explain.' in txt: problems.append('lesson 1 pre-lab: an unfilled placeholder or a missing text')
        if pg.locator('.katex-error').count(): problems.append('lesson 1 pre-lab: a formula did not render')
        if pg.locator('.math-block:empty').count(): problems.append('lesson 1 pre-lab: a formula is missing from the page')
        if pg.locator('.math-block .katex').count() < 9: problems.append('lesson 1 pre-lab: a formula is missing')
        if pg.locator('.q').count() != 6: problems.append('lesson 1 pre-lab: expected 6 questions')
        for q in pg.locator('.q').all():
            q.locator('.options button[data-right=true]').click()
        if pg.locator('.feedback b.right').count() != 6: problems.append('lesson 1 pre-lab: not every right answer was marked right')
        pg.locator('.sample[data-sample=salt]').click()
        if 'lit' not in pg.inner_text('#tester-readout') or not pg.locator('#bulb.lit').count(): problems.append('lesson 1 pre-lab: salt water did not light the bulb')
        pg.locator('.sample[data-sample=ice]').click()
        if 'dark' not in pg.inner_text('#tester-readout'): problems.append('lesson 1 pre-lab: ice lit the bulb')
        wide = pg.evaluate('document.documentElement.scrollWidth > window.innerWidth + 1')
        if wide: problems.append(f'lesson 1 pre-lab at {vw} px: the page scrolls sideways')
        pg.screenshot(path=str(out / f'L1-prelab-{vw}.png'), full_page=True)

    # ---------------- the landing page (index.html at the top), and old lesson 1 addresses forwarding to salt/
    top = base2.rsplit('/', 2)[0]
    for vw, vh in ((1400, 900), (390, 844)):
        pg.set_viewport_size({'width': vw, 'height': vh})
        pg.goto(top + '/index.html')
        pg.wait_for_function('window.__home && window.__home.ready', timeout=20000)
        txt = pg.inner_text('body')
        if '{' in txt or re.search(r'\bhome\.[a-z_]+', txt) or 'undefined' in txt: problems.append(f'landing page at {vw} px: an unfilled placeholder or a missing text')
        if pg.locator('.lesson-card').count() != 4: problems.append('landing page: expected four lesson cards')
        if pg.evaluate("[...document.images].some(i => !i.complete || !i.naturalWidth)"): problems.append('landing page: a lesson picture did not load')
        if pg.evaluate('document.documentElement.scrollWidth > window.innerWidth + 1'): problems.append(f'landing page at {vw} px: the page scrolls sideways')
        pg.screenshot(path=str(out / f'L0-home-{vw}.png'), full_page=True)
    for a in pg.locator('.lesson-card a.btn').all():
        href = a.get_attribute('href')
        r = pg.request.get(top + '/' + href) if top.startswith('http') else None
        if r is not None and r.status != 200: problems.append(f'landing page: link {href} gives {r.status}')
        if r is None and not (ROOT / href).exists(): problems.append(f'landing page: link {href} has no file')
    pg.goto(top + '/index.html?world=europa&tier=low')
    pg.wait_for_function('window.__ssc && window.__ssc.ready', timeout=60000)
    if '/salt/index.html' not in pg.url or 'world=europa' not in pg.url: problems.append(f'an old lesson 1 address did not forward to salt/ with its options: {pg.url}')
    pg.goto(top + '/index.html?review=1')
    pg.wait_for_function('window.__home && window.__home.ready', timeout=20000)
    if '/salt/' in pg.url: problems.append('the landing page with ?review=1 jumped to lesson 1')
    if SURNAME in pg.inner_text('body'): problems.append('the landing page in review mode shows the author name')
    hrefs = pg.eval_on_selector_all('.lesson-card a', 'as => as.map(a => a.getAttribute("href"))')
    if not hrefs or not all('review=1' in h for h in hrefs): problems.append(f'landing page links drop ?review=1: {hrefs}')
    pg.goto(top + '/prelab/index.html')
    pg.wait_for_function('window.__prelab && window.__prelab.ready', timeout=20000)
    if '/salt/prelab/' not in pg.url: problems.append('the old lesson 1 pre-lab address did not forward to salt/prelab/')
    pg.set_viewport_size({'width': 1400, 'height': 850})
    # ---------------- lesson 3, Rust, Peroxide and Hydrogen (redox/index.html)
    base3 = base2.rsplit('/', 2)[0] + '/redox/index.html'
    pg.set_viewport_size({'width': 1400, 'height': 850})
    def go3(q, wait=1500, world=True):
        pg.goto(base3 + q)
        pg.wait_for_function('window.__ssc && window.__ssc.ready', timeout=60000)
        pg.wait_for_timeout(wait)
        if world and not pg.evaluate('window.__ssc.realMaps'): problems.append(f'lesson 3 {q}: the NASA/USGS maps did not load')
    def unfilled3(where, sel):
        txt = pg.locator(sel).inner_text()
        if '{' in txt or '[[' in txt or 'redox.' in txt or 'explain.' in txt or 'NaN' in txt: problems.append(f'lesson 3 {where}: an unfilled placeholder, a missing text or NaN')
    # every tier draws every world without three.js warnings (the console handler collects them)
    for tier in ('ultra', 'high', 'medium'):
        for w in ('io', 'titan'):
            go3(f'?tier={tier}&world={w}', 1200)
    go3('?tier=low', world=False)
    pg.screenshot(path=str(out / 'L3-1-start.png'))
    if not pg.inner_text('#start-prelab') or 'prelab/index.html' not in (pg.get_attribute('#start-prelab', 'href') or ''): problems.append('lesson 3: no link to the pre-lab on the start screen')
    pg.locator('#start-worlds button[data-world=mars]').click(); pg.wait_for_timeout(1500)
    for lv in ('intro', 'organic'):
        for w in ('mars', 'europa', 'io', 'titan'):
            go3(f'?tier=low&world={w}' + ('&level=organic' if lv == 'organic' else ''), 1200)
            unfilled3(f'{lv} {w}', '#tab-data')
            btns = pg.locator('#tab-data button.src')
            for i in range(btns.count()):
                btns.nth(i).click(); pg.wait_for_timeout(200)
                body = pg.locator('#source-body')
                if body.locator('.katex-error').count(): problems.append(f'lesson 3 {lv} {w} box {i + 1}: a formula did not render')
                if not body.locator('svg.pic').count(): problems.append(f'lesson 3 {lv} {w} box {i + 1}: no picture')
                if not body.locator('.katex').count() and w != 'titan': problems.append(f'lesson 3 {lv} {w} box {i + 1}: no working')
                if not body.locator('a').count() and 'Worked out here' not in body.inner_text(): problems.append(f'lesson 3 {lv} {w} box {i + 1}: no link to the source')
                unfilled3(f'{lv} {w} box {i + 1}', '#source-body')
                pg.keyboard.press('Escape'); pg.wait_for_timeout(120)
            if lv == 'intro': pg.screenshot(path=str(out / f'L3-2-{w}.png'))
        pg.get_by_role('tab', name='Redox ladder').click(); pg.wait_for_timeout(300)
        if not pg.locator('#tab-ladder svg[aria-label]').count(): problems.append(f'lesson 3 {lv}: no redox ladder')
        unfilled3(f'{lv} ladder', '#tab-ladder')
        pg.locator('#tab-ladder').screenshot(path=str(out / f'L3-3-ladder-{lv}.png'))
    # the procedure: each of the six steps, done in turn, turns its number green
    go3('?tier=low&world=mars')
    hs = pg.locator('.hotspot:visible')
    if not hs.count(): problems.append('lesson 3 mars: no close-up button at the Phoenix site')
    else:
        hs.first.evaluate('b => b.click()'); pg.wait_for_selector('#dlg-zoom[open]', timeout=8000); pg.wait_for_timeout(800)
        unfilled3('grain close-up', '#dlg-zoom')
        if pg.locator('#dlg-zoom .ev-tag').count() != 7: problems.append('lesson 3 grain close-up: evidence list incomplete')
        wet = pg.inner_text('#zoom-body [data-water=true]')
        pg.locator('#zoom-body [data-water=true]').click(); pg.wait_for_timeout(400)
        if not pg.inner_text('#zoom-readout').startswith(wet): problems.append('lesson 3 grain close-up: the water switch did not change the readout')
        pg.locator('#dlg-zoom').screenshot(path=str(out / 'L3-4-grain.png'))
        pg.keyboard.press('Escape'); pg.wait_for_timeout(1500)
    pg.locator('#tab-data .card', has_text='Perchlorate').locator('button.src').click(); pg.wait_for_timeout(200); pg.keyboard.press('Escape')
    pg.evaluate("window.__ssc.enterWorld('europa')"); pg.wait_for_timeout(1500)
    hs = pg.locator('.hotspot:visible')
    if not hs.count(): problems.append('lesson 3 europa: no close-up button on the surface')
    else:
        hs.first.evaluate('b => b.click()'); pg.wait_for_selector('#dlg-zoom[open]', timeout=8000); pg.wait_for_timeout(800)
        unfilled3('ice close-up', '#dlg-zoom')
        if pg.locator('#dlg-zoom .katex-error').count(): problems.append('lesson 3 ice close-up: a formula did not render')
        if pg.locator('#dlg-zoom .ev-tag').count() != 6: problems.append('lesson 3 ice close-up: evidence list incomplete')
        before = pg.inner_text('#zoom-readout')
        pg.locator('#zoom-body [data-co2=true]').click(); pg.wait_for_timeout(400)
        on = pg.inner_text('#zoom-body [data-co2=true]')
        if pg.inner_text('#zoom-readout') == before or not pg.inner_text('#zoom-readout').startswith(on): problems.append('lesson 3 ice close-up: the CO₂ switch did not change the readout')
        pg.locator('#dlg-zoom').screenshot(path=str(out / 'L3-4-ice.png'))
        pg.keyboard.press('Escape'); pg.wait_for_timeout(1500)
        if pg.locator('#dlg-zoom[open]').count(): problems.append('lesson 3 ice close-up: Escape did not close it')
    pg.locator('#tab-data .card', has_text='Ganymede').locator('button.src').click(); pg.wait_for_timeout(200); pg.keyboard.press('Escape')
    pg.evaluate("window.__ssc.enterWorld('io')"); pg.wait_for_timeout(1500)
    hs = pg.locator('.hotspot:visible')
    if not hs.count(): problems.append('lesson 3 io: no close-up button on the plume')
    else:
        hs.first.evaluate('b => b.click()'); pg.wait_for_selector('#dlg-zoom[open]', timeout=8000); pg.wait_for_timeout(800)
        unfilled3('vent close-up', '#dlg-zoom')
        if pg.locator('#dlg-zoom .ev-tag').count() != 7: problems.append('lesson 3 vent close-up: evidence list incomplete')
        for k, ox in (('so2', '+4'), ('so', '+2'), ('s2', '0')):
            pg.locator(f'#zoom-body [data-pick={k}]').click(); pg.wait_for_timeout(250)
            if f'sulfur at {ox}' not in pg.inner_text('#zoom-readout'): problems.append(f'lesson 3 vent close-up: wrong oxidation number for {k}')
        unfilled3('vent close-up readout', '#zoom-readout')
        pg.locator('#dlg-zoom').screenshot(path=str(out / 'L3-4-vent.png'))
        pg.keyboard.press('Escape'); pg.wait_for_timeout(1500)
    pg.get_by_role('button', name='Cutaway').click(); pg.wait_for_timeout(1000)
    pg.get_by_role('button', name='Plume').click(); pg.wait_for_timeout(500)
    pg.screenshot(path=str(out / 'L3-5-io-cut.png'))
    pg.evaluate("window.__ssc.enterWorld('titan')"); pg.wait_for_timeout(1500)
    pg.get_by_role('button', name='Haze').click(); pg.wait_for_timeout(1500)
    if 'haze' not in pg.evaluate("document.getElementById('describe').textContent").lower(): problems.append('lesson 3 titan: the Text view does not mention the haze')
    pg.screenshot(path=str(out / 'L3-6-titan-nohaze.png'))
    pg.get_by_role('tab', name='Redox ladder').click(); pg.wait_for_timeout(300)
    pg.get_by_role('tab', name='Procedure').click(); pg.wait_for_timeout(300)
    if pg.locator('#tab-procedure .step.done').count() != 6: problems.append(f'lesson 3: {pg.locator("#tab-procedure .step.done").count()} of 6 steps marked done after doing all six')
    unfilled3('procedure', '#tab-procedure')
    pg.locator('#tab-procedure').screenshot(path=str(out / 'L3-7-procedure.png'))
    go3('?review=1&tier=low&world=titan')
    pg.get_by_role('button', name='About', exact=True).click()
    if SURNAME in pg.locator('#about-body').inner_text(): problems.append('lesson 3 review mode shows the author name')
    unfilled3('about', '#about-body')
    pg.keyboard.press('Escape')
    for (vw, vh, size) in [(375, 812, 'phone-small'), (390, 844, 'phone'), (769, 1024, 'tablet')]:
        pg.set_viewport_size({'width': vw, 'height': vh})
        for w in ('mars', 'europa', 'io', 'titan'):
            go3(f'?tier=low&world={w}', 1200)
            for cut in ((False, True) if w in ('europa', 'io') else (False,)):
                if cut: pg.get_by_role('button', name='Cutaway').click(); pg.wait_for_timeout(700)
                for msg in pg.evaluate(LAYOUT): problems.append(f'lesson 3 {size} {w}{" cutaway" if cut else ""}: {msg}')
            pg.screenshot(path=str(out / f'L3-8-{size}-{w}.png'))
    # the lesson 3 pre-lab, at both levels and widths: text filled, formulas drawn, the checker and every question answer back
    pre3 = base3.rsplit('/', 1)[0] + '/prelab/index.html'
    for lv, nq in (('', 4), ('?level=organic', 6)):
        for vw in (1100, 390):
            pg.set_viewport_size({'width': vw, 'height': 900})
            pg.goto(pre3 + lv)
            pg.wait_for_function('window.__prelab && window.__prelab.ready', timeout=20000)
            txt = pg.inner_text('body')
            if '{' in txt or '[[' in txt or 'redox.' in txt: problems.append(f'lesson 3 pre-lab {lv or "intro"}: an unfilled placeholder or a missing text')
            if pg.locator('.katex-error').count(): problems.append(f'lesson 3 pre-lab {lv or "intro"}: a formula did not render')
            if pg.locator('.math-block:empty').count(): problems.append(f'lesson 3 pre-lab {lv or "intro"}: a formula is missing from the page')
            if pg.locator('.q').count() != nq: problems.append(f'lesson 3 pre-lab {lv or "intro"}: expected {nq} questions')
            for q in pg.locator('.q').all():
                q.locator('.options button[data-right=true]').click()
            if pg.locator('.feedback b.right').count() != nq: problems.append(f'lesson 3 pre-lab {lv or "intro"}: not every right answer was marked right')
            pg.locator('.jump').first.click()
            if not pg.locator('#ox-steps li').count() or not pg.inner_text('#readout'): problems.append('lesson 3 pre-lab: the oxidation-number checker is empty')
            if pg.evaluate('document.documentElement.scrollWidth > window.innerWidth + 1'): problems.append(f'lesson 3 pre-lab at {vw} px: the page scrolls sideways')
            pg.screenshot(path=str(out / f'L3-9-prelab{lv.replace("?", "-").replace("=", "-")}-{vw}.png'), full_page=True)
    # ---------------- lesson 4, Fingerprints in the Light (light/index.html)
    base4 = base2.rsplit('/', 2)[0] + '/light/index.html'
    pg.set_viewport_size({'width': 1400, 'height': 850})
    def go4(q, wait=1500, world=True):
        pg.goto(base4 + q)
        pg.wait_for_function('window.__ssc && window.__ssc.ready', timeout=60000)
        pg.wait_for_timeout(wait)
        if world and 'world=sun' not in q and not pg.evaluate('window.__ssc.realMaps'): problems.append(f'lesson 4 {q}: the NASA/USGS maps did not load')
    # the start box is modal: Tab stays in it, never reaching the 3D view or the panel behind
    go4('?tier=low', 800, world=False)
    seen = []
    for _ in range(30):
        pg.keyboard.press('Tab'); seen.append(pg.evaluate('document.activeElement && document.activeElement.closest(".start") ? "start" : (document.activeElement && (document.activeElement.id || document.activeElement.tagName))'))
    leaks = sorted({x for x in seen if x not in ('start', 'BODY')})
    if leaks: problems.append(f'lesson 4 start screen: Tab reaches the page behind it ({leaks})')
    def unfilled4(where, sel):
        txt = pg.locator(sel).inner_text()
        if '{' in txt or '[[' in txt or re.search(r'\b(light|explain)\.[a-z_]+\.', txt) or 'NaN' in txt or 'undefined' in txt or 'object Object' in txt: problems.append(f'lesson 4 {where}: an unfilled placeholder, a missing text or NaN')
    # every tier draws every new world without three.js warnings (the console handler collects them)
    for tier in ('ultra', 'high', 'medium'):
        for w in ('sun', 'jupiter'):
            go4(f'?tier={tier}&world={w}', 1200)
    go4('?tier=low', world=False)
    pg.screenshot(path=str(out / 'L4-1-start.png'))
    for lv in ('intro', 'general'):
        for w in ('sun', 'io', 'europa', 'jupiter', 'titan'):
            go4(f'?tier=low&world={w}' + ('&level=general' if lv == 'general' else ''), 1200)
            unfilled4(f'{lv} {w}', '#tab-data')
            btns = pg.locator('#tab-data button.src')
            if not btns.count(): problems.append(f'lesson 4 {lv} {w}: no data cards')
            for i in range(btns.count()):
                btns.nth(i).click(); pg.wait_for_timeout(150)
                body = pg.locator('#source-body')
                if body.locator('.katex-error').count(): problems.append(f'lesson 4 {lv} {w} box {i + 1}: a formula did not render')
                if not body.locator('svg.pic').count(): problems.append(f'lesson 4 {lv} {w} box {i + 1}: no picture')
                if 'Worked out here' in body.inner_text() and not body.locator('.katex').count(): problems.append(f'lesson 4 {lv} {w} box {i + 1}: a worked value with no working')
                if not body.locator('a').count() and 'Worked out here' not in body.inner_text(): problems.append(f'lesson 4 {lv} {w} box {i + 1}: no link to the source')
                unfilled4(f'{lv} {w} box {i + 1}', '#source-body')
                pg.keyboard.press('Escape'); pg.wait_for_timeout(100)
            if lv == 'intro': pg.screenshot(path=str(out / f'L4-2-{w}.png'))
        # the spectroscope: every element, both strips, the ladder for hydrogen and sodium
        pg.get_by_role('tab', name='Spectroscope').click(); pg.wait_for_timeout(300)
        for el in ('h', 'he', 'li', 'na', 'k', 'ca'):
            pg.locator(f'#tab-spectro [data-act=el][data-key={el}]').click(); pg.wait_for_timeout(100)
            if pg.locator('#tab-spectro svg.strip').count() != 2: problems.append(f'lesson 4 {lv} spectroscope {el}: the spectrum strips are missing')
            if el in ('h', 'na') and not pg.locator('#tab-spectro svg.eladder').count(): problems.append(f'lesson 4 {lv} spectroscope {el}: no energy ladder')
            if el != 'h' and not pg.locator('#tab-spectro svg.orbitals').count(): problems.append(f'lesson 4 {lv} spectroscope {el}: no orbital diagram')
            unfilled4(f'{lv} spectroscope {el}', '#tab-spectro')
        pg.locator('#tab-spectro [data-act=el][data-key=h]').click()
        pg.locator('#tab-spectro .chip[data-id=n3]').click(); pg.locator('#tab-spectro .chip[data-id=n2]').click(); pg.wait_for_timeout(150)
        if '656 nm' not in pg.inner_text('#tab-spectro .sp-readout'): problems.append(f'lesson 4 {lv} spectroscope: hydrogen n = 3 to 2 did not give 656 nm')
        if lv == 'general' and 'kJ/mol' not in pg.inner_text('#tab-spectro .sp-readout'): problems.append('lesson 4 general spectroscope: no energy per mole')
        pg.locator('#tab-spectro [data-act=el][data-key=na]').click()
        pg.locator('#tab-spectro .chip[data-id="4s"]').click(); pg.locator('#tab-spectro .chip[data-id="3s"]').click(); pg.wait_for_timeout(150)
        if 'No strong line' not in pg.inner_text('#tab-spectro .sp-readout'): problems.append(f'lesson 4 {lv} spectroscope: a drop from 4s straight to 3s was not refused')
        pg.locator('#tab-spectro [data-act=mode][data-mode=absorption]').click(); pg.wait_for_timeout(100)
        unfilled4(f'{lv} spectroscope after moves', '#tab-spectro')
        pg.locator('#panel').screenshot(path=str(out / f'L4-3-spectro-{lv}.png'))
    # the procedure: each of the six steps, done in turn, turns its number green
    go4('?tier=low&world=sun')
    pg.locator('#tab-data .card', has_text="Helium's yellow line").locator('button.src').click(); pg.wait_for_timeout(200); pg.keyboard.press('Escape')
    pg.get_by_role('tab', name='Spectroscope').click(); pg.wait_for_timeout(200)
    pg.locator('#tab-spectro [data-act=el][data-key=na]').click()
    pg.locator('#tab-spectro .chip[data-id="3p"]').click(); pg.locator('#tab-spectro .chip[data-id="3s"]').click()
    for n in range(2):
        unknown = pg.evaluate('window.__ssc.spectro.state.unknown')
        pg.locator(f'#tab-spectro [data-act=guess][data-key={unknown}]').click(); pg.wait_for_timeout(100)
        if '✓' not in pg.inner_text('#tab-spectro'): problems.append('lesson 4 match the fingerprint: a right answer was not marked right')
        pg.locator('#tab-spectro [data-act=next]').click(); pg.wait_for_timeout(100)
    pg.get_by_role('tab', name='Data').click()
    # the three close-ups: each opens from its button, lists its evidence, and its control changes the readout
    for w, n_ev, ctl in (('io', 5, 'sun'), ('europa', 5, 'salt'), ('jupiter', 4, 'uv')):
        pg.evaluate(f"window.__ssc.enterWorld('{w}')"); pg.wait_for_timeout(1500)
        hs = pg.locator('.hotspot:visible')
        if not hs.count(): problems.append(f'lesson 4 {w}: no close-up button'); continue
        hs.first.evaluate('b => b.click()'); pg.wait_for_selector('#dlg-zoom[open]', timeout=8000); pg.wait_for_timeout(800)
        unfilled4(f'{w} close-up', '#dlg-zoom')
        if pg.locator('#dlg-zoom .katex-error').count(): problems.append(f'lesson 4 {w} close-up: a formula did not render')
        if pg.locator('#dlg-zoom .ev-tag').count() != n_ev: problems.append(f'lesson 4 {w} close-up: evidence list incomplete')
        before = pg.inner_text('#zoom-readout')
        if ctl == 'sun': pg.locator('#zoom-sun').fill('30'); pg.locator('#zoom-sun').dispatch_event('input')
        elif ctl == 'salt': pg.locator('#zoom-body [data-salt=false]').click()
        else: pg.locator('#zoom-body [data-uv=false]').click()
        pg.wait_for_timeout(600)
        after = pg.inner_text('#zoom-readout')
        if after == before: problems.append(f'lesson 4 {w} close-up: the control did not change the readout')
        if ctl == 'salt' and not after.startswith('Without salt: 100 %'): problems.append('lesson 4 salt close-up: without salt, not all blue light came back')
        pg.locator('#dlg-zoom').screenshot(path=str(out / f'L4-4-zoom-{w}.png'))
        pg.keyboard.press('Escape'); pg.wait_for_timeout(1500)
        if pg.locator('#dlg-zoom[open]').count(): problems.append(f'lesson 4 {w} close-up: Escape did not close it')
    pg.locator('#tab-data .card', has_text='Seen from space only').locator('button.src').click(); pg.wait_for_timeout(200); pg.keyboard.press('Escape')
    pg.locator('#view-controls [data-view=aurora]').click(); pg.wait_for_timeout(800)
    if 'hidden' not in pg.evaluate("document.getElementById('describe').textContent"): problems.append('lesson 4 jupiter: the Text view does not say the aurora is hidden')
    pg.evaluate("window.__ssc.enterWorld('titan')"); pg.wait_for_timeout(1200)
    pg.get_by_role('button', name='Haze').click(); pg.wait_for_timeout(1500)
    pg.screenshot(path=str(out / 'L4-4-titan-nohaze.png'))
    pg.get_by_role('tab', name='Procedure').click(); pg.wait_for_timeout(300)
    if pg.locator('#tab-procedure .step.done').count() != 6: problems.append(f'lesson 4: {pg.locator("#tab-procedure .step.done").count()} of 6 steps marked done after doing all six')
    unfilled4('procedure', '#tab-procedure')
    pg.locator('#tab-procedure').screenshot(path=str(out / 'L4-5-procedure.png'))
    go4('?review=1&tier=low&world=sun')
    pg.get_by_role('button', name='About', exact=True).click()
    if SURNAME in pg.locator('#about-body').inner_text(): problems.append('lesson 4 review mode shows the author name')
    unfilled4('about', '#about-body')
    pg.keyboard.press('Escape')
    for (vw, vh, size) in [(375, 812, 'phone-small'), (390, 844, 'phone'), (769, 1024, 'tablet')]:
        pg.set_viewport_size({'width': vw, 'height': vh})
        for w in ('sun', 'io', 'europa', 'jupiter', 'titan'):
            go4(f'?tier=low&world={w}', 1200)
            for msg in pg.evaluate(LAYOUT): problems.append(f'lesson 4 {size} {w}: {msg}')
            pg.screenshot(path=str(out / f'L4-6-{size}-{w}.png'))
        pg.get_by_role('tab', name='Spectroscope').click(); pg.wait_for_timeout(300)
        if pg.evaluate("document.getElementById('tab-spectro').scrollWidth > document.getElementById('tab-spectro').clientWidth + 1"): problems.append(f'lesson 4 {size}: the spectroscope is wider than the panel')
    # the lesson 4 pre-lab, at both levels and widths: text filled, formulas drawn, the checker and every question answer back
    pre4 = base4.rsplit('/', 1)[0] + '/prelab/index.html'
    for lv, nq in (('', 4), ('?level=general', 6)):
        for vw in (1100, 390):
            pg.set_viewport_size({'width': vw, 'height': 900})
            pg.goto(pre4 + lv)
            pg.wait_for_function('window.__prelab && window.__prelab.ready', timeout=20000)
            txt = pg.inner_text('body')
            if '{' in txt or '[[' in txt or re.search(r'\blight\.[a-z_]+\.', txt) or 'NaN' in txt: problems.append(f'lesson 4 pre-lab {lv or "intro"}: an unfilled placeholder or a missing text')
            if pg.locator('.katex-error').count(): problems.append(f'lesson 4 pre-lab {lv or "intro"}: a formula did not render')
            if pg.locator('.math-block:empty').count(): problems.append(f'lesson 4 pre-lab {lv or "intro"}: a formula is missing from the page')
            if pg.locator('.q').count() != nq: problems.append(f'lesson 4 pre-lab {lv or "intro"}: expected {nq} questions')
            for q in pg.locator('.q').all():
                q.locator('.options button[data-right=true]').click()
            if pg.locator('.feedback b.right').count() != nq: problems.append(f'lesson 4 pre-lab {lv or "intro"}: not every right answer was marked right')
            for el in ('h', 'he', 'li', 'na', 'k', 'ca'):
                pg.locator(f'.jump[data-el={el}]').click()
                ground = pg.inner_text('#readout')
                pg.locator('#excite').click()
                if pg.inner_text('#readout') == ground or not pg.locator('#orbitals .box.moved').count(): problems.append(f'lesson 4 pre-lab: lifting the outer electron of {el} did nothing')
            if pg.evaluate('document.documentElement.scrollWidth > window.innerWidth + 1'): problems.append(f'lesson 4 pre-lab at {vw} px: the page scrolls sideways')
            pg.screenshot(path=str(out / f'L4-7-prelab{lv.replace("?", "-").replace("=", "-")}-{vw}.png'), full_page=True)
    b.close()


if server: server.terminate()
print('\n'.join(problems) if problems else 'no console problems')
sys.exit(1 if problems else 0)

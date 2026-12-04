"""Opens the tool in headless Chrome and takes screenshots of each view; fails on console errors or
three.js warnings. Usage: python3 test/browser.py [file|http] [outdir]
Needs Python Playwright and a Chrome; WebGL runs in software (SwiftShader), so frame rates are low here."""
import sys, os, subprocess, time, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
mode = sys.argv[1] if len(sys.argv) > 1 else 'file'
out = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else '/tmp/ssc-shots'); out.mkdir(parents=True, exist_ok=True)

server = None
if mode == 'http':
    server = subprocess.Popen([sys.executable, '-m', 'http.server', '8765', '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    base = 'http://127.0.0.1:8765/index.html'
else:
    base = (ROOT / 'index.html').as_uri()

problems = []
with sync_playwright() as p:
    exe = os.environ.get('CHROME', '/usr/bin/google-chrome')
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
    if 'Picione' in pg.locator('#about-body').inner_text(): problems.append('review mode shows the author name')
    pg.set_viewport_size({'width': 420, 'height': 860}); pg.wait_for_timeout(800)
    pg.keyboard.press('Escape')
    pg.screenshot(path=str(out / '9-phone.png'))
    b.close()

if server: server.terminate()
print('\n'.join(problems) if problems else 'no console problems')
sys.exit(1 if problems else 0)

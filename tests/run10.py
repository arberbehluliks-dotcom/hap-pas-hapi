import subprocess, time, sys, os, json
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(os.environ.get('HPH_OUT','/tmp/hph-shots'),'shots10'); os.makedirs(OUT, exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8774','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errors=[]; bad=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    page=b.new_context(viewport={'width':390,'height':844}).new_page(); mock=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mock.js')).read()
    page.route('**/supabase.min.js',lambda r:r.fulfill(body=mock,content_type='application/javascript'))
    page.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    page.on('pageerror',lambda e:errors.append('PAGEERROR '+str(e)))
    page.goto('http://localhost:8774/index.html'); page.wait_for_timeout(600)
    page.fill('input[name=email]','prind@prove.test'); page.fill('input[name=password]','fjalekalim1'); page.click('form button.btn-p'); page.wait_for_timeout(500)
    page.fill('input[name=name]','Ardi'); page.fill('input[name=birth]','2020-06-10'); page.check('input[name=consent]'); page.click('button.btn-big'); page.wait_for_timeout(800)
    page.click('button:has-text("Fëmija")'); page.wait_for_timeout(300); page.click('button.tile:has-text("Lojërat")'); page.wait_for_timeout(300)
    page.click('[data-a=kidAll]'); page.wait_for_timeout(300)
    page.screenshot(path=f'{OUT}/00-lojerat.png', full_page=True)
    ids=page.evaluate("[...document.querySelectorAll('[data-a=unit]')].map(b=>b.dataset.v)")
    print('modules', len(ids))
    k=0
    for mid in ids:
        page.click(f'[data-a=unit][data-v="{mid}"]'); page.wait_for_timeout(150)
        modes=page.evaluate("[...document.querySelectorAll('[data-a=unitMode]')].map(b=>b.dataset.v)")
        if k<1: page.screenshot(path=f'{OUT}/01-menyrat.png')
        for m in modes:
            page.click(f'[data-a=unitMode][data-v="{m}"]'); page.wait_for_timeout(250)
            has=page.evaluate("!!document.querySelector('.opt, .pcard, [data-a=score], [data-a=reveal]')")
            prompt=page.evaluate("(document.querySelector('.prompt, h1, .q')||{}).textContent||''")
            if not has: bad.append((mid,m))
            k+=1; page.screenshot(path=f'{OUT}/m{k:03d}-{mid}-{m}.png')
            # një përgjigje
            if page.locator('[data-a=score]').count(): page.click('[data-a=score] >> nth=0', force=True)
            elif page.locator('.opt').count(): page.click('.opt >> nth=0', force=True)
            page.wait_for_timeout(600)
            if page.locator('.celebrate').count(): page.click('.celebrate button')
            elif page.locator('[aria-label="Ndalo lojën"]').count(): page.click('[aria-label="Ndalo lojën"]')
            else: bad.append(('stuck',mid,m)); page.screenshot(path=f'{OUT}/stuck-{mid}-{m}.png'); page.click('.kid-top [aria-label=Kthehu]')
            page.wait_for_timeout(150)
            if not page.locator(f'[data-a=unit][data-v="{mid}"]').count():
                if not page.locator('[data-a=unit]').count(): page.click('button.tile:has-text("Lojërat")'); page.wait_for_timeout(150)
                if page.evaluate("!document.querySelector('[data-a=unit][data-v=\"l-vetekujdesi\"]')"): page.click('[data-a=kidAll]'); page.wait_for_timeout(150)
            page.click(f'[data-a=unit][data-v="{mid}"]'); page.wait_for_timeout(120)
        page.click('.kid-top [aria-label=Kthehu]'); page.wait_for_timeout(150)
        if not page.locator('[data-a=unit]').count():
            page.click('button.tile:has-text("Lojërat")'); page.wait_for_timeout(200)
        if page.locator('[data-a=kidAll]').count() and page.evaluate("!document.querySelector('[data-a=unit][data-v=\"l-vetekujdesi\"]')"): page.click('[data-a=kidAll]'); page.wait_for_timeout(150)
    # kartat e kujtesës dhe X/O: luhen deri në fund
    fund=[]
    for m in ('me','xo'):
        page.evaluate("(m)=>{__hph.S.pmode=m;__hph.S.kid={screen:'lojera'};__hph.startGame('l-lojerat')}", m); page.wait_for_timeout(200)
        for _ in range(60):
            if page.locator('.celebrate').count(): break
            it=page.evaluate("(()=>{const g=__hph.S.game,it=g.items[g.idx];if(!it||g.lock)return null;if(it.type==='xo')return it.cells.findIndex(c=>!c);const o=it.cards.findIndex(c=>c.st==='open');return o>=0?it.cards.findIndex((c,j)=>j!==o&&c.e===it.cards[o].e):it.cards.findIndex(c=>!c.st)})()")
            if it is not None and it>=0 and page.locator(f'.pcard >> nth={it}').is_enabled(): page.click(f'.pcard >> nth={it}')
            page.wait_for_timeout(250)
            if _==4: page.screenshot(path=f'{OUT}/loja-{m}.png')
        fund.append((m, page.locator('.celebrate').count()))
    print('radhë', fund)
    if any(not x[1] for x in fund): bad.append(('radhë',fund))
    print('screens', k, 'bad', bad)
    page.wait_for_timeout(3000)
    print('TRIALS', page.evaluate("window.__db.trials.length"), page.evaluate("[...new Set(window.__db.trials.map(t=>t.mode))].join(',')"))
finally:
  srv.terminate()
print('\n'.join(errors[:10]) or 'pa gabime')

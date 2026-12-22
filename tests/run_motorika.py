import subprocess, time, sys, os
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(os.environ.get('HPH_OUT','/tmp/hph-shots'),'motorika'); os.makedirs(OUT, exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8802','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errors=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    page=b.new_page(viewport={'width':390,'height':844}, has_touch=False)
    page.add_init_script("try{localStorage.setItem('hph-lang','sq')}catch(e){}")
    page.route('**/supabase.min.js',lambda r:r.fulfill(body=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mock.js')).read(),content_type='application/javascript'))
    page.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    page.on('pageerror',lambda e:errors.append('PAGEERROR '+str(e)))
    page.goto('http://localhost:8802/index.html'); page.wait_for_timeout(600)
    page.fill('input[name=email]','prind@prove.test'); page.fill('input[name=password]','fjalekalim1'); page.click('form button.btn-p'); page.wait_for_timeout(500)
    page.fill('input[name=name]','Ardi'); page.fill('input[name=birth]','2022-06-10'); page.check('input[name=consent]'); page.click('button.btn-big'); page.wait_for_timeout(1200)
    page.evaluate("__hph.startGame('vendose-ne-kuti')"); page.wait_for_timeout(600)
    page.screenshot(path=f'{OUT}/drag.png')
    ok=0
    for r in range(3):
      ans=page.evaluate("__hph.S.game.items[__hph.S.game.idx].ans")
      src=page.locator('#dragobj').bounding_box(); dst=page.locator(f'[data-drop="{ans}"]').bounding_box()
      page.mouse.move(src['x']+src['width']/2, src['y']+src['height']/2); page.mouse.down()
      page.mouse.move(dst['x']+dst['width']/2, dst['y']+dst['height']/2, steps=12); page.mouse.up(); page.wait_for_timeout(1600)
      ok+=1
    print('drag', page.evaluate("__hph.S.game.idx"), page.evaluate("JSON.stringify(__hph.S.game.results.map(r=>r.correct))"))
    page.evaluate("__hph.S.game=null; __hph.S.view='kid'; __hph.S.kid={screen:'lojera'}; __hph.render(); __hph.startGame('flluskat')"); page.wait_for_timeout(600)
    page.screenshot(path=f'{OUT}/pop.png')
    n=page.locator('.bubble').count()
    for j in range(n): page.locator('.bubble').first.click(); page.wait_for_timeout(80)
    page.wait_for_timeout(1400)
    print('pop', n, page.evaluate("__hph.S.game.idx"), page.evaluate("JSON.stringify(__hph.S.game.results.map(r=>r.correct))"))
finally:
  srv.terminate()
print('\n'.join(errors) or 'pa gabime')

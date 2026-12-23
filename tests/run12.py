import subprocess, time, sys, os
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(os.environ.get('HPH_OUT','/tmp/hph-shots'),'shots12'); os.makedirs(OUT, exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8776','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errors=[]
def mk(b, admin):
    page=b.new_context(viewport={'width':390,'height':844}).new_page(); mock=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mock.js')).read()
    if admin: mock=mock.replace("role: 'parent', email })","role: 'admin', email })")
    page.route('**/supabase.min.js',lambda r:r.fulfill(body=mock,content_type='application/javascript'))
    page.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    page.on('pageerror',lambda e:errors.append('PAGEERROR '+str(e)))
    page.goto('http://localhost:8776/index.html'); page.wait_for_timeout(600)
    page.fill('input[name=email]','x@prove.test'); page.fill('input[name=password]','fjalekalim1'); page.click('form button.btn-p'); page.wait_for_timeout(800)
    return page
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    pg=mk(b,True); pg.screenshot(path=f'{OUT}/admin.png', full_page=True)
    pg.evaluate("window.__db.children.push({id:'c1',name:'Ardi',birth_date:'2023-07-01',created_at:'2026-12-01'})")
    pg.click('[data-a=adminTab][data-v=femijet]'); pg.wait_for_timeout(400)
    pg.click('[data-a=adminOpen]'); pg.wait_for_timeout(500); pg.screenshot(path=f'{OUT}/adminchild.png', full_page=True)
    print('child view:', pg.evaluate("document.querySelector('.top b').textContent"))
    pg.click('[data-a=adminBack]'); pg.wait_for_timeout(300)
    # kartelat hapen; lista, filtrat, kartela e përdoruesit
    pg.click('[data-a=adminTab][data-v=permbledhja]'); pg.click('[data-a=adminList][data-v=terapist]'); pg.wait_for_timeout(200)
    print('terapistë:', pg.locator('.urow').count(), pg.locator('.urow b').first.inner_text()); pg.screenshot(path=f'{OUT}/lista.png', full_page=True)
    pg.click('.urow'); pg.wait_for_timeout(200); print('kartela:', 'logo@x.test' in pg.inner_text('#app'), 'F-AB12CD' in pg.inner_text('#app'))
    pg.click('[data-a=adminUser]'); pg.click('[data-a=adminList][data-v=prind]'); pg.click('.urow'); pg.wait_for_timeout(200); pg.screenshot(path=f'{OUT}/perdoruesi.png', full_page=True)
    # administratori si prind; fëmija me «Qasje për ndihmë» (c1) nuk guxon të dalë këtu
    pg.click('[data-a=enterParent]'); pg.wait_for_timeout(1200); pg.screenshot(path=f'{OUT}/siprind.png', full_page=True)
    print('si prind:', pg.evaluate("__hph.S.view + ' ' + __hph.S.children.map(c=>c.name).join(',')"), pg.locator('.siprind').count())
    pg.click('[data-a=proveMosha][data-v=b1]'); pg.wait_for_timeout(200); pg.click('[data-a=kidMode]'); pg.wait_for_timeout(300); pg.click('[data-a=kid][data-v=lojera]'); pg.wait_for_timeout(400)
    nU=pg.locator('[data-a=unit]').count(); nG=len(set(pg.eval_on_selector_all('[data-a=play]','x=>x.map(e=>e.dataset.v)'))); print('lojëra:', nU>=30, nG>=15, nU, nG); pg.screenshot(path=f'{OUT}/lojera.png', full_page=True)
    pg.evaluate("__hph.S.view='parent';__hph.render()"); pg.click('[data-a=leaveParent]'); pg.wait_for_timeout(900); print('kthimi:', pg.evaluate("__hph.S.view"), pg.locator('.siprind').count())
    # parent: grant
    pp=mk(b,False)
    pp.fill('input[name=name]','Ardi'); pp.fill('input[name=birth]','2020-06-10'); pp.check('input[name=consent]'); pp.click('button.btn-big'); pp.wait_for_timeout(800)
    pp.click('[data-a=tab][data-v=profili]'); pp.wait_for_timeout(400)
    pp.click('[data-a=helpOn]'); pp.wait_for_timeout(300); pp.click('dialog button[value=ok]'); pp.wait_for_timeout(700)
    print('grants', pp.evaluate("JSON.stringify(window.__db.support_grants)"))
    el=pp.locator('h2:has-text("Qasje për ndihmë")').locator('..'); el.screenshot(path=f'{OUT}/grant.png')
finally:
  srv.terminate()
print('\n'.join(errors) or 'pa gabime')

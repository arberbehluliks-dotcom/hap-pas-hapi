import subprocess, time, sys, os
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(os.environ.get('HPH_OUT','/tmp/hph-shots'),'shots23'); os.makedirs(OUT, exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8795','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errors=[]
def go(b, acc, tz, name):
    ctx=b.new_context(viewport={'width':390,'height':844}, timezone_id=tz); page=ctx.new_page()
    page.add_init_script("try{localStorage.setItem('hph-lang','sq')}catch(e){}" + (f"; window.__acc={acc};" if acc else ''))
    page.route('**/supabase.min.js',lambda r:r.fulfill(body=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mock.js')).read(),content_type='application/javascript'))
    page.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    page.on('pageerror',lambda e:errors.append('PAGEERROR '+str(e)))
    page.goto('http://localhost:8795/index.html'); page.wait_for_timeout(600)
    page.fill('input[name=email]','prind@prove.test'); page.fill('input[name=password]','fjalekalim1'); page.click('form button.btn-p'); page.wait_for_timeout(500)
    page.fill('input[name=name]','Ardi'); page.fill('input[name=birth]','2022-06-10'); page.check('input[name=consent]'); page.click('button.btn-big'); page.wait_for_timeout(1200)
    page.screenshot(path=f'{OUT}/{name}-sot.png')
    page.click('[data-a=kidMode]'); page.wait_for_timeout(500); page.screenshot(path=f'{OUT}/{name}-kid.png')
    v=page.evaluate("__hph.S.view")
    if v=='abonimi':  # çmimi fshihet derisa të zgjidhet shteti
        f=page.locator('.pp').count(); q='€' in page.inner_text('#app'); page.click('[data-a=abShtet][data-v="Kosovë"]'); page.wait_for_timeout(200); c=page.inner_text('.pp'); page.screenshot(path=f'{OUT}/cmimi.png', full_page=True)
        page.select_option('[data-ch=abShtet]','Suedi'); page.wait_for_timeout(200); v+=f' fshehur {f==0 and not q} kosovë {c} tjetër {page.evaluate("__hph.S.abShtet")} {page.locator(".pp").count()}'
        v+=' '+' | '.join(f'{x} {page.inner_text(".pp") if (page.evaluate("(x)=>{__hph.S.abShtet=x;__hph.render()}",x) or page.locator(".pp").count()) else "-"}' for x in ('Gjermani','Austri','Shqipëri','Zvicër'))
        page.screenshot(path=f'{OUT}/tjeter.png', full_page=True)
    ctx.close(); return v
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    print('provë', go(b, None, 'Europe/Belgrade', 'prove'))
    print('skaduar', go(b, "{access:false, sub:{status:'trialing', trial_ends_at:'2026-12-01T00:00:00Z'}}", 'Europe/Berlin', 'skaduar'))
finally:
  srv.terminate()
print('\n'.join(errors) or 'pa gabime')

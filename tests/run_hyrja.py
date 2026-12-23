# Hyrja: fjalëkalimi i ri nga lidhja e email-it, lidhja e skaduar dhe butoni «Shfaq fjalëkalimin».
import subprocess, time, sys, os
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE); OUT=os.path.join(os.environ.get('HPH_OUT','/tmp/hph-shots'),'hyrja'); os.makedirs(OUT, exist_ok=True)
U='http://localhost:8796/index.html'
srv=subprocess.Popen([sys.executable,'-m','http.server','8796','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errors=[]
def new(b, lang='sq'):
    page=b.new_context(viewport={'width':390,'height':844}).new_page()
    page.add_init_script(f"try{{localStorage.setItem('hph-lang','{lang}')}}catch(e){{}}")
    page.route('**/supabase.min.js',lambda r:r.fulfill(body=open(os.path.join(HERE,'mock.js')).read(),content_type='application/javascript'))
    page.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    page.on('pageerror',lambda e:errors.append('PAGEERROR '+str(e)))
    return page
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    pg=new(b); pg.goto(U); pg.wait_for_timeout(500); pg.fill('input[name=password]','provë-123')
    t=lambda: pg.get_attribute('input[name=password]','type')
    a=t(); pg.click('.pw-eye'); c=t(); val=pg.input_value('input[name=password]'); pg.screenshot(path=OUT+'/syri.png'); pg.click('.pw-eye'); print('syri', a, c, t(), val)
    pg=new(b); pg.goto(U+'#access_token=mire&type=recovery'); pg.wait_for_timeout(1200)
    v=pg.evaluate('__hph.S.view'); pg.click('.pw-eye'); pg.fill('input[name=password]','fjalekalimIri9'); pg.screenshot(path=OUT+'/iri.png')
    pg.click('form button.btn-p'); pg.wait_for_timeout(900); print('i ri', v, pg.evaluate('__newpass'), pg.evaluate('__hph.S.view'))
    pg=new(b); pg.goto(U+'#error=access_denied&error_code=otp_expired&error_description=x'); pg.wait_for_timeout(600); pg.screenshot(path=OUT+'/skaduar.png')
    print('skaduar', pg.evaluate('__hph.S.view'), 'ka skaduar' in pg.inner_text('form'), pg.evaluate('location.hash')=='')
    pg=new(b); pg.goto(U+'#access_token=mire&type=signup'); pg.wait_for_timeout(900); print('konfirmim', pg.evaluate('__hph.S.view'))
    pg=new(b); pg.goto(U); pg.wait_for_timeout(500); pg.click('[data-a=authTab][data-v=signup]'); pg.fill('input[name=email]','a@b.co'); pg.fill('input[name=password]','provë-123')
    for q in pg.query_selector_all('form input[name=name]'): q.fill('Prov')
    for q in pg.query_selector_all('form input[type=checkbox]'): q.check()
    pg.click('form button.btn-p'); pg.wait_for_timeout(500); m='llogari më parë' in pg.inner_text('form'); pg.screenshot(path=OUT+'/email.png')
    pg.fill('input[name=email]','keq'); pg.fill('input[name=password]','provë-123'); pg.evaluate("document.querySelector('form').noValidate=true"); pg.click('form button.btn-p'); pg.wait_for_timeout(300)
    print('regjistrim', m, 'llogari më parë' in pg.inner_text('form'), pg.locator('form .err').count())
    pg=new(b,'en'); pg.goto(U); pg.wait_for_timeout(500); print('en', pg.get_attribute('.pw-eye','aria-label'))
finally:
  srv.terminate()
print('\n'.join(errors) or 'pa gabime')

import subprocess, time, sys, os
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(os.environ.get('HPH_OUT','/tmp/hph-shots'),'aac'); os.makedirs(OUT, exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8798','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errors=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    for lang in ('sq','en'):
      ctx=b.new_context(viewport={'width':390,'height':844}, timezone_id='Europe/Belgrade'); page=ctx.new_page()
      page.add_init_script(f"try{{localStorage.setItem('hph-lang','{lang}')}}catch(e){{}}")
      page.route('**/supabase.min.js',lambda r:r.fulfill(body=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mock.js')).read(),content_type='application/javascript'))
      page.route('https://fonts.googleapis.com/**',lambda r:r.abort())
      page.on('pageerror',lambda e:errors.append('PAGEERROR '+str(e)))
      page.goto('http://localhost:8798/index.html'); page.wait_for_timeout(600)
      page.fill('input[name=email]','prind@prove.test'); page.fill('input[name=password]','fjalekalim1'); page.click('form button.btn-p'); page.wait_for_timeout(500)
      page.fill('input[name=name]','Ardi'); page.fill('input[name=birth]','2022-06-10'); page.check('input[name=consent]'); page.click('button.btn-big'); page.wait_for_timeout(1200)
      page.locator('.coach').screenshot(path=f'{OUT}/coach-{lang}.png')
      t1=page.inner_text('.coach h2'); page.click('[data-a=coachNext]'); page.wait_for_timeout(200); t2=page.inner_text('.coach h2')
      print(lang, 'coach', t1 != t2)
      page.evaluate("__hph.S.view='kid'; __hph.S.kid={screen:'aac'}; __hph.render()"); page.wait_for_timeout(300)
      page.screenshot(path=f'{OUT}/fjali-{lang}.png', full_page=True); page.click('[data-a=aac][data-v=c0]'); page.click('[data-a=aac][data-v="k0-2"]'); page.wait_for_timeout(150); print(lang, 'fjali', page.inner_text('.strip')); page.click('[data-a=aacClear]')
      page.click('[data-a=aac][data-v=c0]'); page.click('[data-a=aacCat][data-v="2"]'); page.wait_for_timeout(200); page.click('[data-a=aac][data-v="k2-1"]'); page.wait_for_timeout(200)
      print(lang, 'strip', page.inner_text('.strip').replace('\n',' '))
      page.screenshot(path=f'{OUT}/aac-{lang}.png', full_page=True)
      # prindi mund ta regjistrojë çdo fjalë dhe fjali të tabelës
      page.evaluate("__hph.S.view='parent'; __hph.S.child.game_lang='%s'; __hph.render()" % lang); page.wait_for_timeout(200)
      page.evaluate("const b=document.createElement('button'); b.dataset.a='zeri'; document.getElementById('app').append(b); b.click()"); page.wait_for_timeout(900)
      page.click('[data-a=zeriTab][data-v=aac]'); page.wait_for_timeout(200); print(lang, 'zëri', page.locator('.zrow').count(), page.locator('.zrow').first.inner_text().split('\n')[0])
      page.screenshot(path=f'{OUT}/zeri-{lang}.png')
      ctx.close()
finally:
  srv.terminate()
print('\n'.join(errors) or 'pa gabime')

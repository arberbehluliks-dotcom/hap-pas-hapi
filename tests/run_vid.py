import subprocess, time, sys, os
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT=os.path.join(os.environ.get('HPH_OUT','/tmp/hph-shots'),'shots24'); os.makedirs(OUT, exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8796','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errors=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-file-for-fake-audio-capture='+os.path.join(os.path.dirname(os.path.abspath(__file__)),'fol.wav')+'','--autoplay-policy=no-user-gesture-required'])
    ctx=b.new_context(viewport={'width':390,'height':844}, timezone_id='Europe/Belgrade', permissions=['microphone','camera']); page=ctx.new_page()
    page.add_init_script("try{localStorage.setItem('hph-lang','sq')}catch(e){}")
    page.route('**/supabase.min.js',lambda r:r.fulfill(body=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mock.js')).read(),content_type='application/javascript'))
    page.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    page.on('pageerror',lambda e:errors.append('PAGEERROR '+str(e)))
    page.goto('http://localhost:8796/index.html'); page.wait_for_timeout(600)
    page.fill('input[name=email]','prind@prove.test'); page.fill('input[name=password]','fjalekalim1'); page.click('form button.btn-p'); page.wait_for_timeout(500)
    page.fill('input[name=name]','Ardi'); page.fill('input[name=birth]','2022-06-10'); page.check('input[name=consent]'); page.click('button.btn-big'); page.wait_for_timeout(1200)
    page.evaluate("__hph.startGame('emerto')"); page.wait_for_timeout(800)
    page.screenshot(path=f'{OUT}/1-loja.png')
    page.click('[data-a=ear]'); page.wait_for_timeout(300); page.screenshot(path=f'{OUT}/2-degjon.png')
    page.wait_for_timeout(3000); print('ear', page.evaluate("__hph.S.game.ear"), 'voiced', page.evaluate("__hph.S.game.items[__hph.S.game.idx].voiced"))
    page.screenshot(path=f'{OUT}/3-degjoi.png')
    page.click('[data-a=vidRec]'); page.wait_for_timeout(2500); page.screenshot(path=f'{OUT}/4-filmon.png')
    page.click('[data-a=vidStop]'); page.wait_for_timeout(1500)
    print('vids', page.evaluate("[...HPH_VOICE.vids]"), 'size', page.evaluate("Object.values(window.__store).map(b=>b.size+' '+b.type)"))
    print('src', page.evaluate("(document.getElementById('pvid')||{}).src||'-'"))
    page.wait_for_timeout(800); page.screenshot(path=f'{OUT}/5-video.png')
    page.click('[data-a=score][data-v="0"]'); page.wait_for_timeout(900)
    print('trial', page.evaluate("JSON.stringify((window.__db.trials||[]).slice(-1)) + ' q:' + JSON.stringify((JSON.parse(localStorage.getItem('hph-queue')||'[]')).slice(-1))"))
    page.evaluate("__hph.S.view='parent';__hph.S.tab='profili';__hph.S.game=null;__hph.render()"); page.wait_for_timeout(400)
    page.locator('text=Videot tuaja').screenshot(path=f'{OUT}/6-profili.png')
finally:
  srv.terminate()
print('\n'.join(errors) or 'pa gabime')

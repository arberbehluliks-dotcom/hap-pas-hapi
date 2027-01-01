# Dyqani: lista, shporta, pagesa; kthimi te lista llogaritet ndihmë; zëri i listës del i plotë ose aspak
import subprocess, time, sys, os
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE); OUT=os.path.join(os.environ.get('HPH_OUT','/tmp/hph-shots'),'dyqani'); os.makedirs(OUT, exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8804','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errors=[]
IT="__hph.S.game.items[__hph.S.game.idx]"
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.add_init_script("try{localStorage.setItem('hph-lang','sq')}catch(e){}")
    pg.route('**/supabase.min.js',lambda r:r.fulfill(body=open(os.path.join(HERE,'mock.js')).read(),content_type='application/javascript')); pg.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    pg.on('pageerror',lambda e:errors.append('PAGEERROR '+str(e)))
    pg.goto('http://localhost:8804/index.html'); pg.wait_for_timeout(600)
    pg.fill('input[name=email]','prind@prove.test'); pg.fill('input[name=password]','fjalekalim1'); pg.click('form button.btn-p'); pg.wait_for_timeout(500)
    pg.fill('input[name=name]','Ardi'); pg.fill('input[name=birth]','2021-06-10'); pg.check('input[name=consent]'); pg.click('button.btn-big'); pg.wait_for_timeout(1200)
    put=lambda es:[pg.click(f'[data-a=shopPut][data-v="{e}"]',force=True) for e in es]
    good=lambda: pg.evaluate(IT+".list.map(x=>x[0])")
    pg.evaluate("__hph.S.view='kid';__hph.S.kid={screen:'lojera'};__hph.render()"); pg.click('[data-a=play][data-v=dyqani]'); pg.wait_for_timeout(300); pg.screenshot(path=f'{OUT}/lista.png')
    print('lista', pg.locator('.shoplist button').count(), 'pa foto', pg.locator('.shoplist img').count()==0)
    pg.click('[data-a=shopGo]'); pg.wait_for_timeout(300); print('pa lexim në dyqan', not any(w in pg.inner_text('#app') for w in pg.evaluate(IT+".list.map(x=>x[1])")), 'paguaj e mbyllur', pg.is_disabled('[data-a=shopPay]'))
    put(good()); pg.wait_for_timeout(150); pg.screenshot(path=f'{OUT}/shporta.png'); pg.click('[data-a=shopPay]'); pg.wait_for_timeout(1800)
    # me kthim te lista
    pg.click('[data-a=shopGo]'); pg.click('[data-a=shopList]'); pg.click('[data-a=shopGo]'); put(good()); pg.click('[data-a=shopPay]'); pg.wait_for_timeout(1800)
    # gabim: sendi i gabuar hiqet, i sakti mbetet, ai që mungon ndriçohet
    pg.click('[data-a=shopGo]'); ok=good(); bad=pg.evaluate(f"(ok)=>{IT}.shelf.map(x=>x[0]).find(e=>!ok.includes(e))",ok); put([ok[0],bad]); pg.click('[data-a=shopPay]'); pg.wait_for_timeout(150); pg.screenshot(path=f'{OUT}/gabim.png')
    print('gabim', pg.evaluate(IT+".basket.length"), pg.locator('.shelf .hint').count()); put(ok[1:]); pg.click('[data-a=shopPay]'); pg.wait_for_timeout(1800)
    print('rezultatet', pg.evaluate("JSON.stringify([__hph.S.game.idx,...__hph.S.game.results.map(r=>[r.correct,r.prompt])])"), 'fjalët', pg.evaluate("__hph.S.game.results.every(r=>/, /.test(r.item))"))
    lv=pg.evaluate("[1,2,3].map(l=>{const i=__hph.GEN['dyqani'](l)[0];return i.list.length+'/'+i.shelf.length}).join(' ')"); fo=pg.evaluate("HPH_DATA.SHOP.filter(x=>!HPH_FOTO[x[0]]).length"); print('nivelet', lv, 'pa foto', fo)
    # zëri: fjalët e listës thuhen njëra pas tjetrës, dhe ndalen kur fëmija vazhdon
    pg.evaluate('''()=>{window.__thene=[];window.SpeechSynthesisUtterance=function(t){this.text=t};let fl=false,t=0;Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{get speaking(){return fl},cancel(){fl=false;clearTimeout(t)},getVoices:()=>[],speak(u){fl=true;window.__thene.push(u.text);t=setTimeout(()=>{fl=false},150)}}});HPH_VOICE.deviceVoice={lang:'sq'};__hph.S.game=null;__hph.startGame('dyqani')}''')
    pg.wait_for_timeout(2600); print('zëri', pg.evaluate("JSON.stringify(window.__thene)===JSON.stringify(['Dëgjo çka duhet të blesh!',...__hph.S.game.items[0].list.map(x=>x[1])])"))
    pg.evaluate("window.__thene=[]"); pg.click('.say'); pg.wait_for_timeout(200); pg.click('[data-a=shopGo]'); pg.wait_for_timeout(1500); print('ndalet', pg.evaluate("JSON.stringify(window.__thene)")); pg.evaluate("HPH_VOICE.deviceVoice=null")
    pg.evaluate("__hph.S.game=null;__hph.S.child.game_lang='de';__hph.startGame('dyqani',undefined,__hph.GEN['dyqani'](3))"); pg.wait_for_timeout(200); pg.screenshot(path=f'{OUT}/de.png'); print('de', pg.inner_text('.prompt span')); pg.click('[data-a=shopGo]'); pg.wait_for_timeout(300); pg.screenshot(path=f'{OUT}/rafti9.png'); print('gjerësia', pg.evaluate('document.documentElement.scrollWidth<=innerWidth'), 'lartësia', pg.evaluate('document.documentElement.scrollHeight'))
finally:
  srv.terminate()
print('\n'.join(errors) or 'pa gabime')

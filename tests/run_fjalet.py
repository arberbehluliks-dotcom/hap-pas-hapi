# Fjalët e para (1½–3): fotoja thotë fjalën sa herë preket, prindi shënon, raporti i radhit fjalët
import subprocess, time, sys, os
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE); OUT=os.path.join(os.environ.get('HPH_OUT','/tmp/hph-shots'),'fjalet'); os.makedirs(OUT, exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8806','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errors=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.add_init_script("try{localStorage.setItem('hph-lang','sq')}catch(e){}")
    pg.route('**/supabase.min.js',lambda r:r.fulfill(body=open(os.path.join(HERE,'mock.js')).read(),content_type='application/javascript')); pg.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    pg.on('pageerror',lambda e:errors.append('PAGEERROR '+str(e)))
    pg.goto('http://localhost:8806/index.html'); pg.wait_for_timeout(600)
    pg.fill('input[name=email]','prind@prove.test'); pg.fill('input[name=password]','fjalekalim1'); pg.click('form button.btn-p'); pg.wait_for_timeout(500)
    pg.fill('input[name=name]','Ardi'); pg.fill('input[name=birth]','2025-01-10'); pg.check('input[name=consent]'); pg.click('button.btn-big'); pg.wait_for_timeout(1200)
    pg.evaluate('''()=>{window.__thene=[];window.SpeechSynthesisUtterance=function(t){this.text=t};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,cancel(){},getVoices:()=>[],speak(u){window.__thene.push(u.text)}}});HPH_VOICE.deviceVoice={lang:'sq'}}''')
    pg.evaluate("__hph.S.view='kid';__hph.S.kid={screen:'lojera'};__hph.render()"); pg.click('[data-a=play][data-v=fjalet-para]'); pg.wait_for_timeout(500)
    w=pg.evaluate("__hph.S.game.items.map(x=>x.target)"); core=pg.evaluate("HPH_DATA.FIRST_W[0].map(x=>x[1])"); print('fjalët', len(w), len(set(w)), 'nga studimi', sum(x in core for x in w))
    pg.evaluate("window.__thene=[]"); pg.click('.firstpic'); pg.click('.firstpic'); pg.wait_for_timeout(200); print('prekja', pg.evaluate("window.__thene.length"), pg.evaluate("window.__thene.every(x=>x===__hph.S.game.items[0].target)")); pg.wait_for_timeout(600); pg.screenshot(path=f'{OUT}/loja.png')
    for k in (0,0,0,2,3,0): pg.click(f'[data-a=score][data-v="{k}"]'); pg.wait_for_timeout(900)
    print('fundi', pg.evaluate("__hph.S.game.done"), 'foto', pg.evaluate("HPH_DATA.FIRST_W.flat().filter(x=>!HPH_FOTO[x[0]]).length"), 'përkthim', pg.evaluate("HPH_DATA.FIRST_W.flat().filter(x=>['g-en','g-de'].some(g=>HPH_I18N.t(x[1],g)===x[1])).map(x=>x[1]).join()"))
    r=pg.evaluate("""async()=>{const s=__hph.S;s.game=null;s.asParent=false;const d=new Date().toISOString().slice(0,10);const x=await __hph.buildLogo(d,d,'',false);s.reports=[{id:'r1',created_at:new Date().toISOString(),summary:x,period_start:d,period_end:d}];s.view='parent';s.openReport='r1';return x.first}""")
    print('raporti', len(r['yes']), len(r['help']), len(r['no']))
    pg.evaluate("const b=document.createElement('button');b.dataset.a='openReport';b.dataset.v='r1';document.getElementById('app').append(b);b.click()"); pg.wait_for_timeout(400)
    c=pg.locator('.card',has_text='I thotë vetë').last; print('kartela', c.count(), r['yes'][0] in c.inner_text()); c.screenshot(path=f'{OUT}/raporti.png')
    print('gjerësia', pg.evaluate('document.documentElement.scrollWidth<=innerWidth'))
finally:
  srv.terminate()
print('\n'.join(errors) or 'pa gabime')

# Tregimi im: zgjedhja kush/çka/ku, fjalia, shënimi i prindit; çdo kombinim ka foto dhe përkthim
import subprocess, time, sys, os
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE); OUT=os.path.join(os.environ.get('HPH_OUT','/tmp/hph-shots'),'tregimi'); os.makedirs(OUT, exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8805','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errors=[]
IT="__hph.S.game.items[__hph.S.game.idx]"
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.add_init_script("try{localStorage.setItem('hph-lang','sq')}catch(e){}")
    pg.route('**/supabase.min.js',lambda r:r.fulfill(body=open(os.path.join(HERE,'mock.js')).read(),content_type='application/javascript')); pg.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    pg.on('pageerror',lambda e:errors.append('PAGEERROR '+str(e)))
    pg.goto('http://localhost:8805/index.html'); pg.wait_for_timeout(600)
    pg.fill('input[name=email]','prind@prove.test'); pg.fill('input[name=password]','fjalekalim1'); pg.click('form button.btn-p'); pg.wait_for_timeout(500)
    pg.fill('input[name=name]','Ardi'); pg.fill('input[name=birth]','2022-06-10'); pg.check('input[name=consent]'); pg.click('button.btn-big'); pg.wait_for_timeout(1200)
    pick=lambda: (pg.locator('[data-a=talePick]').first.click(), pg.wait_for_timeout(120))
    def start(lvl,lang='sq'):
        pg.evaluate("([l,g])=>{__hph.S.game=null;__hph.S.view='kid';__hph.S.kid={screen:'lojera'};__hph.S.child.game_lang=g;__hph.render();__hph.startGame('tregimi-im',undefined,__hph.GEN['tregimi-im'](l))}",[lvl,lang]); pg.wait_for_timeout(200)
    pg.evaluate("__hph.S.view='kid';__hph.S.kid={screen:'lojera'};__hph.render()"); pg.click('[data-a=play][data-v=tregimi-im]'); pg.wait_for_timeout(500); pg.screenshot(path=f'{OUT}/kush.png')
    pick(); pg.wait_for_timeout(300); pg.screenshot(path=f'{OUT}/cka.png'); pg.click('[data-a=taleBack]'); pg.wait_for_timeout(100); nd=pg.evaluate(IT+".ch.length===0 && "+IT+".prompt==='Kush është në tregim?'"); pick(); pick()
    s=pg.inner_text('.talesent'); print('fjalia', len(s.split())>=3 and s.endswith('.'), s); print('ndrysho', nd)
    pg.click('[data-a=score][data-v="0"]'); pg.wait_for_timeout(900); pick(); pick(); pg.click('[data-a=score][data-v="2"]'); pg.wait_for_timeout(900)
    print('rezultatet', pg.evaluate("JSON.stringify(__hph.S.game.results.map(r=>[r.correct,r.prompt]))"), pg.evaluate("__hph.S.game.results[0].item"))
    start(2); pick(); pick(); pg.wait_for_timeout(300); pg.screenshot(path=f'{OUT}/ku.png'); pick(); pg.wait_for_timeout(300); print('niveli 2', ' në ' in pg.inner_text('.talesent')); pg.screenshot(path=f'{OUT}/trego.png', full_page=True)
    start(3); pick(); pick(); pick(); h=pg.locator('.talesent').count()==0; pg.click('[data-a=taleOpen]'); print('niveli 3 e fshehur', h, 'hapet', pg.locator('.talesent').count()==1)
    start(2,'en'); pick(); pick(); pick(); print('en', pg.inner_text('.talesent')); pg.screenshot(path=f'{OUT}/en.png')
    r=pg.evaluate("""()=>{const D=HPH_DATA,bad=[];let n=0;for(const [w,wl,acts] of D.TALE){if(!HPH_FOTO[w])bad.push(w);if(acts.length<3)bad.push(wl);for(const [a,al,pl] of acts){if(!HPH_FOTO[a])bad.push(a);const ps=pl.split(' ');if(ps.length!==3)bad.push(al);for(const x of ps){n++;const P=D.TALE_PL[x];if(!P||!HPH_FOTO[P[0]])bad.push(x);else for(const g of ['g-en','g-de'])for(const t of [wl,al,P[1]])if(HPH_I18N.t(t,g)===t)bad.push(g+t)}}}return [n,[...new Set(bad)]]}"""); print('të gjitha', r[0], 'keq', r[1])
    pg.evaluate('''()=>{window.__thene=[];window.SpeechSynthesisUtterance=function(t){this.text=t};Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,cancel(){},getVoices:()=>[],speak(u){window.__thene.push(u.text)}}});HPH_VOICE.deviceVoice={lang:'sq'}}'''); start(1); pick(); pick(); pg.wait_for_timeout(300)
    print('zëri', pg.evaluate("window.__thene.slice(-1)[0]===document.querySelector('.talesent').textContent")); print('gjerësia', pg.evaluate('document.documentElement.scrollWidth<=innerWidth'))
finally:
  srv.terminate()
print('\n'.join(errors) or 'pa gabime')

# Ngjyrosja: gishti lë ngjyrë, ngjyra mbetet brenda vijave te të vegjlit, mbushja, goma, kthimi; udhëzimi ruhet, e lira jo
import subprocess, time, sys, os
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE); OUT=os.path.join(os.environ.get('HPH_OUT','/tmp/hph-shots'),'ngjyros'); os.makedirs(OUT, exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8803','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errors=[]
PX="""([x,y])=>{const c=document.querySelector('canvas.artcv');const d=c.getContext('2d').getImageData(Math.round(x*2.4),Math.round(y*2.4),1,1).data;return d[3]<128?'-':'#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase()}"""
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    ctx=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=2); pg=ctx.new_page()
    pg.add_init_script("try{localStorage.setItem('hph-lang','sq')}catch(e){}")
    pg.route('**/supabase.min.js',lambda r:r.fulfill(body=open(os.path.join(HERE,'mock.js')).read(),content_type='application/javascript')); pg.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    pg.on('pageerror',lambda e:errors.append('PAGEERROR '+str(e)))
    pg.goto('http://localhost:8803/index.html'); pg.wait_for_timeout(600)
    pg.fill('input[name=email]','prind@prove.test'); pg.fill('input[name=password]','fjalekalim1'); pg.click('form button.btn-p'); pg.wait_for_timeout(500)
    pg.fill('input[name=name]','Ardi'); pg.fill('input[name=birth]','2022-06-10'); pg.check('input[name=consent]'); pg.click('button.btn-big'); pg.wait_for_timeout(1200)
    pg.evaluate("__hph.S.view='kid';__hph.S.kid={screen:'lojera'};__hph.render()"); pg.click('[data-a=play][data-v=ngjyros]'); pg.wait_for_timeout(400)
    print('figura', pg.locator('.artgrid .opt').count()); pg.screenshot(path=f'{OUT}/zgjedhja.png')
    pg.click('[data-a=artPick][data-v=peshku]'); pg.wait_for_timeout(300)
    cdp=ctx.new_cdp_session(pg)
    def drag(pts):
        r=pg.locator('canvas.artcv').bounding_box(); f=lambda q:{'x':r['x']+q[0]*r['width']/300,'y':r['y']+q[1]*r['height']/300}
        cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[f(pts[0])]})
        for a,c in zip(pts,pts[1:]):
            for k in range(1,9): cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[f((a[0]+(c[0]-a[0])*k/8,a[1]+(c[1]-a[1])*k/8))]})
        cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]}); pg.wait_for_timeout(60)
    px=lambda x,y: pg.evaluate(PX,[x,y])
    y0=pg.evaluate('scrollY'); drag([(95,110),(95,290)]); print('gishti', px(95,150), 'jashtë', px(95,270), 'ekrani nuk lëviz', pg.evaluate('scrollY')==y0)
    pg.click('[data-c="#2E9E48"]'); pg.click('[data-t=fill]'); drag([(145,150)]); print('mbushja', px(145,110), px(145,200), 'pjesa tjetër', px(60,110))
    pg.evaluate('__hph.render()'); pg.wait_for_timeout(80); print('pas rivizatimit', px(145,110)); pg.screenshot(path=f'{OUT}/fleta.png')
    pg.click('[data-t=undo]'); print('kthe', px(145,110)); pg.click('[data-t=rub]'); drag([(95,110),(95,190)]); print('goma', px(95,150))
    pg.evaluate("__hph.S.game.items[0].clip=false"); pg.click('[data-c="#2F6FD0"]'); drag([(95,150),(95,280)]); print('pa kufi', px(95,270))
    n0=pg.evaluate("(window.__db.trials||[]).length"); pg.click('.artdone'); pg.wait_for_timeout(2200); print('fundi', pg.evaluate('__hph.S.game.done'), 'pa vlerësim', pg.evaluate("(window.__db.trials||[]).length")==n0)
    for art in pg.evaluate('HPH_ART.ids'): # çdo figurë hapet dhe çdo pjesë e saj mund të mbushet
        pg.evaluate("(a)=>{__hph.startGame('ngjyros');const i=__hph.S.game.items[0];i.art=a;i.tool='fill';__hph.render()}",art); pg.locator('#paint').screenshot(path=f'{OUT}/f-{art}.png')
    pg.evaluate("__hph.startGame('degjo-ngjyros')"); pg.wait_for_timeout(300); pg.screenshot(path=f'{OUT}/degjo.png')
    obj,col=pg.evaluate("__hph.S.game.items[0].ans").split('|')
    pg.click(f'[data-a=artObj][data-v={obj}]', force=True); print('pa ngjyrë', pg.evaluate('__hph.S.game.results.length'), pg.locator('.nudge').count())
    bad=pg.evaluate("__hph.S.game.items[0].objs.find(o=>o!==__hph.S.game.items[0].ans.split('|')[0])"); pg.click(f'[data-a=artCol][data-v="{col}"]', force=True); pg.click(f'[data-a=artObj][data-v={bad}]', force=True); print('gabim', pg.evaluate("JSON.stringify(__hph.S.game.results.map(r=>[r.correct,r.prompt]))"), pg.locator('.hint').count())
    pg.click(f'[data-a=artCol][data-v="{col}"]', force=True); pg.click(f'[data-a=artObj][data-v={obj}]', force=True); pg.wait_for_timeout(200); pg.screenshot(path=f'{OUT}/degjo-ok.png'); pg.wait_for_timeout(1700)
    obj,col=pg.evaluate("__hph.S.game.items[1].ans").split('|'); pg.click(f'[data-a=artCol][data-v="{col}"]', force=True); pg.click(f'[data-a=artObj][data-v={obj}]', force=True); pg.wait_for_timeout(1900)
    print('udhëzimi', pg.evaluate("JSON.stringify([__hph.S.game.idx,...__hph.S.game.results.map(r=>r.correct)])"), 'gjerësia', pg.evaluate('document.documentElement.scrollWidth<=innerWidth'))
    pg.evaluate("__hph.S.game=null;__hph.S.child.game_lang='de';__hph.S.kid={screen:'lojera'};__hph.render()"); pg.click('[data-a=play][data-v=degjo-ngjyros]'); pg.wait_for_timeout(300); print('de', pg.inner_text('.prompt span')); pg.screenshot(path=f'{OUT}/degjo-de.png')
finally:
  srv.terminate()
print('\n'.join(errors) or 'pa gabime')

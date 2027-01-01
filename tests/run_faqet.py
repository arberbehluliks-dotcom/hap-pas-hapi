# Faqet publike pa kyçje: lidhjet, çmimi i fshehur derisa të zgjidhet shteti (i njëjtë me app-in), hyrja te prova nga faqja, gjuha e lojërave në provë.
import subprocess, time, sys, os, re, threading
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE); OUT=os.path.join(os.environ.get('HPH_OUT','/tmp/hph-shots'),'faqet'); os.makedirs(OUT, exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8797','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errors=[]; U='http://localhost:8797/'
def ctx(b, w=390, h=780, dpr=1):
    c=b.new_context(viewport={'width':w,'height':h}, device_scale_factor=dpr, timezone_id='Europe/Belgrade'); g=c.new_page()
    g.route('**/supabase.min.js',lambda r:r.fulfill(body=open(os.path.join(HERE,'mock.js')).read(),content_type='application/javascript'))
    g.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    g.on('pageerror',lambda e:errors.append('PAGEERROR '+str(e))); return g
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    for L,suf in (('sq',''),('en','-en'),('de','-de')):
        g=ctx(b)
        for n in ('rreth','kthimi','kushtet','politika'):
            r=g.goto(f'{U}{n}{suf}.html'); g.wait_for_timeout(150)
            if r.status!=200: errors.append(f'{n}{suf} {r.status}')
            if g.evaluate('document.documentElement.scrollWidth>innerWidth'): errors.append(f'{n}{suf}: del nga ekrani')
            if g.evaluate('[...document.images].some(i=>!i.complete||!i.naturalWidth)'): errors.append(f'{n}{suf}: mungon foto')
            for h in g.evaluate("[...document.querySelectorAll('a')].map(a=>a.getAttribute('href'))"):
                if not h.startswith('http') and not h.startswith('./') and not os.path.exists(os.path.join(ROOT,h.split('#')[0])): errors.append(f'{n}{suf}: lidhje e prishur {h}')
            if n in ('rreth','kthimi'): g.screenshot(path=f'{OUT}/{n}{suf}.png', full_page=True)
        g.goto(f'{U}rreth{suf}.html'); hid='€' not in g.inner_text('main'); got={}
        for c in g.evaluate("HPH_CONFIG.shtetet.map(x=>x[0])"):
            bt=g.locator(f'.sh button[data-c="{c}"]')
            if bt.count(): bt.click()
            else: g.select_option('#sel', c)
            got[c]=g.inner_text('#cm b')
        g.click('.sh button[data-c="Zvicër"]'); g.locator('#cmimi').screenshot(path=f'{OUT}/cmimi{suf}.png')
        g.click('a.btn'); g.wait_for_timeout(700); v=g.evaluate('[__hph.S.view, HPH_I18N.lang, location.search+location.hash].join(" ")')
        app=g.evaluate("(cs)=>cs.map(c=>{__hph.S.abShtet=c;__hph.S.view='abonimi';__hph.render();return document.querySelector('.pp').innerText})", list(got))
        g.evaluate("__hph.S.view='demo';__hph.render()"); g.click('[data-v=b2]'); g.wait_for_timeout(400)
        gl=[g.evaluate('__hph.S.child.game_lang')]; g.screenshot(path=f'{OUT}/prova{suf}.png', full_page=True)
        g.click('[data-v=me-trego]'); g.wait_for_timeout(500); gl.append(g.inner_text('#app').split('\n')[1])
        g.evaluate("__hph.S.game=null;__hph.S.view='demo';__hph.render()"); 
        if g.locator('.langchips').count(): errors.append(f'{L}: gjuha del edhe pas fillimit')
        g.click('[data-a=demoBand]'); g.click(f'[data-a=demoLang][data-v={"de" if L=="sq" else "sq"}]'); g.screenshot(path=f'{OUT}/fillimi{suf}.png'); g.click('[data-v=b2]'); g.wait_for_timeout(300); g.click('[data-a=demoTest]'); g.wait_for_timeout(400); gl.append(g.evaluate('__hph.S.game.items.length+" "+__hph.S.child.game_lang'))
        # asnjë pyetje dy herë brenda një loje (përveç ushtrimeve ku përsëritja është vetë ushtrimi)
        rep=g.evaluate('''()=>{const H=__hph,out=[];const ok=['ngjyros','rendit-dy-here','prit-sinjalin','flluskat','ndiq-vijen','l-lojerat'];for(const id of Object.keys(H.GEN)){if(ok.includes(id))continue;const ms=(H.modesOf(id)||[]).map(m=>m[0]);for(const m of ms.length?ms:[null])for(const l of [1,2,3])for(let r=0;r<4;r++){H.S.pmode=m;const its=H.GEN[id](l);const k=its.map(i=>[i.prompt,i.ans??'',i.target??'',i.hint??'',i.story??'',JSON.stringify(i.show||i.obj||i.vis||'')].join('~'));if(new Set(k).size<k.length||its.length<2)out.push(id+'/'+m+' '+its.length)}}return [...new Set(out)]}''')
        if rep: errors.append(f'{L}: përsëritje {rep}')
        print(L, 'fshehur', hid, 'njësoj me app-in', app==list(got.values()), got['Kosovë'], got['Gjermani'], got['Zvicër'], got['Shtet tjetër'], '|', v, '|', ' / '.join(gl)); g.context.close()
finally:
  srv.terminate()
print('\n'.join(errors) or 'pa gabime')

# Moshat sipas standardeve 0–6 dhe siguria e sendeve të vogla: «I madh / i vogël» nga 1½–3, majtas/djathtas vetëm nga 5 vjeç
import subprocess, time, sys, os
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE)
srv=subprocess.Popen([sys.executable,'-m','http.server','8807','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
errors=[]
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':390,'height':844})
    pg.add_init_script("try{localStorage.setItem('hph-lang','sq')}catch(e){}")
    pg.route('**/supabase.min.js',lambda r:r.fulfill(body=open(os.path.join(HERE,'mock.js')).read(),content_type='application/javascript')); pg.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    pg.on('pageerror',lambda e:errors.append('PAGEERROR '+str(e)))
    pg.goto('http://localhost:8807/index.html'); pg.wait_for_timeout(600)
    pg.fill('input[name=email]','prind@prove.test'); pg.fill('input[name=password]','fjalekalim1'); pg.click('form button.btn-p'); pg.wait_for_timeout(500)
    pg.fill('input[name=name]','Ardi'); pg.fill('input[name=birth]','2025-01-10'); pg.check('input[name=consent]'); pg.click('button.btn-big'); pg.wait_for_timeout(1200)
    def nis(band, gid, lvl=None):
      pg.evaluate("([t,g,l])=>{const s=__hph.S;s.child.track=t;s.sp=l?[{game_id:g,recent_pct:95}]:[];s.game=null;s.view='kid';s.kid={screen:'lojera'};__hph.render()}",[band,gid,lvl])
    nis('b1','madh-vogel'); bad=0; n=set()
    for _ in range(12):
      nis('b1','madh-vogel'); pg.click('[data-a=play][data-v=madh-vogel]'); pg.wait_for_timeout(120)
      it=pg.evaluate("__hph.S.game.items.map(x=>[x.prompt||'',(x.options||x.opts||[]).length])"); n.add(len(it)); bad+=sum(('gotë' in str(x[0])) or x[1]!=3 for x in it)
    pg.screenshot(path='/tmp/madh.png'); print('1½–3 madhësia', sorted(n), 'keq', bad, it[0])
    for band in ('b2','b3'):
      c=pg.evaluate("""(t)=>{const s=__hph.S;s.child.track=t;s.sp=[{game_id:'l-konceptet2',recent_pct:95}];let k=0;for(const m of ['r','e','g'])for(let i=0;i<60;i++){const x=__hph.libItems('l-konceptet2',m,[...Object.values(HPH_DATA.LIBRI.M)].find(q=>q.id==='l-konceptet2').modes[m],3);if(!x.length)return 'bosh';k+=x.filter(y=>/majtas|djathtas|djathtë/i.test(y.prompt||y.p||'')).length}return k}""",band); print('majtas', band, c if isinstance(c,str) else c>0)
    # siguria: nën 3 vjeç asnjë send i vogël, magnet, llastik a gërshërë, edhe kur grupi është ndryshuar me dorë
    siguria="""([t,lindja])=>{const s=__hph.S;s.child.track=t;s.child.birth_date=lindja;let bad=0,warn=0,n=0;for(const id of ['l-motorika-fine','l-vizuale']){const md=[...Object.values(HPH_DATA.LIBRI.M)].find(q=>q.id===id).modes;const m=md.e||md.p;for(let i=0;i<80;i++)for(const x of __hph.libItems(id,'e',m,3)){n++;if(/vogla|vogël|Rruaz|Perla|magnet|Llastik|gërshër|Hanoit|Shkopinj|kapëse|Kapëset/.test(x.prompt))bad++;if(x.warn)warn++}}return [n>0,bad>0,warn>0]}"""
    print('siguria b1', *pg.evaluate(siguria,['b1','2025-01-10'])); print('siguria 2 vjeç te b2', *pg.evaluate(siguria,['b2','2025-01-10'])); print('siguria 4 vjeç', *pg.evaluate(siguria,['b2','2022-06-01']))
    pg.evaluate("()=>{const s=__hph.S;s.child.track='b2';s.child.birth_date='2022-06-01';const md=[...Object.values(HPH_DATA.LIBRI.M)].find(q=>q.id==='l-motorika-fine').modes.e;let it;for(let i=0;i<200&&!it;i++)it=__hph.libItems('l-motorika-fine','e',md,3).find(x=>/magnet/.test(x.prompt));__hph.startGame('l-motorika-fine','loje',[it]);}"); pg.wait_for_timeout(500)
    print('paralajmërimi', pg.locator('.safe').count(), 'gjerësia', pg.evaluate('document.documentElement.scrollWidth<=innerWidth')); pg.screenshot(path='/tmp/safe.png')
    print('kërkesat', pg.evaluate("[...Object.values(HPH_DATA.LIBRI.M)].find(q=>q.id==='l-funksioni').modes.k.items.filter(x=>/thik|gërshër|sholj|shtrat|duhet ngjyrat/.test(x.p+x.hint)).length"))
    print('trupi', pg.evaluate("[...Object.values(HPH_DATA.LIBRI.M)].find(q=>q.id==='l-trupi').modes.ins.items.map(x=>x.p).join(' ')"))
    print('përkthimi', pg.evaluate("[...Object.values(HPH_DATA.LIBRI.M)].flatMap(q=>/motorika|vetekujdesi|vizuale|trupi/.test(q.id)?Object.values(q.modes).flatMap(m=>m.items||[]):[]).flatMap(x=>[x.p,x.hint,x.warn]).filter(x=>x&&['g-en','g-de'].some(g=>HPH_I18N.t(x,g)===x)).filter((x,i,l)=>l.indexOf(x)===i).join(' | ')"))
finally:
  srv.terminate()
print('\n'.join(errors) or 'pa gabime')

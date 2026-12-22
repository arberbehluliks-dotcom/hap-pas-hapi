# Numëron, për çdo lojë dhe mënyrë, pyetjet me prekje që kanë më pak se 3 figura.
import subprocess, time, sys, os, json
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
srv=subprocess.Popen([sys.executable,'-m','http.server','8799','--directory',ROOT],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    page=b.new_page(); page.add_init_script("try{localStorage.setItem('hph-lang','sq')}catch(e){}")
    page.route('**/supabase.min.js',lambda r:r.fulfill(body=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mock.js')).read(),content_type='application/javascript'))
    page.route('https://fonts.googleapis.com/**',lambda r:r.abort())
    page.goto('http://localhost:8799/index.html'); page.wait_for_timeout(800)
    page.fill('input[name=email]','prind@prove.test'); page.fill('input[name=password]','fjalekalim1'); page.click('form button.btn-p'); page.wait_for_timeout(500)
    page.fill('input[name=name]','Ardi'); page.fill('input[name=birth]','2022-06-10'); page.check('input[name=consent]'); page.click('button.btn-big'); page.wait_for_timeout(1200)
    res=page.evaluate("""() => { const H=__hph, out={}; const ALLOW = /👍|👎|Po \\/ Jo|po apo jo/i;
      for (const gid of Object.keys(H.GEN)) { const modes = H.modesOf(gid); const mk = modes.length ? modes.map(m=>m[0]) : [null];
        for (const m of mk) { H.S.pmode = m; for (const lv of [1,2,3]) { let items=[]; try { for (let r=0;r<4;r++) items = items.concat(H.GEN[gid](lv, 8) || []); } catch(e) { out[gid+'/'+m] = 'GABIM '+e.message; continue; }
          for (const it of items) { if (it.type !== 'pick') continue; const n = (it.opts||[]).length; if (n >= 3) continue;
            const txt = JSON.stringify(it.opts.map(o=>o.label||o.txt||'')); if (ALLOW.test(txt) || ALLOW.test(it.prompt||'')) continue;
            const k = gid+'/'+m; out[k] = out[k] || {n, ex: it.prompt}; } } } }
      return out; }""")
    for k,v in sorted(res.items()): print(k, v)
    print('GJITHSEJ', len(res))
finally: srv.terminate()

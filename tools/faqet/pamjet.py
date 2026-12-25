# Pamjet e app-it për faqet publike: faqet/loja-<gjuha>.webp dhe faqet/orari-<gjuha>.webp (databazë e simuluar, pa të dhëna të vërteta).
import subprocess, time, sys, os, io
from playwright.sync_api import sync_playwright
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); s=subprocess.Popen([sys.executable,'-m','http.server','8899','--directory',R],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
    for L in ('sq','en','de'):
      g=b.new_context(viewport={'width':390,'height':700},device_scale_factor=1.5,timezone_id='Europe/Belgrade').new_page()
      g.route('**/supabase.min.js',lambda r:r.fulfill(body=open(R+'/tests/mock.js').read(),content_type='application/javascript'))
      g.goto(f'http://localhost:8899/index.html?gj={L}#prove'); g.wait_for_timeout(700); g.click('[data-v=b2]'); g.wait_for_timeout(500)
      def ruaj(n): g.wait_for_timeout(1200); Image.open(io.BytesIO(g.screenshot())).convert('RGB').save(f'{R}/faqet/{n}-{L}.webp', quality=82, method=6)
      g.evaluate("""()=>{let i=7;const r=Math.random;Math.random=()=>{i=(i*16807)%2147483647;return i/2147483647};__hph.S.kid={screen:'lojera'};__hph.S.pmode='r';__hph.startGame('me-trego');Math.random=r}"""); ruaj('loja')
      g.evaluate("__hph.S.game=null;__hph.S.view='demo';__hph.render()"); g.click('[data-a=demoRoutine]'); ruaj('orari')
finally: s.terminate()

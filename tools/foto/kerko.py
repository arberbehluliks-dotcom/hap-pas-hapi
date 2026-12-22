# Kërkon foto me licencë të lirë për çdo koncept të foto/lista.json dhe bën fletë kontrolli.
# Burimet: Wikimedia Commons (API publik) dhe Openverse (pa çelës). Pranohen vetëm CC0 dhe domeni publik.
import json, os, re, sys, time, io, urllib.parse, urllib.request, urllib.error
from PIL import Image, ImageDraw, ImageFont
UA = 'HapPasHapi-foto/1.0 (https://github.com/arberbehluliks-dotcom/hap-pas-hapi)'
# Vetëm foto pa të drejta autori dhe pa detyrim përmendjeje: CC0 ose domen publik
OK_LIC = re.compile(r'^(cc0|cc-zero|public domain|pd\b|pd-|pdm)', re.I)
def get(url, tries=3):
    for t in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=40) as r: return r.read()
        except Exception as e:
            if t == tries - 1: print('  gabim', url[:90], e); return None
            time.sleep(30 if '429' in str(e) else 3 * (t + 1))
def strip(h): return re.sub(r'<[^>]+>', '', h or '').strip()[:160]
def commons(q, n=8):
    u = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode({'action': 'query', 'format': 'json', 'generator': 'search', 'gsrsearch': q + ' filetype:bitmap', 'gsrnamespace': 6, 'gsrlimit': 40, 'prop': 'imageinfo', 'iiprop': 'url|extmetadata|size|mime', 'iiurlwidth': 320})
    out = []; PG = {}; cont = {}
    for _ in range(6):  # përgjigjja vjen me pjesë: lexo edhe vazhdimin
        raw = get(u + ('&' + urllib.parse.urlencode(cont) if cont else ''))
        if not raw: break
        j = json.loads(raw)
        for w in (15, 40):
            if 'error' not in j: break
            print('  përgjigjja:', str(j['error'])[:160]); time.sleep(w); raw = get(u + ('&' + urllib.parse.urlencode(cont) if cont else '')); j = json.loads(raw or '{}')
        if j.get('warnings'): print('  vërejtje:', str(j['warnings'])[:200])
        for pid, p in j.get('query', {}).get('pages', {}).items(): PG.setdefault(pid, {}).update(p)
        cont = j.get('continue') or {}
        if not cont or 'gsroffset' in cont and 'iicontinue' not in cont and 'iistart' not in cont: break
        time.sleep(0.5)
    pages = sorted(PG.values(), key=lambda p: p.get('index', 99))
    print('  ', q[:50], '→', len(pages), 'faqe', sum(1 for p in pages if p.get('imageinfo')), 'me info')
    for p in pages:
        ii = (p.get('imageinfo') or [{}])[0]; md = ii.get('extmetadata', {})
        lic = (md.get('LicenseShortName', {}) or {}).get('value', '')
        if ii.get('mime') not in ('image/jpeg', 'image/png') or ii.get('width', 0) < 500 or not OK_LIC.match(lic.strip()): continue
        out.append({'src': 'commons', 'title': p['title'], 'thumb': ii.get('thumburl'), 'full': ii.get('url'), 'page': ii.get('descriptionurl'), 'license': lic,
                    'license_url': (md.get('LicenseUrl', {}) or {}).get('value', ''), 'author': strip((md.get('Artist', {}) or {}).get('value', '')), 'w': ii.get('width'), 'h': ii.get('height')})
        if len(out) >= n: break
    return out
OV = {'fail': 0}
T0 = time.time(); NEW = []
def openverse(q, n=8):
    if OV['fail'] >= 2: return []  # burimi na ka kufizuar: vazhdo vetëm me Commons
    u = 'https://api.openverse.org/v1/images/?' + urllib.parse.urlencode({'q': q, 'license': 'cc0,pdm', 'category': 'photograph', 'page_size': 20, 'mature': 'false'})
    raw = None
    for t in range(1):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': UA}), timeout=25) as r: raw = r.read(); OV['fail'] = 0; break
        except urllib.error.HTTPError as e:
            print('  openverse', e.code); OV['fail'] += 1
        except Exception as e: print('  openverse', e); OV['fail'] += 1
    out = []
    if not raw: return out
    for r in json.loads(raw).get('results', []):
        if (r.get('width') or 0) and r['width'] < 500: continue
        out.append({'src': 'openverse', 'title': r.get('title') or '', 'thumb': r.get('thumbnail'), 'full': r.get('url'), 'page': r.get('foreign_landing_url'),
                    'license': ('CC0' if r.get('license') == 'cc0' else 'Public domain' if r.get('license') == 'pdm' else f"CC {r.get('license','').upper()} {r.get('license_version','')}"),
                    'license_url': r.get('license_url', ''), 'author': r.get('creator') or '', 'w': r.get('width'), 'h': r.get('height')})
        if len(out) >= n: break
    return out
def main():
    L = json.load(open('foto/lista.json')); cpath = 'foto/kandidatet.json'
    C = json.load(open(cpath)) if os.path.exists(cpath) else {}
    redo = set(json.load(open('foto/rikerko.json'))) if os.path.exists('foto/rikerko.json') else set()
    DONE = set(json.load(open('foto/zgjedhjet.json'))) if os.path.exists('foto/zgjedhjet.json') else set()
    for e in L:
        k = e['k']
        if k in DONE: continue
        if time.time() - T0 > 20 * 60: print('koha mbaroi; pjesa tjetër herën tjetër'); break
        print('kërkoj', k, '·', e['q'])
        simple = re.sub(r'\s*(white background|close up)\s*', ' ', e['q']).strip()
        seen, c = set(), []
        for x in commons(simple + ' unsplash haswbstatement:P275=Q6938433', 5) + commons(simple + ' haswbstatement:P275=Q6938433', 8) + commons(simple + ' pixabay haswbstatement:P275=Q6938433', 3) + openverse(simple, 6):
            if x['page'] in seen: continue
            seen.add(x['page']); c.append(x)
        time.sleep(1)
        C[k] = {'q': e['q'], 'c': c}; NEW.append(k); print('   ', len(c))
        json.dump(C, open(cpath, 'w'), ensure_ascii=False, indent=0)
    json.dump(C, open(cpath, 'w'), ensure_ascii=False, indent=0)
    # fletët e kontrollit: 8 koncepte për fletë, deri në 12 figura për koncept
    fresh = set(NEW); os.makedirs('foto/fleta', exist_ok=True)
    for f in os.listdir('foto/fleta'): os.remove(os.path.join('foto/fleta', f))
    try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18); small = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 22)
    except Exception: font = small = ImageFont.load_default()
    keys = [e['k'] for e in L if e['k'] in fresh and C.get(e['k'], {}).get('c')]; T = 150
    for s in range(0, len(keys), 8):
        part = keys[s:s + 8]; sheet = Image.new('RGB', (12 * (T + 6) + 6, len(part) * (T + 36) + 6), 'white'); d = ImageDraw.Draw(sheet)
        for r, k in enumerate(part):
            y = 6 + r * (T + 36); d.text((8, y), f"{k}  ·  {C[k]['q']}", fill='black', font=font)
            for i, c in enumerate(C[k]['c'][:12]):
                x = 6 + i * (T + 6); raw = get(c['thumb']) if c.get('thumb') else None; time.sleep(0.4)
                if raw:
                    try:
                        im = Image.open(io.BytesIO(raw)).convert('RGB'); im.thumbnail((T, T)); sheet.paste(im, (x + (T - im.width) // 2, y + 26 + (T - im.height) // 2))
                    except Exception: pass
                d.rectangle([x, y + 26, x + 30, y + 52], fill='black'); d.text((x + 5, y + 27), str(i), fill='yellow', font=small)
        sheet.save(f'foto/fleta/fleta-{s // 8:02d}.jpg', quality=80)
    print('fletë:', len(os.listdir('foto/fleta')))
main()

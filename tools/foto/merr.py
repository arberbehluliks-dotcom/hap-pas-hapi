# Shkarkon fotot e zgjedhura (foto/zgjedhjet.json: {"molle": 2, ...}) dhe i bën katrorë 512 px në WebP.
import json, os, io, time, urllib.request
from PIL import Image
UA = 'HapPasHapi-foto/1.0 (https://github.com/arberbehluliks-dotcom/hap-pas-hapi)'
def get(url):
    for t in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60) as r: return r.read()
        except Exception as e:
            if t == 2: print('gabim', url[:90], e); return None
            time.sleep(4)
C = json.load(open('foto/kandidatet.json')); Z = json.load(open('foto/zgjedhjet.json'))
L = {e['k']: e for e in json.load(open('foto/lista.json'))}
B = json.load(open('foto/burimet.json')) if os.path.exists('foto/burimet.json') else {}
os.makedirs('foto/img', exist_ok=True)
for k, i in Z.items():
    if not isinstance(i, int) or k not in C or i >= len(C[k]['c']): continue
    c = C[k]['c'][i]
    if B.get(k, {}).get('page') == c['page'] and os.path.exists(f'foto/img/{k}.webp'): continue
    url = c['full']
    if c['src'] == 'commons' and c.get('thumb'): url = c['thumb'].replace('/320px-', '/900px-') if '/320px-' in c['thumb'] else c['full']
    raw = get(url) or get(c['full'])
    if not raw: continue
    im = Image.open(io.BytesIO(raw)).convert('RGB'); im.thumbnail((470, 470), Image.LANCZOS)
    out = Image.new('RGB', (512, 512), 'white'); out.paste(im, ((512 - im.width) // 2, (512 - im.height) // 2))
    out.save(f'foto/img/{k}.webp', 'WEBP', quality=80, method=6)
    B[k] = {'n': L[k]['n'], 'keys': L[k]['keys'], 'title': c['title'], 'author': c['author'], 'license': c['license'], 'license_url': c['license_url'], 'page': c['page'], 'src': c['src']}
    print('ok', k, c['license'])
for k in list(B):
    if k not in Z or not isinstance(Z[k], int): B.pop(k); p = f'foto/img/{k}.webp'; os.path.exists(p) and os.remove(p)
json.dump(B, open('foto/burimet.json', 'w'), ensure_ascii=False, indent=1)
print('gjithsej', len(B))

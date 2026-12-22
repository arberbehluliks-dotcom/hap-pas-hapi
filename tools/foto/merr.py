# Shkarkon fotot e zgjedhura (foto/zgjedhjet.json: {"molle": 2, ...}) dhe i bën katrorë 512 px në WebP.
import json, os, io, time, urllib.request
from PIL import Image, ImageOps, ImageChops
UA = 'HapPasHapi-foto/1.0 (https://github.com/arberbehluliks-dotcom/hap-pas-hapi)'
def get(url):
    for t in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60) as r: return r.read()
        except Exception as e:
            if t == 2: print('gabim', url[:90], e); return None
            time.sleep(30 if '429' in str(e) else 4)
C = json.load(open('foto/kandidatet.json')); Z = json.load(open('foto/zgjedhjet.json'))
L = {e['k']: e for e in json.load(open('foto/lista.json'))}
B = json.load(open('foto/burimet.json')) if os.path.exists('foto/burimet.json') else {}
os.makedirs('foto/img', exist_ok=True)
for k, c in Z.items():
    if k not in L: continue
    if B.get(k, {}).get('page') == c['page'] and os.path.exists(f'foto/img/{k}.webp'): continue
    import re
    url = re.sub(r'/\d+px-', '/960px-', c['thumb']) if c['src'] == 'commons' and c.get('thumb') else c['full']
    time.sleep(1)
    raw = get(url) or get(c['full'])
    if not raw: continue
    im = Image.open(io.BytesIO(raw)); im = ImageOps.exif_transpose(im)
    if im.mode in ('RGBA', 'LA', 'P'):  # sfondi i tejdukshëm bëhet i bardhë
        im = im.convert('RGBA'); bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im); im = bg
    im = im.convert('RGB')
    # hiq hapësirën e bardhë rreth sendit, që figura të duket më e madhe
    d = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).convert('L').point(lambda v: 255 if v > 38 else 0)
    bb = d.getbbox()
    if bb and (bb[2] - bb[0]) > im.width * .12 and (bb[3] - bb[1]) > im.height * .12:
        m = int(max(im.size) * .02); im = im.crop((max(0, bb[0] - m), max(0, bb[1] - m), min(im.width, bb[2] + m), min(im.height, bb[3] + m)))
    s = 476 / max(im.size); im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
    out = Image.new('RGB', (512, 512), 'white'); out.paste(im, ((512 - im.width) // 2, (512 - im.height) // 2))
    out.save(f'foto/img/{k}.webp', 'WEBP', quality=80, method=6)
    B[k] = {'n': L[k]['n'], 'keys': L[k]['keys'], 'title': c['title'], 'author': c['author'], 'license': c['license'], 'license_url': c['license_url'], 'page': c['page'], 'src': c['src']}
    print('ok', k, c['license'])
for k in list(B):
    if k not in Z: B.pop(k); p = f'foto/img/{k}.webp'; os.path.exists(p) and os.remove(p)
json.dump(B, open('foto/burimet.json', 'w'), ensure_ascii=False, indent=1)
print('gjithsej', len(B))

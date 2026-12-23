# Merr fotot e zgjedhura nga dega foto-burim (foto/img + foto/burimet.json) dhe i fut në app:
# foto/<slug>.webp, foto/foto.js (çelësi → slug) dhe foto-burimet.html (lista e burimeve).
# Përdorimi: python3 tools/foto/ndertoj.py /rruga/te/foto-burim /rruga/te/foto-ai
# Dega foto-ai (dosja ai/) ka fotot e krijuara me AI nga pronari i app-it; ato zëvendësojnë fotot e gjetura në internet.
import json, os, re, sys, html, urllib.parse
from PIL import Image, ImageChops
src = sys.argv[1]; here = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
B = json.load(open(os.path.join(src, 'foto', 'burimet.json'), encoding='utf-8'))
dst = os.path.join(here, 'foto'); os.makedirs(dst, exist_ok=True)
for f in os.listdir(dst):
    if f.endswith('.webp') and f[:-5] not in B: os.remove(os.path.join(dst, f))
M = {}
AI = os.path.join(sys.argv[2], 'ai') if len(sys.argv) > 2 else ''
# Këtu fotoja reale mbetet, sepse ajo e krijuar me AI tregon send tjetër nga ai që thotë loja:
# arra = kikirikë (jo arra), papuce = sandale vere (jo pantofla dimri).
MBAJ = {'arra', 'papuce'}
# Motorri dhe gota e zbrazët marrin foton reale; trotineti dhe gota e mbushur marrin foton e re.
B['motorr'] = {**B['skuter'], 'n': 'motorr', 'img': 'skuter', 'keys': ['🛵'], 'real': 1}
B['gote-bosh'] = {**B['gote'], 'n': 'gotë e zbrazët', 'img': 'gote', 'keys': ['cupEmpty'], 'real': 1}
B['skuter'] = {**B['skuter'], 'n': 'trotinet', 'keys': ['🛴']}
B['gote'] = {**B['gote'], 'keys': ['cup', 'cupFull']}
B['liber'] = {**B['liber'], 'keys': B['liber']['keys'] + ['📘']}
def emri(a):
    # disa emra autorësh vijnë të koduar si %20 ose %u0144
    a = re.sub(r'%u([0-9A-Fa-f]{4})', lambda m: chr(int(m[1], 16)), a or '')
    return urllib.parse.unquote(a)
# këta çelësa përdoren në app me kuptim tjetër nga fotoja (p.sh. «jacket» = pelerinë shiu, «sun» = mot me diell)
SKIP = {'sun', 'rain', 'snow', '🌞', '⛄', 'jacket', 'music', '🎵', '✏️',
        '🌱', '🐣'}  # «mbjellim farën» dhe «çelet veza»: bima e rritur dhe zogthi do ta ngatërronin radhën
B = {k: b for k, b in B.items() if any(x not in SKIP for x in b['keys'])}
for k, b in B.items():
    # hiq kornizën e bardhë, që fotoja ta mbushë kartelën
    f = os.path.join(AI, k + '.webp') if AI and k not in MBAJ and not b.get('real') else ''
    if f and os.path.exists(f):
        b.update(author='Krijuar me AI (ChatGPT)', license='Krijuar me AI', page='')
        im = Image.open(f).convert('RGB').point(lambda v: min(255, round(v * 255 / 249)))  # sfondi krejt i bardhë
    else: im = Image.open(os.path.join(src, 'foto', 'img', b.get('img', k) + '.webp')).convert('RGB')
    bb = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).convert('L').point(lambda v: 255 if v > 12 else 0).getbbox()
    (im.crop(bb) if bb else im).save(os.path.join(dst, k + '.webp'), 'WEBP', quality=82, method=6)
    for key in b['keys']:
        if key not in SKIP: M[key] = k
open(os.path.join(dst, 'foto.js'), 'w', encoding='utf-8').write(
    '// Fotot reale: çelësi i figurës (emri i ikonës ose emoji) → skedari në foto/. Gjenerohet nga tools/foto/ndertoj.py.\n'
    'window.HPH_FOTO = ' + json.dumps(M, ensure_ascii=False, indent=0) + ';\n')
burimi = lambda b: f"<a href=\"{html.escape(b['page'])}\" rel=\"noopener\">burimi</a>" if b['page'] else '—'
rows = ''.join(f"<tr><td><img src=\"foto/{k}.webp\" alt=\"\" width=\"56\" height=\"56\" loading=\"lazy\"></td><td>{html.escape(b['n'])}</td><td>{html.escape(emri(b['author']) or '—')}</td><td>{html.escape(b['license'])}</td><td>{burimi(b)}</td></tr>" for k, b in sorted(B.items()))
page = f"""<!doctype html><html lang="sq"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Burimet e fotove · Hap pas Hapi</title>
<style>body{{font-family:system-ui,sans-serif;max-width:860px;margin:0 auto;padding:20px;color:#1E2B3A;background:#F6F4EF}}table{{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden}}td,th{{padding:6px 8px;border-bottom:1px solid #eee;text-align:left;font-size:14px}}img{{border-radius:8px;object-fit:contain;background:#fff}}</style></head>
<body><a href="./">← Kthehu te app-i</a><h1>Burimet e fotove</h1>
<p>Shumica e fotove janë krijuar me inteligjencë artificiale (AI) për këtë app dhe nuk tregojnë persona të vërtetë. Fotot e tjera janë në domen publik ose me licencën CC0: mund të përdoren lirisht, edhe për qëllime tregtare. I përmendim autorët dhe burimet nga respekti.</p>
<table><tr><th></th><th>Fjala</th><th>Autori</th><th>Licenca</th><th></th></tr>{rows}</table></body></html>"""
open(os.path.join(here, 'foto-burimet.html'), 'w', encoding='utf-8').write(page)
print('foto:', len(B), '· çelësa:', len(M))

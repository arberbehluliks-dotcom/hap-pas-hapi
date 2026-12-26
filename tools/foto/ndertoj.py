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
# Emrat ku duhet të mbetet fotoja e vjetër, kur ajo e krijuar me AI tregon send tjetër nga ai që thotë loja.
MBAJ = set()
# Motorri dhe gota e zbrazët marrin foton reale; trotineti dhe gota e mbushur marrin foton e re.
B['motorr'] = {**B['skuter'], 'n': 'motorr', 'img': 'skuter', 'keys': ['🛵']}
B['gote-bosh'] = {**B['gote'], 'n': 'gotë e zbrazët', 'img': 'gote', 'keys': ['cupEmpty']}
B['skuter'] = {**B['skuter'], 'n': 'trotinet', 'keys': ['🛴']}
B['gote'] = {**B['gote'], 'keys': ['cup', 'cupFull']}
B['hene']['keys'] = B['hene']['keys'] + ['moon']; B['vesh']['keys'] = B['vesh']['keys'] + ['ear']
B['cezme-hapur']['keys'] = B['cezme-hapur']['keys'] + ['🚰']
B['xhakete']['keys'] = B['xhakete']['keys'] + ['coat']
B['liber'] = {**B['liber'], 'keys': B['liber']['keys'] + ['📘']}
# Fotot që nuk i kishim fare: skedari → (fjala, çelësat). Vlejnë edhe për çelësat që SKIP ua ndalon fotove të vjetra.
TE_REJA = {
 'pune-mesuesja': ('mësuesja', '👩‍🏫'), 'pune-mjeku': ('mjeku', '🧑‍⚕️'), 'pune-polici': ('polici', '👮'), 'pune-kuzhinieri': ('kuzhinieri', '🧑‍🍳'),
 'pune-zjarrfikesi': ('zjarrfikësi', '🧑‍🚒'), 'pune-mekaniku': ('mekaniku', '🧑‍🔧'), 'pune-frizerja': ('frizerja', '💇'), 'pune-piloti': ('piloti', '🧑‍✈️'),
 'pune-postieri': ('postieri', '👨✉️'), 'pune-veterinarja': ('veterinarja', '🐶🩺'), 'pune-futbollisti': ('futbollisti', '⚽🏃'), 'pune-shitesja': ('shitësja', '🛒🧑'),
 'pune-shoferi': ('shoferi', '🚌🧑'), 'pune-kamarieri': ('kamarieri', '🤵'),
 'po-pi': ('po pi', '🧒🥛'), 'po-ha': ('po ha', '🧒🍽️ eat'), 'po-fle': ('po fle', '🛌 sleep'), 'po-vrapon': ('po vrapon', '🏃 run'), 'po-qan': ('po qan', '😭'),
 'po-qesh': ('po qesh', '😂'), 'po-kercen': ('po kërcen', '🤸'), 'po-lexon': ('po lexon', '🧒📖'), 'po-shkruan': ('po shkruan', '✍️'), 'po-vallezon': ('po vallëzon', '💃'),
 'po-vozit': ('po vozit biçikletën', '🚴'), 'po-pershendet': ('po përshëndet', '🙋 👋 wave'), 'po-gatuan': ('po gatuan', '👩🍲'), 'po-kendon': ('po këndon', '🧒🎤'),
 'po-gjuan': ('po gjuan topin', '🧒⚽'), 'po-lan-dhembet': ('po i lan dhëmbët', '🧒🪥 brushing'), 'po-ngjitet': ('po ngjitet', '🧗'), 'po-pret': ('po pret', '🔪🍞'),
 'po-luan': ('po luan', '🧒🧸'), 'po-pastron': ('po pastron', '🧹'), 'po-perqafon': ('po përqafon', '🤗'), 'po-telefonon': ('po bisedon', '🧒📞'),
 'po-ulet': ('po ulet', '🧒🪑'), 'po-nderton': ('po ndërton', '🧒🧱'),
 'njeri-djale': ('djalë', '👦'), 'njeri-vajze': ('vajzë', '👧'), 'njeri-mami': ('mami', '👩'), 'njeri-babi': ('babi', '👨'), 'njeri-gjyshja': ('gjyshja', '👵'),
 'njeri-djem': ('dy djem', '👦👦'), 'njeri-vajza': ('dy vajza', '👧👧'), 'njeri-femije': ('fëmijët', '👧👦'),
 'maice': ('maicë', 'shirt 👕'), 'laps': ('laps', '✏️'), 'doreza': ('dorëza', '🧤'), 'cante': ('çantë', '🎒'), 'hunde': ('hundë', 'nose 👃'),
 'diell': ('diell', 'sun ☀️ 🌞'), 'shi': ('shi', 'rain 🌧️'), 'bore': ('borë', 'snow ❄️ 🌨️'), 'njeri-bore': ('njeri bore', '⛄'), 'ylber': ('ylber', '🌈'),
 'lule': ('lule', '🌸'), 'luledielli': ('luledielli', '🌻'), 'fare': ('mbjellja e farës', '🌱'), 'filiz': ('filiz', '🌿'), 'zog-celet': ('zogu del nga veza', '🐣'),
 'dhurate': ('dhuratë', '🎁'), 'kripe': ('kripë', '🧂'), 'gjalpe': ('gjalpë', '🧈'), 'sanduic': ('sanduiç', '🥪'), 'sfungjer': ('sfungjer', '🧽'),
 'televizor': ('televizor', '📺'), 'aparat-foto': ('aparat fotografik', '📷'), 'kocke': ('kockë', '🦴'), 'dhi': ('dhi', '🐐'), 'peshkaqen': ('peshkaqen', '🦈'), 'puzzle': ('puzzle', '🧩'),
 # Këto presin foton nga pronari (pjesët 2 dhe 7–9); hyjnë vetë sapo skedari të jetë në dosjen ai/
 'emo-lumtur': ('i lumtur', '😀 happy'), 'emo-merzitur': ('i mërzitur', '😢 sad'), 'emo-nervozuar': ('i nervozuar', '😠 angry'), 'emo-habitur': ('i habitur', '😮 surprised'),
 'emo-pergjumur': ('i përgjumur', '😴'), 'emo-turperuar': ('i turpëruar', '😳'), 'emo-menduar': ('i menduar', '🤔'),
 'trup-koka': ('koka', '🙂 🧒 head'), 'trup-duart': ('duart', '🙌'), 'trup-kembet': ('këmbët', '🦵'), 'ben-duartroket': ('po duartroket', '👏 clap'), 'ben-dore-lart': ('dora lart', 'handUp'),
 'gisht-po': ('po', '👍'), 'gisht-jo': ('jo', '👎'), 'dhemb-koka': ('po i dhemb', '🤕'), 'shije-mire': ('i shijon', '😋'), 'shije-keq': ('nuk i shijon', '😖'),
 'duar-shkume': ('duart me shkumë', 'hands 🧼🙌'), 'sapun-leng': ('sapun i lëngshëm', '🧴'), 'pelerine': ('pelerinë shiu', 'jacket'), 'llambe-tavani': ('dritë', '💡'), 'tas-dritherat': ('tas', '🥣'),
 'pompe-benzine': ('benzinë', '⛽'), 'porte-futbolli': ('portë futbolli', '🥅'), 'flete-shkrimi': ('fletë', '📝'), 'qift': ('balonë qielli', '🪁'), 'jojo': ('jojo', '🪀'), 'boronica': ('boronica', '🫐'),
 'balona-dy': ('dy tullumbace', '🎈🎈'), 'dush': ('dush', '🚿'), 'mal': ('mal', '🏔️'),
 'po-fryn': ('po fryn', '🧒🎈'), 'po-mban': ('po mban', '🧒📦'), 'po-nget': ('po e nget makinën', '🧑🚗'), 'po-vishet': ('po vishet', '🧒👕'), 'po-mbathet': ('po mbathet', '🧒👟'),
 'po-gropon': ('po gropon', '🧒⛏️'), 'po-fshin-hunden': ('po fshin hundën', '🤧'), 'po-puth': ('po puth', '😘'), 'po-rreshqet': ('po rrëshqet', '⛸️'), 'po-than': ('po than rrobat', '👕🧺'),
 'po-lekundet': ('po lëkundet', '🧒🎠'), 'po-pret-barin': ('po pret barin', '🌱✂️'), 'po-shtyn': ('po shtyn', '🧒🛒'), 'po-noton': ('po noton', '🏊'),
 'po-lahet': ('po lahet', '🛀'), 'ilace': ('ilaçe', '💊'), 'kulla': ('kulla me kube', '🏗️'), 'kulla-bie': ('kulla po bie', '🧱💥'), 'balon-plas': ('tullumbacja plas', '🎈💥'),
 'kreher': ('krehëri', 'kreher'), 'goma': ('goma', 'goma'), 'jastek': ('jastëku', 'jastek'), 'shami': ('shamia e letrës', 'shami'),
}
# Njerëzit në këmbë janë të gjatë e të hollë: mbahet pjesa e sipërme, që fytyra dhe veglat të shihen mirë në kartelë.
AFRO = {'pune-mjeku', 'pune-polici', 'pune-kuzhinieri', 'pune-zjarrfikesi', 'pune-piloti', 'pune-postieri', 'pune-kamarieri', 'po-qan', 'po-qesh', 'po-pershendet',
        'njeri-djale', 'njeri-vajze', 'njeri-mami', 'njeri-babi', 'njeri-gjyshja', 'njeri-djem', 'njeri-vajza', 'njeri-femije'}
def emri(a):
    # disa emra autorësh vijnë të koduar si %20 ose %u0144
    a = re.sub(r'%u([0-9A-Fa-f]{4})', lambda m: chr(int(m[1], 16)), a or '')
    return urllib.parse.unquote(a)
# këta çelësa përdoren në app me kuptim tjetër nga fotoja (p.sh. «jacket» = pelerinë shiu, «sun» = mot me diell)
SKIP = {'sun', 'rain', 'snow', '🌞', '⛄', 'jacket', 'music', '🎵', '✏️',
        '🌱', '🐣'}  # «mbjellim farën» dhe «çelet veza»: bima e rritur dhe zogthi do ta ngatërronin radhën
B = {k: b for k, b in B.items() if any(x not in SKIP for x in b['keys'])}
for k, (n, ks) in TE_REJA.items():
    if AI and os.path.exists(os.path.join(AI, k + '.webp')): B[k] = {'n': n, 'keys': ks.split(), 'ri': 1}
for k, b in B.items():
    # hiq kornizën e bardhë, që fotoja ta mbushë kartelën
    f = os.path.join(AI, k + '.webp') if AI and k not in MBAJ and not b.get('real') else ''
    if f and os.path.exists(f):
        b.update(author='Krijuar me AI (ChatGPT)', license='Krijuar me AI', page='')
        im = Image.open(f).convert('RGB').point(lambda v: min(255, round(v * 255 / 249)))  # sfondi krejt i bardhë
    else: im = Image.open(os.path.join(src, 'foto', 'img', b.get('img', k) + '.webp')).convert('RGB')
    bb = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).convert('L').point(lambda v: 255 if v > 12 else 0).getbbox()
    im = im.crop(bb) if bb else im
    if k in AFRO and im.height > 1.3 * im.width: im = im.crop((0, 0, im.width, round(1.3 * im.width)))
    im.thumbnail((480, 480), Image.LANCZOS)
    im.save(os.path.join(dst, k + '.webp'), 'WEBP', quality=82, method=6)
    for key in b['keys']:
        if key not in SKIP or b.get('ri'): M[key] = k
for k in set(B) - set(M.values()): os.remove(os.path.join(dst, k + '.webp')); del B[k]  # fotot që s'i përdor asnjë çelës
sys.path.insert(0, os.path.join(here, 'tools', 'foto')); sys.dont_write_bytecode = True
import kompozime  # pamjet e përbëra nga fotot tona (topi e kutia, lapsi, maica…)
kompozime.ndertoj()
for k, n in kompozime.EMRAT.items():
    B[k] = {'n': n, 'keys': [k], 'author': 'Krijuar me AI (ChatGPT)', 'license': 'Krijuar me AI', 'page': ''}; M[k] = k
open(os.path.join(dst, 'foto.js'), 'w', encoding='utf-8').write(
    '// Fotot reale: çelësi i figurës (emri i ikonës ose emoji) → skedari në foto/. Gjenerohet nga tools/foto/ndertoj.py.\n'
    'window.HPH_FOTO = ' + json.dumps(M, ensure_ascii=False, indent=0) + ';\n')
burimi = lambda b: f"<a href=\"{html.escape(b['page'])}\" rel=\"noopener\">burimi</a>" if b['page'] else '—'
rows = ''.join(f"<tr><td><img src=\"foto/{k}.webp\" alt=\"\" width=\"56\" height=\"56\" loading=\"lazy\"></td><td>{html.escape(b['n'])}</td><td>{html.escape(emri(b['author']) or '—')}</td><td>{html.escape(b['license'])}</td><td>{burimi(b)}</td></tr>" for k, b in sorted(B.items()))
page = f"""<!doctype html><html lang="sq"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Burimet e fotove · Hap pas Hapi</title>
<style>body{{font-family:system-ui,sans-serif;max-width:860px;margin:0 auto;padding:20px;color:#1E2B3A;background:#F6F4EF}}table{{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden}}td,th{{padding:6px 8px;border-bottom:1px solid #eee;text-align:left;font-size:14px}}img{{border-radius:8px;object-fit:contain;background:#fff}}</style></head>
<body><a href="./">← Kthehu te app-i</a><h1>Burimet e fotove</h1>
<p>{'Shumica e fotove' if any(b['page'] for b in B.values()) else 'Të gjitha fotot'} janë krijuar me inteligjencë artificiale (AI) për këtë app dhe nuk tregojnë persona të vërtetë. Edhe klipet e lëvizjeve janë bërë nga foto të tilla.{' Fotot e tjera janë në domen publik ose me licencën CC0: mund të përdoren lirisht, edhe për qëllime tregtare. I përmendim autorët dhe burimet nga respekti.' if any(b['page'] for b in B.values()) else ''}</p>
<table><tr><th></th><th>Fjala</th><th>Autori</th><th>Licenca</th><th></th></tr>{rows}</table></body></html>"""
open(os.path.join(here, 'foto-burimet.html'), 'w', encoding='utf-8').write(page)
print('foto:', len(B), '· çelësa:', len(M))

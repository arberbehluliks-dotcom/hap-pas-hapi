# Klipet e lëvizjeve: një foto me 4 pamje (2×2) → klip që përsëritet (film/<emri>.webp) dhe pamja e parë pa lëvizje (film/<emri>-0.webp).
# Përdorimi: python3 tools/film/ndertoj.py /rruga/te/foto-ai      (lexon ai/film-*.webp, shkruan film/ dhe film/film.js)
import glob, json, os, sys
import cv2
import numpy as np
from PIL import Image, ImageChops
here = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); src = os.path.join(sys.argv[1], 'ai'); dst = os.path.join(here, 'film'); os.makedirs(dst, exist_ok=True)
# emri i klipit → fjalitë e lojërave ku shfaqet (shkronja të vogla, pa pikësim)
KU = {
 'duartrokit': ['duartrokit'], 'cake': ['bëj çake (pesëshe)'], 'ngriti-duart': ['ngriti duart'], 'hapi-krahet': ['hapi krahët'], 'mbuloje-fytyren': ['mbuloje fytyrën'], 'levize-koken': ['lëvize kokën'],
 'papa': ['bëj «pa-pa» me dorë', 'përshëndet me dorë'], 'kerce': ['kërce'], 'rrotullohu': ['rrotullohu'], 'ferkoji-duart': ['fërkoji duart'], 'trokit': ['trokit'], 'cohu': ['çohu'], 'ulu': ['ulu'],
 'hap-gojen': ['hap gojën'], 'preke-tavolinen': ['preke tavolinën'], 'levizi-kembet': ['lëvizi këmbët'], 'preke-dyshemene': ['preke dyshemenë'], 'duart-ne-bel': ['duart në bel'], 'zgjati-duart': ['zgjati duart'],
 'rrotulloji-duart': ['rrotulloji duart'], 'perqafo': ['përqafo'], 'ngri-doren': ['ngri dorën lart'], 'prek-koken': ['prek kokën'], 'prek-hunden': ['prek hundën'],
 'pi-nga-gota': ['pi nga gota', 'pi ujë nga gota'], 'ha-me-luge': ['ha me lugë'], 'vozite-makinen': ['vozite makinën', 'shtyje makinën'], 'perzieje': ['përzieje me lugë në tas'], 'godit-cekic': ['godit me çekiç'],
 'perqafo-kukullen': ['përqafoje kukullën'], 'shkruaj': ['shkruaj me laps'], 'kendo': ['këndo në mikrofon'], 'gota-ne-gote': ['fute gotën në gotë'], 'laps-ne-gote': ['fute lapsin në gotë'],
 'kub-mbi-kub': ['vendose kubin mbi kub', 'vendos kubin mbi kub'], 'kapela-ne-koke': ['vendose kapelën në kokë'], 'laji-dhembet': ['laji dhëmbët'], 'fol-telefon': ['fol në telefon'], 'gjuaje-topin': ['gjuaje topin'],
 'krehi-floket': ['krehi flokët'], 'pastroje-hunden': ['pastroje hundën'], 'ushqimi-ne-pjate': ['vendose ushqimin në pjatë'], 'hape-librin': ['hape librin'],
}
RRETH = {'rrotullohu', 'perzieje', 'rrotulloji-duart', 'duartrokit', 'ferkoji-duart', 'papa', 'cake', 'levize-koken', 'levizi-kembet', 'preke-tavolinen', 'laji-dhembet', 'godit-cekic', 'krehi-floket'}  # 1-2-3-4 dhe prapë nga fillimi; të tjerat shkojnë e kthehen
# radha e veçantë e pamjeve: (pamja, milisekonda)
RADHA = {'kerce': [(0, 700), (1, 380), (2, 420), (1, 260), (3, 500)], 'trokit': [(0, 600), (1, 250), (2, 300), (1, 250), (2, 300), (1, 250), (2, 300), (3, 500)],
         'cohu': [(0, 900), (1, 420), (2, 420), (3, 1300)], 'ulu': [(0, 900), (1, 420), (2, 420), (3, 1300)]}
# këto kanë fund (sendi vihet në vend, vija vizatohet): shkojnë vetëm përpara dhe ndalen te pamja e fundit
for _k in ('shkruaj', 'gota-ne-gote', 'laps-ne-gote', 'kub-mbi-kub', 'kapela-ne-koke', 'gjuaje-topin', 'ushqimi-ne-pjate', 'fol-telefon', 'kendo', 'pastroje-hunden', 'pi-nga-gota'): RADHA[_k] = [(0, 800), (1, 440), (2, 440), (3, 1400)]
RADHA['perqafo'] = [(1, 700), (2, 450), (3, 1000), (2, 380)]
KTHYER = {'ulu': 'cohu'}  # klipi që del nga pamjet e një tjetri, mbrapsht
# lëvizjet e duarve: mbahet vetëm pjesa e sipërme e trupit, që duart dhe fytyra të shihen mirë (pjesa e lartësisë)
LART = {'duartrokit': .5, 'papa': .5, 'mbuloje-fytyren': .66, 'ngriti-duart': .66, 'prek-koken': .66, 'prek-hunden': .66, 'zgjati-duart': .66, 'trokit': .66, 'hapi-krahet': .7,
        'cake': .5, 'levize-koken': .36, 'ferkoji-duart': .5, 'preke-tavolinen': .72, 'duart-ne-bel': .64, 'rrotulloji-duart': .5, 'perqafo': .5, 'ngri-doren': .66,
        'pi-nga-gota': .66, 'ha-me-luge': .5, 'vozite-makinen': .68, 'perzieje': .66, 'godit-cekic': .66, 'perqafo-kukullen': .55, 'shkruaj': .68, 'kendo': .66, 'gota-ne-gote': .66,
        'laps-ne-gote': .66, 'kub-mbi-kub': .74, 'kapela-ne-koke': .56, 'laji-dhembet': .36, 'fol-telefon': .52, 'gjuaje-topin': .56, 'krehi-floket': .44, 'pastroje-hunden': .52, 'ushqimi-ne-pjate': .66, 'hape-librin': .52}
PALEVIZ = {'kerce', 'rrotullohu', 'levizi-kembet'}  # këtu trupi lëviz vetë, prandaj pamjet nuk përputhen me njëra-tjetrën
def perputh(cells):
    # pamjet rreshtohen sipas këmbëve të pamjes së parë, që trupi të mos dridhet
    a = [np.array(c.convert('L')) for c in cells]; h, w = a[0].shape; r = round(w * .05); y0 = round(h * .72); t = a[0][y0:h - r, r:w - r]; out = [cells[0]]
    for c, x in zip(cells[1:], a[1:]):
        m = cv2.matchTemplate(x[y0 - r:h], t, cv2.TM_SQDIFF); _, _, (dx, dy), _ = cv2.minMaxLoc(m)
        n = Image.new('RGB', c.size, 'white'); n.paste(c, (r - dx, r - dy)); out.append(n)
    return out
def kuadrot(p, k):
    im = Image.open(p).convert('RGB').point(lambda v: min(255, round(v * 255 / 247))); w, h = im.size; m = round(min(w, h) * .008)  # pak nga skaji, ku mund të ketë vijë ndarëse
    cells = [im.crop((x * w // 2 + m, y * h // 2 + m, (x + 1) * w // 2 - m, (y + 1) * h // 2 - m)) for y in (0, 1) for x in (0, 1)]
    if k not in PALEVIZ: cells = perputh(cells)
    if k in LART: cells = [c.crop((0, 0, c.width, round(c.height * LART[k]))) for c in cells]
    if k == 'perqafo': cells[0] = cells[1]  # krahët krejt hapur e bënin personin shumë të vogël
    # e njëjta prerje për të katra, që personi të mos «kërcejë» nga një pamje te tjetra
    bb = None
    for c in cells:
        b = ImageChops.difference(c, Image.new('RGB', c.size, 'white')).convert('L').point(lambda v: 255 if v > 14 else 0).getbbox()
        if b: bb = b if not bb else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
    if bb: cells = [c.crop(bb) for c in cells]
    for c in cells: c.thumbnail((440, 440), Image.LANCZOS)
    return cells
F = {}
P = {os.path.basename(p)[5:-5]: p for p in sorted(glob.glob(os.path.join(src, 'film-*.webp')))}
for k, prej in KTHYER.items():
    if k not in P and prej in P: P[k] = P[prej]
for k, p in P.items():
    if k not in KU: print('emër i panjohur:', k); continue
    c = kuadrot(p, k)
    if k in KTHYER and p == P.get(KTHYER[k]): c = c[::-1]
    rr = RADHA.get(k) or ([(0, 480), (1, 380), (2, 380), (3, 380)] if k in RRETH else [(0, 650), (1, 380), (2, 380), (3, 850), (2, 380), (1, 380)])
    seq = [c[i] for i, _ in rr]; kohet = [t for _, t in rr]
    seq[0].save(os.path.join(dst, k + '.webp'), 'WEBP', save_all=True, append_images=seq[1:], duration=kohet, loop=0, quality=78, method=6)
    c[0].save(os.path.join(dst, k + '-0.webp'), 'WEBP', quality=80, method=6)
    for t in KU[k]: F[t] = k
for f in os.listdir(dst):
    if f.endswith('.webp') and f[:-5].removesuffix('-0') not in F.values(): os.remove(os.path.join(dst, f))
open(os.path.join(dst, 'film.js'), 'w').write('// Ndërtohet nga tools/film/ndertoj.py: fjalia e lojës → klipi i lëvizjes\nwindow.HPH_FILM = ' + json.dumps(F, ensure_ascii=False) + ';\n')
print('klipe:', len(set(F.values())), 'nga', len(KU))

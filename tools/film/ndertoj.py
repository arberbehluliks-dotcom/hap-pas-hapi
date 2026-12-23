# Klipet e lëvizjeve: një foto me 4 pamje (2×2) → klip që përsëritet (film/<emri>.webp) dhe pamja e parë pa lëvizje (film/<emri>-0.webp).
# Përdorimi: python3 tools/film/ndertoj.py /rruga/te/foto-ai      (lexon ai/film-*.webp, shkruan film/ dhe film/film.js)
import glob, json, os, sys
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
RRETH = {'rrotullohu', 'perzieje', 'rrotulloji-duart', 'duartrokit', 'ferkoji-duart'}  # 1-2-3-4 dhe prapë nga fillimi; të tjerat shkojnë e kthehen
def kuadrot(p):
    im = Image.open(p).convert('RGB').point(lambda v: min(255, round(v * 255 / 247))); w, h = im.size; m = round(min(w, h) * .008)  # pak nga skaji, ku mund të ketë vijë ndarëse
    cells = [im.crop((x * w // 2 + m, y * h // 2 + m, (x + 1) * w // 2 - m, (y + 1) * h // 2 - m)) for y in (0, 1) for x in (0, 1)]
    # e njëjta prerje për të katra, që personi të mos «kërcejë» nga një pamje te tjetra
    bb = None
    for c in cells:
        b = ImageChops.difference(c, Image.new('RGB', c.size, 'white')).convert('L').point(lambda v: 255 if v > 14 else 0).getbbox()
        if b: bb = b if not bb else (min(bb[0], b[0]), min(bb[1], b[1]), max(bb[2], b[2]), max(bb[3], b[3]))
    if bb: cells = [c.crop(bb) for c in cells]
    for c in cells: c.thumbnail((440, 440), Image.LANCZOS)
    return cells
F = {}
for p in sorted(glob.glob(os.path.join(src, 'film-*.webp'))):
    k = os.path.basename(p)[5:-5]
    if k not in KU: print('emër i panjohur:', k); continue
    c = kuadrot(p); seq = c if k in RRETH else [c[0], c[1], c[2], c[3], c[2], c[1]]
    kohet = [380] * len(seq); kohet[0] = 650
    if k not in RRETH: kohet[3] = 700
    seq[0].save(os.path.join(dst, k + '.webp'), 'WEBP', save_all=True, append_images=seq[1:], duration=kohet, loop=0, quality=78, method=6)
    c[0].save(os.path.join(dst, k + '-0.webp'), 'WEBP', quality=80, method=6)
    for t in KU[k]: F[t] = k
for f in os.listdir(dst):
    if f.endswith('.webp') and f[:-5].removesuffix('-0') not in F.values(): os.remove(os.path.join(dst, f))
open(os.path.join(dst, 'film.js'), 'w').write('// Ndërtohet nga tools/film/ndertoj.py: fjalia e lojës → klipi i lëvizjes\nwindow.HPH_FILM = ' + json.dumps(F, ensure_ascii=False) + ';\n')
print('klipe:', len(set(F.values())), 'nga', len(KU))

# Nxjerr fotot nga galeritë HTML ose fotot e veçanta që pronari ngarkon në degën foto-ai (dosja ngarko/) te dosja ai/.
# Përdorimi: python3 -I tools/foto/nxirr.py /rruga/te/foto-ai skedari1.html [skedari2.html …]   (vetëm skedarët e rinj)
import base64, io, os, re, sys
from PIL import Image
root = sys.argv[1]; out = os.path.join(root, 'ai'); os.makedirs(out, exist_ok=True)
SLUG = re.compile(r'^[a-z0-9][a-z0-9-]{1,40}$')
def ruaj(slug, data):
    slug = slug.lower().strip()
    if not SLUG.match(slug): print('emër i panjohur:', slug[:60]); return
    im = Image.open(io.BytesIO(data)); im.load(); im = im.convert('RGB'); im.thumbnail((1400, 1400), Image.LANCZOS)
    im.save(os.path.join(out, slug + '.webp'), 'WEBP', quality=92); print(slug, im.size)
for f in sys.argv[2:]:
    p = os.path.join(root, 'ngarko', os.path.basename(f))
    if p.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')): ruaj(os.path.splitext(os.path.basename(p))[0], open(p, 'rb').read()); continue
    s = open(p, encoding='utf-8', errors='replace').read(); seen = set()
    for m in re.finditer(r'<a[^>]*?download="([\w-]+)\.\w+"[^>]*?href="data:image/[\w+]+;base64,([A-Za-z0-9+/=]+)"', s): seen.add(m[1]); ruaj(m[1], base64.b64decode(m[2]))
    if seen: continue  # lidhjet e shkarkimit kanë emrat e saktë; <img> është vetëm pamja paraprake
    for m in re.finditer(r'<img[^>]*?src="data:image/[\w+]+;base64,([A-Za-z0-9+/=]+)"[^>]*?alt="([\w-]+)"', s):
        ruaj(m[2], base64.b64decode(m[1]))

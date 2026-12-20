# Ndërton i18n-fjalori.js nga skedarët p*.py (çelësi shqip → (anglisht, gjermanisht)).
# Përdorimi: python3 tools/i18n/build.py
import json, glob, os
here = os.path.dirname(os.path.abspath(__file__))
T = {}
for f in sorted(glob.glob(os.path.join(here, 'p*.py'))):
    ns = {}; exec(open(f, encoding='utf-8').read(), ns); T.update(ns['T'])
en = {k: v[0] for k, v in T.items()}; de = {k: v[1] for k, v in T.items()}
out = "/* Fjalori i përkthimeve të ndërfaqes (anglisht, gjermanisht). Çelësi është teksti shqip; {0},{1}… janë numra, {s} tekst i lirë. */\n"
out += "window.HPH_I18N.add('en', " + json.dumps(en, ensure_ascii=False, indent=0) + ");\n"
out += "window.HPH_I18N.add('de', " + json.dumps(de, ensure_ascii=False, indent=0) + ");\n"
# lojërat dhe ekranet e fëmijës (gjuha e lojërave)
G = {}
for f in sorted(glob.glob(os.path.join(here, 'lojerat', 'g*.py'))):
    ns = {}; exec(open(f, encoding='utf-8').read(), ns); G.update(ns['T'])
out += "window.HPH_I18N.add('g-en', " + json.dumps({k: v[0] for k, v in G.items()}, ensure_ascii=False, indent=0) + ");\n"
out += "window.HPH_I18N.add('g-de', " + json.dumps({k: v[1] for k, v in G.items()}, ensure_ascii=False, indent=0) + ");\n"
open(os.path.join(here, '..', '..', 'i18n-fjalori.js'), 'w', encoding='utf-8').write(out)
print(len(T), 'përkthime të ndërfaqes,', len(G), 'të lojërave')

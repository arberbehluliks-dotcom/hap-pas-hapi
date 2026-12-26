# Ndërton i18n-fjalori.js nga skedarët p*.py (çelësi shqip → (anglisht, gjermanisht)).
# Përdorimi: python3 tools/i18n/build.py
import json, glob, os
here = os.path.dirname(os.path.abspath(__file__))
T = {}
for f in sorted(glob.glob(os.path.join(here, 'p*.py'))):
    ns = {'here': here}; exec(open(f, encoding='utf-8').read(), ns); T.update(ns['T'])
en = {k: v[0] for k, v in T.items()}; de = {k: v[1] for k, v in T.items()}
out = "/* Fjalori i përkthimeve të ndërfaqes (anglisht, gjermanisht). Çelësi është teksti shqip; {0},{1}… janë numra, {s} tekst i lirë. */\n"
out += "window.HPH_I18N.add('en', " + json.dumps(en, ensure_ascii=False, indent=0) + ");\n"
out += "window.HPH_I18N.add('de', " + json.dumps(de, ensure_ascii=False, indent=0) + ");\n"
# lojërat dhe ekranet e fëmijës (gjuha e lojërave)
G = {}
for f in sorted(glob.glob(os.path.join(here, 'lojerat', 'g*.py'))):
    ns = {'__file__': f}; exec(open(f, encoding='utf-8').read(), ns); G.update(ns['T'])
# emrat e njësive dhe mënyrave (ekrani i fëmijës) merren nga fjalori i ndërfaqes
prog = json.load(open(os.path.join(here, 'programi.json'), encoding='utf-8'))
inmods = set(x for v in prog['modules'].values() for x in v)
for k in prog['all']:
    if k not in inmods and k not in G and k in T: G[k] = T[k]
for k in ['Luaj', 'Me prindin', 'Programi: preke · thuaje · përgjithëso', 'Lojëra të tjera', 'Shfaq të gjitha moshat', 'Shfaq vetëm për moshën', 'Fjalori', 'Konceptet', 'Të menduarit logjik',
          'Pyetjet, tregimi dhe biseda', 'Vëmendja dhe imitimi', 'Motorika dhe vetëkujdesi (me prindin)', 'Zakonisht nga {0}–{1} vjeç.', 'Zakonisht nga {0}½–{1} vjeç.', 'Zakonisht nga {0}+ vjeç.']:
    if k in T and k not in G: G[k] = T[k]
EXTRA = {'Luaj': ('Play', 'Spielen'), 'Programi: preke · thuaje · përgjithëso': ('Programme: touch · say · generalise', 'Programm: tippen · sagen · übertragen'),
         'Shfaq të gjitha moshat': ('Show all ages', 'Alle Altersstufen zeigen'), 'Shfaq vetëm për moshën': ('Show only for the age', 'Nur für das Alter zeigen'),
         'Zakonisht nga {0}–{1} vjeç.': ('Usually from {0}–{1} years.', 'Meist ab {0}–{1} Jahren.'), 'Zakonisht nga {0}½–{1} vjeç.': ('Usually from {0}½–{1} years.', 'Meist ab {0}½–{1} Jahren.'),
         'Zakonisht nga {0}+ vjeç.': ('Usually from {0}+ years.', 'Meist ab {0}+ Jahren.')}
for k, v in EXTRA.items(): G.setdefault(k, v)
# çdo tekst tjetër që i mungon fjalorit të lojërave merret nga ndërfaqja
for k, v in T.items(): G.setdefault(k, v)
mods = sorted(m for m, lst in prog['modules'].items() if lst and all(x in G for x in lst))
out += "window.HPH_GL_MODULES = " + json.dumps(mods) + ";\n"
out += "window.HPH_I18N.add('g-en', " + json.dumps({k: v[0] for k, v in G.items()}, ensure_ascii=False, indent=0) + ");\n"
out += "window.HPH_I18N.add('g-de', " + json.dumps({k: v[1] for k, v in G.items()}, ensure_ascii=False, indent=0) + ");\n"
open(os.path.join(here, '..', '..', 'i18n-fjalori.js'), 'w', encoding='utf-8').write(out)
print(len(T), 'përkthime të ndërfaqes,', len(G), 'të lojërave; module gati:', mods)

# Moduli «Cili nuk shkon?»: krijohet nga lista e teksteve të modulit
import json, os, re
T = {}
def put(sq, en, de): T[sq] = (en, de)
C = {'automjete': ('vehicles', 'Fahrzeuge'), 'fruta': ('fruits', 'Obst'), 'kafshë': ('animals', 'Tiere'), 'lodra': ('toys', 'Spielsachen'), 'sende të kuzhinës': ('kitchen things', 'Küchensachen'), 'veshje': ('clothes', 'Kleidung')}
here = os.path.dirname(os.path.abspath(__file__)) if '__file__' in globals() else 'tools/i18n/lojerat'
try:
    lst = json.load(open(os.path.join(here, '..', 'programi.json'), encoding='utf-8'))['modules'].get('l-nuk-shkon', [])
except Exception:
    lst = []
for s in lst:
    m = re.fullmatch(r'Pritet: «(.+) nuk shkon, sepse të tjerat janë (.+)»\.', s)
    if m and m.group(2) in C:
        e, (en, de) = m.group(1), C[m.group(2)]
        put(s, f'Expected: "{e} doesn’t belong, because the others are {en}".', f'Erwartet: „{e} passt nicht, weil die anderen {de} sind".')
for a in C:
    for b in C:
        if a != b: put(f'{a} / {b}', f'{C[a][0]} / {C[b][0]}', f'{C[a][1]} / {C[b][1]}')
put('Cili nuk shkon dhe pse?', 'Which one doesn’t belong, and why?', 'Was passt nicht, und warum?')
put('Cili nuk shkon me të tjerët?', 'Which one doesn’t go with the others?', 'Was passt nicht zu den anderen?')

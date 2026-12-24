import json, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = json.loads(re.search(r'window\.HPH_FOTO = (\{.*\});', open(os.path.join(R, 'foto', 'foto.js'), encoding='utf-8').read(), re.S).group(1))
mungon = [k for k, v in M.items() if not os.path.getsize(os.path.join(R, 'foto', v + '.webp')) > 1000] if M else ['bosh']
page = open(os.path.join(R, 'foto-burimet.html'), encoding='utf-8').read()
pa = [v for v in set(M.values()) if f'foto/{v}.webp' not in page]
lic = set(re.findall(r'<td>(CC[^<]*|Public domain|PDM[^<]*|Krijuar me AI)</td>', page))
print('foto', len(set(M.values())), 'licenca', sorted(lic))
print('pa gabime' if not mungon and not pa and lic <= {'CC0', 'Public domain', 'Krijuar me AI'} else f'GABIM {mungon} {pa}')
F = json.loads(re.search(r'window\.HPH_FILM = (\{.*\});', open(os.path.join(R, 'film', 'film.js'), encoding='utf-8').read(), re.S).group(1))
keq = [k for k in set(F.values()) for x in ('', '-0') if not os.path.exists(os.path.join(R, 'film', k + x + '.webp'))]
print('klipe', len(set(F.values())), 'në rregull' if not keq else f'GABIM {keq}')

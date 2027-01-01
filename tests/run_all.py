# Nis të gjitha provat e app-it me një databazë të simuluar (pa të dhëna të vërteta).
# Përdorimi: python3 tests/run_all.py   — kthen kod gabimi nëse ndonjë provë dështon.
import subprocess, sys, os, re
here = os.path.dirname(os.path.abspath(__file__))
PROVAT = [
  ('Fotot: skedarët dhe licencat e lira', 'run_foto.py', [r'^klipe \d+ në rregull', r'pa gabime\s*$']),
  ('Të gjitha lojërat dhe mënyrat', 'run10.py', [r'pa gabime\s*$']),
  ('Hyrja dhe fjalëkalimi i ri', 'run_hyrja.py', [r'^syri password text password provë-123', r'^i ri newpass fjalekalimIri9 newchild', r'^skaduar auth True True', r'^konfirmim newchild', r'^regjistrim True False 1', r'^en Show password', r'pa gabime\s*$']),
  ('Paneli i administratorit', 'run12.py', [r'^terapistë: 1 Logopede', r'^kartela: True True', r'^si prind: parent Provë 1', r'^lojëra: True True', r'^kthimi: admin 0', r'pa gabime\s*$']),
  ('Abonimi: prova dhe skadimi', 'run_pay.py', [r'^provë kid', r'^skaduar abonimi fshehur True kosovë 20 € tjetër Suedi 1 Gjermani 30 € \| Austri 30 € \| Shqipëri 20 € \| Zvicër 40 €', r'pa gabime\s*$']),
  ('Faqet publike, çmimi dhe prova në tri gjuhë', 'run_faqet.py', [r'^sq fshehur True njësoj me app-in True .*demo sq', r'^en fshehur True njësoj me app-in True .*/ Show me', r'^de fshehur True njësoj me app-in True .*/ Zeig mir', r'pa gabime\s*$']),
  ('Tabela e komunikimit dhe këshillat', 'run_aac.py', [r'^sq coach True', r'^sq fjali Dua të shkoj në tualet$', r'^sq strip Dua Top', r'^sq zëri 51 Dua ujë', r'^en zëri 51 I want water', r'pa gabime\s*$']),
  ('Dyqani: lista, shporta dhe zëri', 'run_dyqani.py', [r'^lista 2 pa foto True', r'^pa lexim në dyqan True paguaj e mbyllur True', r'^gabim 1 1', r'^rezultatet \[3,\[true,0\],\[true,1\],\[false,2\]\] fjalët True', r'^nivelet 2/4 3/6 4/9 pa foto 0', r'^zëri True', r'^ndalet \["Dëgjo çka duhet të blesh!","Vëri në shportë gjërat nga lista!"\]', r'^gjerësia True', r'pa gabime\s*$']),
  ('Tregimi im: zgjedhja, fjalia dhe shënimi', 'run_tregimi.py', [r'^fjalia True', r'^ndrysho True', r'^niveli 2 True', r'^niveli 3 e fshehur True hapet True', r'^rezultatet \[\[true,0\],\[true,2\]\]', r'^en The (boy|girl) is |^en (Mum|Dad) is ', r'^të gjitha 60 keq \[\]', r'^zëri True', r'^gjerësia True', r'pa gabime\s*$']),
  ('Moshat sipas standardeve 0–6', 'run_mosha.py', [r'^1½–3 madhësia \[6\] keq 0', r'^majtas b2 False$', r'^majtas b3 True$', r'^siguria b1 True False True$', r'^siguria 2 vjeç te b2 True False True$', r'^siguria 4 vjeç True True True$', r'^paralajmërimi 1 gjerësia True$', r'^kërkesat 0$', r'^përkthimi Puzzle$', r'pa gabime\s*$']),
  ('Fjalët e para dhe raporti i tyre', 'run_fjalet.py', [r'^fjalët 6 6 nga studimi 4$', r'^prekja 2 True$', r'^fundi True foto 0 përkthim Banane$', r'^raporti 4 1 1$', r'^kartela 1 True$', r'^gjerësia True', r'pa gabime\s*$']),
  ('Ngjyrosja me gisht dhe sipas udhëzimit', 'run_ngjyros.py', [r'^figura 12$', r'^gishti #D93A32 jashtë - ekrani nuk lëviz True', r'^mbushja #2E9E48 #2E9E48 pjesa tjetër -', r'^pas rivizatimit #2E9E48', r'^kthe -$', r'^goma -$', r'^fundi True pa vlerësim True', r'^gabim \[\[false,2\]\] 2', r'^udhëzimi \[2,false,true\] gjerësia True', r'^de Male ', r'pa gabime\s*$']),
  ('Motorika fine: tërhiq dhe plas flluskat', 'run_motorika.py', [r'^drag 3 \[true,true,true\]', r'^pop \d+ 1 \[true\]', r'pa gabime\s*$']),
  ('Videoja e prindit dhe mikrofoni', 'run_vid.py', [r'^ear ok voiced True', r'^vids \[.v', r'^voiced \[true,"-"\]', r'pa gabime\s*$']),
]
fail = 0
for name, f, checks in PROVAT:
  r = subprocess.run([sys.executable, os.path.join(here, f)], capture_output=True, text=True, timeout=600)
  out = '\n'.join(l for l in (r.stdout + r.stderr).splitlines() if not l.startswith(('[agent-proxy]', '- ', 'If a host', 'Allowed domains', 'Use the Read', "Don't test")))
  ok = r.returncode == 0 and all(re.search(c, out, re.M) for c in checks)
  print(('✅ ' if ok else '❌ ') + name)
  if not ok: fail += 1; print(out[-3000:])
sys.exit(1 if fail else 0)

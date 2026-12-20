# Modulet e librit: klasifikimi, aktivitetet, konceptet 2, po/jo, çka shkon bashkë
T = {}
def put(sq, en, de): T[sq] = (en, de)
for sq, en, de in [('Fruta','Fruit','Obst'), ('Perime','Vegetables','Gemüse'), ('Shtëpiake','Pets and farm animals','Haustiere'), ('Të egra','Wild animals','Wildtiere'),
 ('Kur bën ftohtë','When it is cold','Wenn es kalt ist'), ('Kur bën nxehtë','When it is hot','Wenn es heiß ist'), ('Të ftohta','Cold','Kalt'), ('Të nxehta','Hot','Heiß'),
 ('Të mëdha','Big','Groß'), ('Të vogla','Small','Klein'), ('Të tharta','Sour','Sauer'), ('Të ëmbla','Sweet','Süß')]:
    put(sq, en, de); put(sq[0].lower() + sq[1:], en.lower() if sq != 'Shtëpiake' else 'pets and farm animals', de.lower() if de not in ('Obst','Gemüse','Haustiere','Wildtiere') else de)
put('Ku shkon kjo?', 'Where does this go?', 'Wohin gehört das?'); put('Në cilën kuti shkon kjo ngjyrë?', 'Which box does this colour go in?', 'In welche Kiste gehört diese Farbe?')
# aktivitetet
for sq, en, de in [('E mbyll dhe e ha','Closes it and eats it','Klappt es zu und isst es'), ('Fërkon duart','Rubs hands','Reibt die Hände'), ('Lan dhëmbët','Brushes teeth','Putzt die Zähne'),
 ('Lan duart','Washes hands','Wäscht die Hände'), ('Lyen gjalpë','Spreads butter','Streicht Butter'), ('Lëshon ujin','Flushes','Spült'), ('Mbath çorapet','Puts on socks','Zieht Socken an'),
 ('Merr bukën','Takes bread','Nimmt Brot'), ('Pastrohet me letër','Wipes with paper','Wischt sich mit Papier ab'), ('Sanduiçi','Sandwich','Pausenbrot'), ('Shkuarja në tualet','Going to the toilet','Auf die Toilette gehen'),
 ('Shpëlan','Rinses','Spült ab'), ('Shpëlan gojën','Rinses mouth','Spült den Mund aus'), ('Thahet','Dries','Trocknet ab'), ('Ulet në tualet','Sits on the toilet','Setzt sich auf die Toilette'),
 ('Vesh maicën','Puts on T-shirt','Zieht das T-Shirt an'), ('Vesh pantallonat','Puts on trousers','Zieht die Hose an'), ('Vesh të brendshmet','Puts on underwear','Zieht die Unterwäsche an'),
 ('Vë djathë','Adds cheese','Legt Käse drauf'), ('Vë pastë','Puts on toothpaste','Gibt Zahnpasta drauf'),
 ('Sanduiçi: çka bëjmë së pari?','Sandwich: what do we do first?','Pausenbrot: Was machen wir zuerst?'), ('Shkuarja në tualet: çka bëjmë së pari?','Going to the toilet: what do we do first?','Toilette: Was machen wir zuerst?'),
 ('Më trego si bëhet: larja e dhëmbëve.','Tell me how it goes: brushing teeth.','Erzähl mir, wie es geht: Zähneputzen.'), ('Më trego si bëhet: larja e duarve.','Tell me how it goes: washing hands.','Erzähl mir, wie es geht: Händewaschen.'),
 ('Më trego si bëhet: sanduiçi.','Tell me how it goes: making a sandwich.','Erzähl mir, wie es geht: ein Pausenbrot machen.'), ('Më trego si bëhet: shkuarja në tualet.','Tell me how it goes: going to the toilet.','Erzähl mir, wie es geht: auf die Toilette gehen.'),
 ('Më trego si bëhet: veshja.','Tell me how it goes: getting dressed.','Erzähl mir, wie es geht: Anziehen.'),
 ('Hapat: hap ujin → merr sapun → fërkon duart → shpëlan → thahet. A i tha me radhë?','Steps: turn on the water → take soap → rub hands → rinse → dry. Did they say them in order?','Schritte: Wasser an → Seife nehmen → Hände reiben → abspülen → abtrocknen. Hat es sie der Reihe nach gesagt?'),
 ('Hapat: merr bukën → lyen gjalpë → vë djathë → e mbyll dhe e ha. A i tha me radhë?','Steps: take bread → spread butter → add cheese → close it and eat. Did they say them in order?','Schritte: Brot nehmen → Butter streichen → Käse drauf → zuklappen und essen. Hat es sie der Reihe nach gesagt?'),
 ('Hapat: merr furçën → vë pastë → lan dhëmbët → shpëlan gojën. A i tha me radhë?','Steps: take the brush → put on toothpaste → brush teeth → rinse mouth. Did they say them in order?','Schritte: Bürste nehmen → Zahnpasta drauf → Zähne putzen → Mund ausspülen. Hat es sie der Reihe nach gesagt?'),
 ('Hapat: ulet në tualet → pastrohet me letër → lëshon ujin → lan duart. A i tha me radhë?','Steps: sit on the toilet → wipe with paper → flush → wash hands. Did they say them in order?','Schritte: auf die Toilette setzen → mit Papier abwischen → spülen → Hände waschen. Hat es sie der Reihe nach gesagt?'),
 ('Hapat: vesh të brendshmet → vesh maicën → vesh pantallonat → mbath çorapet → mbath këpucët. A i tha me radhë?','Steps: underwear → T-shirt → trousers → socks → shoes. Did they say them in order?','Schritte: Unterwäsche → T-Shirt → Hose → Socken → Schuhe. Hat es sie der Reihe nach gesagt?')]: put(sq, en, de)
# konceptet 2
K2 = [('Djathtas','Right','Rechts'), ('E fikur','Off','Aus'), ('E hollë','Thin','Dünn'), ('E lagur','Wet','Nass'), ('E ndezur','On','An'), ('E thatë','Dry','Trocken'), ('E trashë','Thick','Dick'),
 ('Ecim','Go','Gehen'), ('I butë','Soft','Weich'), ('I fortë','Hard','Hart'), ('I ngrirë','Frozen','Gefroren'), ('I shkrirë','Melted','Geschmolzen'), ('Lart','Up','Oben'), ('Majtas','Left','Links'),
 ('Mbrapa kutisë','Behind the box','Hinter der Kiste'), ('Ndalemi','Stop','Stehen bleiben'), ('Para kutisë','In front of the box','Vor der Kiste'), ('Poshtë','Down','Unten')]
for sq, en, de in K2:
    put(f'A tha «{sq}»?', f'Did they say "{en.lower()}"?', f'Hat es „{de}" gesagt?'); put(sq, en, de); put(sq[0].lower() + sq[1:], en.lower(), de.lower() if ' ' not in de else de[0].lower() + de[1:])
for sq, en, de in [('A e bëri ose e tha saktë?','Did they do or say it correctly?','Hat es das richtig gemacht oder gesagt?'),
 ('Ku është topi, majtas apo djathtas kutisë?','Where is the ball, left or right of the box?','Wo ist der Ball, links oder rechts von der Kiste?'), ('Ku është tullumbacja?','Where is the balloon?','Wo ist der Luftballon?'),
 ('Kur kalojmë rrugën, në cilën dritë ecim?','When we cross the street, on which light do we walk?','Bei welchem Licht gehen wir über die Straße?'), ('Ndize dritën… tani fike.','Turn the light on… now turn it off.','Mach das Licht an… jetzt mach es aus.'),
 ('Ngrije dorën e djathtë… tani të majtën.','Raise your right hand… now your left.','Heb die rechte Hand… jetzt die linke.'), ('Ngriti duart lart… tani poshtë.','Hands up… now down.','Hände nach oben… jetzt nach unten.'),
 ('Prek peshqirin pas larjes: i lagur apo i thatë?','Touch the towel after washing: wet or dry?','Fass das Handtuch nach dem Waschen an: nass oder trocken?'),
 ('Preke atë që është e butë!','Touch the one that is soft!','Tippe auf das, was weich ist!'), ('Preke atë që është e fortë!','Touch the one that is hard!','Tippe auf das, was hart ist!'),
 ('Preke dritën kur ecim!','Touch the light for walking!','Tippe auf das Licht zum Gehen!'), ('Preke dritën kur ndalemi!','Touch the light for stopping!','Tippe auf das Licht zum Stehenbleiben!'),
 ('Preke llambën e fikur!','Touch the lamp that is off!','Tippe auf die Lampe, die aus ist!'), ('Preke llambën e ndezur!','Touch the lamp that is on!','Tippe auf die Lampe, die an ist!'),
 ('Preke maicën e lagur!','Touch the wet T-shirt!','Tippe auf das nasse T-Shirt!'), ('Preke maicën e thatë!','Touch the dry T-shirt!','Tippe auf das trockene T-Shirt!'),
 ('Preke topin djathtas kutisë!','Touch the ball to the right of the box!','Tippe auf den Ball rechts von der Kiste!'), ('Preke topin majtas kutisë!','Touch the ball to the left of the box!','Tippe auf den Ball links von der Kiste!'),
 ('Preke topin mbrapa kutisë!','Touch the ball behind the box!','Tippe auf den Ball hinter der Kiste!'), ('Preke topin para kutisë!','Touch the ball in front of the box!','Tippe auf den Ball vor der Kiste!'),
 ('Preke tullumbacen lart!','Touch the balloon up high!','Tippe auf den Luftballon oben!'), ('Preke tullumbacen poshtë!','Touch the balloon down low!','Tippe auf den Luftballon unten!'),
 ('Preke ujin e ngrirë!','Touch the frozen water!','Tippe auf das gefrorene Wasser!'), ('Preke ujin e shkrirë!','Touch the melted water!','Tippe auf das geschmolzene Wasser!'),
 ('Preke vijën e hollë!','Touch the thin line!','Tippe auf die dünne Linie!'), ('Preke vijën e trashë!','Touch the thick line!','Tippe auf die dicke Linie!'),
 ('Qëndro para meje… tani mbrapa meje.','Stand in front of me… now behind me.','Stell dich vor mich… jetzt hinter mich.'), ('Si është llamba?','What is the lamp like?','Wie ist die Lampe?'),
 ('Si është uji?','What is the water like?','Wie ist das Wasser?'), ('Si është vija?','What is the line like?','Wie ist die Linie?'), ('Si është, e fortë apo e butë?','Is it hard or soft?','Ist es hart oder weich?'),
 ('Trego diçka të butë në shtëpi.','Show something soft at home.','Zeig etwas Weiches zu Hause.'), ('Trego një libër të trashë dhe një të hollë.','Show a thick book and a thin one.','Zeig ein dickes und ein dünnes Buch.'),
 ('Vendose topin këtu (pranë teje)… tani atje (larg).','Put the ball here (near you)… now there (far away).','Leg den Ball hierhin (zu dir)… jetzt dorthin (weit weg).'),
 ('Çka bëjmë kur është kjo dritë?','What do we do at this light?','Was machen wir bei diesem Licht?'), ('Çka ndodh me akullin kur e lëmë në diell?','What happens to ice when we leave it in the sun?','Was passiert mit Eis, wenn wir es in die Sonne legen?')]: put(sq, en, de)
# po / jo
YN = [('banane','banana','eine Banane'), ('bukë','bread','Brot'), ('kapelë','a hat','eine Mütze'), ('këpucë','a shoe','ein Schuh'), ('libër','a book','ein Buch'), ('lopë','a cow','eine Kuh'),
 ('mace','a cat','eine Katze'), ('makinë','a car','ein Auto'), ('mollë','an apple','ein Apfel'), ('qen','a dog','ein Hund'), ('qumësht','milk','Milch'), ('top','a ball','ein Ball')]
for sq, en, de in YN:
    en2 = en if en.startswith(('a ','an ')) or en in ('bread','milk') else 'a ' + en
    put(f'A është kjo {sq}?', f'Is this {en2}?', f'Ist das {de}?'); put(f'po – {sq}', f'yes – {en2.split(" ",1)[-1] if en2.startswith(("a ","an ")) else en2}', f'ja – {de.split(" ",1)[-1]}')
    put(f'jo – {sq}', f'no – {en2.split(" ",1)[-1] if en2.startswith(("a ","an ")) else en2}', f'nein – {de.split(" ",1)[-1]}')
for sq, en, de in [('A do ujë?','Do you want water?','Möchtest du Wasser?'), ('A fluturon qeni?','Can a dog fly?','Kann ein Hund fliegen?'), ('A ha macja?','Does a cat eat?','Frisst eine Katze?'),
 ('A je djalë?','Are you a boy?','Bist du ein Junge?'), ('A je në shtëpi?','Are you at home?','Bist du zu Hause?'), ('A je vajzë?','Are you a girl?','Bist du ein Mädchen?'),
 ('A ke këpucë në këmbë?','Are you wearing shoes?','Hast du Schuhe an?'), ('A është natë tani?','Is it night now?','Ist es jetzt Nacht?'),
 ('A u përgjigj qartë «Po» ose «Jo» (me fjalë ose me kokë)?','Did they answer clearly "Yes" or "No" (in words or with a nod/shake)?','Hat es klar mit „Ja" oder „Nein" geantwortet (mit Worten oder mit dem Kopf)?')]: put(sq, en, de)
UNK = [('bizoni','bison','Bison'), ('bumerangu','boomerang','Bumerang'), ('fikësja e zjarrit','fire extinguisher','Feuerlöscher'), ('fizarmonika','accordion','Akkordeon'), ('kastori','beaver','Biber'),
 ('kurthi i miut','mousetrap','Mausefalle'), ('numëratorja','abacus','Rechenschieber'), ('përtaci','sloth','Faultier')]
for sq, en, de in UNK:
    put(f'Ka shumë gjasa që ta ketë të panjohur ({sq}). Pritet: «Nuk e di». Pastaj ia thoni emrin.', f'Probably unknown to the child ({en}). Expected: "I don\'t know". Then tell them the name.', f'Wahrscheinlich unbekannt ({de}). Erwartet: „Weiß ich nicht". Dann sagen Sie den Namen.')
    put(sq, en, de)
# çka shkon bashkë
PAIRS = [('biskota','biskotën','cookie','Keks','qumështi','milk','Milch'), ('bleta','bletën','bee','Biene','mjalti','honey','Honig'), ('buka','bukën','bread','Brot','djathi','cheese','Käse'),
 ('furça','furçën','toothbrush','Zahnbürste','dhëmbët','teeth','Zähne'), ('këpuca','këpucën','shoe','Schuh','çorapet','socks','Socken'), ('lapsi','lapsin','pencil','Stift','fletorja','notebook','Heft'),
 ('letra','letrën','letter','Brief','kutia e postës','letterbox','Briefkasten'), ('lopa','lopën','cow','Kuh','qumështi','milk','Milch'), ('luga','lugën','spoon','Löffel','supa','soup','Suppe'),
 ('maica','maicën','T-shirt','T-Shirt','pantallonat','trousers','Hose'), ('makina','makinën','car','Auto','benzina','petrol','Benzin'), ('ombrella','ombrellën','umbrella','Regenschirm','shiu','rain','Regen'),
 ('peshku','peshkun','fish','Fisch','uji','water','Wasser'), ('qeni','qenin','dog','Hund','kocka','bone','Knochen'), ('shtrati','shtratin','bed','Bett','jastëku','pillow','Kissen'),
 ('tigani','tiganin','frying pan','Pfanne','veza','egg','Ei'), ('topi','topin','ball','Ball','porta','goal','Tor'), ('çelësi','çelësin','key','Schlüssel','dera','door','Tür')]
DEDAT = {'Keks':'dem Keks','Biene':'der Biene','Brot':'dem Brot','Zahnbürste':'der Zahnbürste','Schuh':'dem Schuh','Stift':'dem Stift','Brief':'dem Brief','Kuh':'der Kuh','Löffel':'dem Löffel','T-Shirt':'dem T-Shirt',
 'Auto':'dem Auto','Regenschirm':'dem Regenschirm','Fisch':'dem Fisch','Hund':'dem Hund','Bett':'dem Bett','Pfanne':'der Pfanne','Ball':'dem Ball','Schlüssel':'dem Schlüssel'}
for a, acc, aen, ade, b, ben, bde in PAIRS:
    put(f'Çka shkon bashkë me {acc}?', f'What goes with the {aen}?', f'Was gehört zu {DEDAT[ade]}?')
    put(f'{a} – {b}', f'{aen} – {ben}', f'{ade} – {bde}')
    put(f'A tha «{b}» (ose diçka tjetër që shkon bashkë)?', f'Did they say "{ben}" (or something else that goes with it)?', f'Hat es „{bde}" gesagt (oder etwas anderes, das dazugehört)?')
    put(f'Pa figurë. Pritet p.sh. «{b}».', f'No picture. Expected e.g. "{ben}".', f'Ohne Bild. Erwartet z. B. „{bde}".')
put('lagur', 'wet', 'nass'); put('larte', 'up', 'oben'); put('mbushur', 'full', 'voll'); put('zemra', 'heart', 'Herz')

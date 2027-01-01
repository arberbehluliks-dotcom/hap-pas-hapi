# Modulet e librit: imitimi, instruksionet, vëmendja, trupi, vizuale, motorika, vetëkujdesi
T = {}
def put(sq, en, de): T[sq] = (en, de)
def act(sq, en, de, with_bej=True):
    put(sq, en, de); put(sq + '!', en + '!', de + '!')
    if with_bej: put('Bëj si unë: ' + sq[0].lower() + sq[1:], 'Do as I do: ' + en[0].lower() + en[1:], 'Mach es wie ich: ' + de[0].lower() + de[1:] if not de[0].isupper() or de.split()[0] in ('Hände',) else 'Mach es wie ich: ' + de)
IM = [('Bëj «pa-pa» me dorë','Wave bye-bye','Wink tschüss'), ('Bëj çake (pesëshe)','Give me five','Gib mir fünf'), ('Duart në bel','Hands on hips','Hände in die Hüften'),
 ('Duartrokit','Clap your hands','Klatsch in die Hände'), ('Fërkoji duart','Rub your hands','Reib die Hände'), ('Hap gojën','Open your mouth','Mach den Mund auf'),
 ('Hapi krahët','Open your arms wide','Breite die Arme aus'), ('Kërce','Jump','Spring'), ('Lëvize kokën','Move your head','Beweg den Kopf'), ('Lëvizi këmbët','Move your legs','Beweg die Beine'),
 ('Mbuloje fytyrën','Cover your face','Versteck dein Gesicht'), ('Ngriti duart','Raise your hands','Heb die Hände hoch'), ('Preke dyshemenë','Touch the floor','Fass den Boden an'),
 ('Preke tavolinën','Touch the table','Fass den Tisch an'), ('Përqafo','Hug','Umarme'), ('Rrotullohu','Turn around','Dreh dich um'), ('Rrotulloji duart','Roll your hands','Dreh die Hände'),
 ('Trokit','Knock','Klopf'), ('Ulu','Sit down','Setz dich hin'), ('Zgjati duart','Stretch out your hands','Streck die Hände aus'), ('Çohu','Stand up','Steh auf')]
for sq, en, de in IM: act(sq, en, de)
put('Shikojeni klipin bashkë. A e imitoi brenda 5 sekondave?', 'Watch the clip together. Did your child imitate it within 5 seconds?', 'Schauen Sie den Clip gemeinsam an. Hat Ihr Kind die Bewegung innerhalb von 5 Sekunden nachgemacht?')
put('Bëjeni ju lëvizjen një herë. A e imitoi brenda 5 sekondave?', 'Do the movement once. Did your child imitate it within 5 seconds?', 'Machen Sie die Bewegung einmal vor. Hat Ihr Kind sie innerhalb von 5 Sekunden nachgemacht?')
put('Thuajeni vetëm me fjalë, pa e bërë ju. A e bëri?', 'Say it only in words, without doing it. Did your child do it?', 'Sagen Sie es nur mit Worten, ohne es vorzumachen. Hat Ihr Kind es gemacht?')
IO = [('Fol në telefon','Talk on the phone','Telefonier','Telefon lodër','Toy phone','Spielzeugtelefon'), ('Fute gotën në gotë','Put the cup in the cup','Steck den Becher in den Becher','Dy gota','Two cups','Zwei Becher'),
 ('Fute lapsin në gotë','Put the pencil in the cup','Steck den Stift in den Becher','Laps dhe gotë','Pencil and cup','Stift und Becher'), ('Gjuaje topin','Throw the ball','Wirf den Ball','Top','Ball','Ball'),
 ('Godit me çekiç','Hit with the hammer','Hau mit dem Hammer','Çekiç lodër','Toy hammer','Spielzeughammer'), ('Ha me lugë','Eat with a spoon','Iss mit dem Löffel','Lugë','Spoon','Löffel'),
 ('Krehi flokët','Comb your hair','Kämm dir die Haare','Krehër','Comb','Kamm'), ('Këndo në mikrofon','Sing into the microphone','Sing ins Mikrofon','Mikrofon lodër','Toy microphone','Spielzeugmikrofon'),
 ('Laji dhëmbët','Brush your teeth','Putz dir die Zähne','Furçë dhëmbësh','Toothbrush','Zahnbürste'), ('Pastroje hundën','Wipe your nose','Putz dir die Nase','Shami letre','Tissue','Taschentuch'),
 ('Pi nga gota','Drink from the cup','Trink aus dem Becher','Gotë','Cup','Becher'), ('Përqafoje kukullën','Hug the doll','Umarme die Puppe','Kukull ose arush','Doll or teddy','Puppe oder Teddy'),
 ('Përzieje me lugë në tas','Stir with a spoon in the bowl','Rühr mit dem Löffel in der Schüssel','Lugë dhe tas','Spoon and bowl','Löffel und Schüssel'),
 ('Shkruaj me laps','Write with a pencil','Schreib mit dem Stift','Laps dhe letër','Pencil and paper','Stift und Papier'), ('Vendose kapelën në kokë','Put the hat on your head','Setz die Mütze auf','Kapelë','Hat','Mütze'),
 ('Vendose kubin mbi kub','Put a block on a block','Stell einen Klotz auf den anderen','Dy kube','Two blocks','Zwei Klötze'),
 ('Vendose ushqimin në pjatë','Put the food on the plate','Leg das Essen auf den Teller','Pjatë dhe ushqim lodër','Plate and toy food','Teller und Spielzeugessen'),
 ('Vozite makinën','Drive the car','Fahr das Auto','Makinë lodër','Toy car','Spielzeugauto')]
for sq, en, de, msq, men, mde in IO:
    act(sq, en, de)
    put(f'Duhet: {msq}. A e bëri pa e parë ju?', f'You need: {men}. Did your child do it without watching you?', f'Sie brauchen: {mde}. Hat Ihr Kind es gemacht, ohne zuzusehen?')
    put(f'Duhet: {msq}. A e imitoi veprimin?', f'You need: {men}. Did your child imitate the action?', f'Sie brauchen: {mde}. Hat Ihr Kind die Handlung nachgemacht?')
INS = [('Duartrokit dhe ulu','Clap and sit down','Klatsch und setz dich hin'), ('Fute kubin në gotë dhe duartrokit','Put the block in the cup and clap','Steck den Klotz in den Becher und klatsch'),
 ('Hapi krahët dhe përqafo','Open your arms and hug','Breite die Arme aus und umarme'), ('Lëvize kokën dhe duartrokit','Move your head and clap','Beweg den Kopf und klatsch'),
 ('Merre arushin dhe përqafoje','Take the teddy and hug it','Nimm den Teddy und umarme ihn'), ('Merre gotën dhe vendose mbi tavolinë','Take the cup and put it on the table','Nimm den Becher und stell ihn auf den Tisch'),
 ('Merre kapelën dhe vendose në kokë','Take the hat and put it on your head','Nimm die Mütze und setz sie auf'), ('Merre lapsin dhe ma jep mua','Take the pencil and give it to me','Nimm den Stift und gib ihn mir'),
 ('Merre librin dhe hape','Take the book and open it','Nimm das Buch und mach es auf'), ('Merre lugën dhe vendose në pjatë','Take the spoon and put it on the plate','Nimm den Löffel und leg ihn auf den Teller'),
 ('Merre topin dhe vendose në kuti','Take the ball and put it in the box','Nimm den Ball und leg ihn in die Kiste'), ('Ngriti duart dhe kërce','Raise your hands and jump','Heb die Hände hoch und spring'),
 ('Preke dyshemenë dhe ngriti duart','Touch the floor and raise your hands','Fass den Boden an und heb die Hände hoch'), ('Preke kokën dhe pastaj barkun','Touch your head and then your tummy','Fass dir an den Kopf und dann an den Bauch'),
 ('Shko te babi dhe përqafoje','Go to Dad and hug him','Geh zu Papa und umarme ihn'), ('Shko te dera dhe bëj «pa-pa»','Go to the door and wave bye-bye','Geh zur Tür und wink tschüss'),
 ('Shko te dera dhe trokit','Go to the door and knock','Geh zur Tür und klopf'), ('Shko te dollapi dhe sille topin','Go to the cupboard and bring the ball','Geh zum Schrank und bring den Ball'),
 ('Shko te dritarja dhe ngriti duart','Go to the window and raise your hands','Geh zum Fenster und heb die Hände hoch'), ('Shko te karrigia dhe ulu','Go to the chair and sit down','Geh zum Stuhl und setz dich hin'),
 ('Shko te shtrati dhe merre jastëkun','Go to the bed and take the pillow','Geh zum Bett und nimm das Kissen'), ('Shko te tavolina dhe merre lapsin','Go to the table and take the pencil','Geh zum Tisch und nimm den Stift'),
 ('Trokit në tavolinë dhe bëj «pa-pa»','Knock on the table and wave bye-bye','Klopf auf den Tisch und wink tschüss'), ('Çohu dhe rrotullohu','Stand up and turn around','Steh auf und dreh dich um')]
for sq, en, de in INS: act(sq, en, de, False)
for sq, en, de in [('A i bëri të dyja hapat, me radhën e duhur?','Did they do both steps in the right order?','Hat es beide Schritte in der richtigen Reihenfolge gemacht?'),
 ('A shkoi dhe e bëri pa ndihmë?','Did they go and do it without help?','Ist es hingegangen und hat es ohne Hilfe gemacht?'),
 ('Thuajeni një herë, pa gjeste. A i bëri të dyja me radhë?','Say it once, without gestures. Did they do both in order?','Sagen Sie es einmal, ohne Gesten. Hat es beides der Reihe nach gemacht?'),
 # vëmendja
 ('Balanca','Balance','Gleichgewicht'), ('Fshihni lodrën që i pëlqen nën gotë ose pas jastëkut para syve të tij. «Ku është?» A e gjen?','Hide a favourite toy under a cup or behind a pillow while your child watches. "Where is it?" Do they find it?','Verstecken Sie ein Lieblingsspielzeug unter einem Becher oder hinter einem Kissen, während Ihr Kind zusieht. „Wo ist es?" Findet es das Spielzeug?'),
 ('Fëmija qëndron në një këmbë ose mbi një jastëk disa sekonda, kur ia kërkoni.','The child stands on one foot or on a cushion for a few seconds when asked.','Das Kind steht auf Aufforderung einige Sekunden auf einem Bein oder auf einem Kissen.'),
 ('Gjeje përforcuesin','Find the reward','Finde die Belohnung'), ('Ju prekni një send (p.sh. tavolinën) dhe thoni «Unë prek». Fëmija pret radhën dhe prek pas jush.','You touch an object (e.g. the table) and say "My turn". The child waits for their turn and touches after you.','Sie berühren einen Gegenstand (z. B. den Tisch) und sagen „Ich bin dran". Das Kind wartet und ist danach dran.'),
 ('Koncentrimi','Concentration','Konzentration'), ('Kthe kokën','Turn the head','Kopf drehen'),
 ('Kur e thërrisni ose bëni zhurmë nga anash, a e kthen kokën nga ju?','When you call or make a noise from the side, does your child turn their head towards you?','Wenn Sie rufen oder seitlich ein Geräusch machen, dreht Ihr Kind den Kopf zu Ihnen?'),
 ('Kërkoni «Thuaje…» ose «Fol» (p.sh. «Thuaj mama»). A nxjerr zë ose fjalë kur ia kërkoni?','Ask "Say…" or "Talk" (e.g. "Say mummy"). Does your child make a sound or a word when asked?','Bitten Sie „Sag…" oder „Sprich" (z. B. „Sag Mama"). Macht Ihr Kind auf Aufforderung einen Laut oder ein Wort?'),
 ('Mbani lodrën që i pëlqen dhe thoni «Prit». A pret 5 sekonda para se ta marrë?','Hold a favourite toy and say "Wait". Does your child wait 5 seconds before taking it?','Halten Sie ein Lieblingsspielzeug und sagen Sie „Warte". Wartet Ihr Kind 5 Sekunden, bevor es danach greift?'),
 ('Para pushimit thoni «Prit pak» dhe numëroni deri në 5. A pret pa protestuar?','Before a break, say "Wait a moment" and count to 5. Does your child wait without protesting?','Sagen Sie vor einer Pause „Warte kurz" und zählen Sie bis 5. Wartet Ihr Kind, ohne zu protestieren?'),
 ('Prit për pushim','Wait for a break','Auf die Pause warten'), ('Prit për përforcuesin','Wait for the reward','Auf die Belohnung warten'),
 ('Reagimi në emër (në distancë)','Responding to their name (at a distance)','Reagieren auf den Namen (aus der Ferne)'), ('Reagimi në emër (në vend)','Responding to their name (close by)','Reagieren auf den Namen (aus der Nähe)'),
 ('Thirreni me emër kur jeni pranë tij. A kthen kokën dhe ju shikon?','Call your child by name when you are close. Do they turn their head and look at you?','Rufen Sie Ihr Kind beim Namen, wenn Sie in der Nähe sind. Dreht es den Kopf und schaut Sie an?'),
 ('Thirreni me emër nga 2–3 metra larg ose nga dhoma tjetër. A reagon?','Call your child by name from 2–3 metres away or from the next room. Do they respond?','Rufen Sie Ihr Kind aus 2–3 Metern Entfernung oder aus dem Nebenzimmer beim Namen. Reagiert es?'),
 ('Uleni fëmijën dhe kërkoni që t’ju shikojë dhe të rrijë ulur gjatë një aktiviteti të shkurtër (p.sh. 1 minutë me kube).','Sit your child down and ask them to look at you and stay seated during a short activity (e.g. 1 minute with blocks).','Setzen Sie Ihr Kind hin und bitten Sie es, Sie anzuschauen und während einer kurzen Aktivität sitzen zu bleiben (z. B. 1 Minute mit Klötzen).'),
 ('Unë prek, ti prek','I touch, you touch','Ich tippe, du tippst')]: put(sq, en, de)
# trupi
BP = [('barkun','barku','tummy','Bauch','deinen Bauch'), ('dhëmbët','dhëmbët','teeth','Zähne','deine Zähne'), ('duart','duart','hands','Hände','deine Hände'), ('fytin','fyti','throat','Hals','deinen Hals'),
 ('gishtat','gishtat','fingers','Finger','deine Finger'), ('gojën','goja','mouth','Mund','deinen Mund'), ('hundën','hunda','nose','Nase','deine Nase'), ('kokën','koka','head','Kopf','deinen Kopf'),
 ('këmbët','këmbët','legs','Beine','deine Beine'), ('shpinën','shpina','back','Rücken','deinen Rücken'), ('syrin','syri','eye','Auge','dein Auge'), ('veshët','veshët','ears','Ohren','deine Ohren')]
TY = {'kokën': ('tënde', 'tuaj'), 'shpinën': ('tënde', 'tuaj'), 'gojën': ('tënde', 'tuaj'), 'hundën': ('tënde', 'tuaj'), 'barkun': ('tënd', 'tuaj'), 'syrin': ('tënd', 'tuaj'), 'fytin': ('tënd', 'tuaj'), 'duart': ('e tua', 'tuaja'), 'këmbët': ('e tua', 'tuaja'), 'gishtat': ('e tu', 'tuaj'), 'veshët': ('e tu', 'tuaj'), 'dhëmbët': ('e tu', 'tuaj')}
for acc, nom, en, de, deacc in BP:
    put(f"{'Preki' if acc in ('duart','këmbët','gishtat','veshët','dhëmbët') else 'Preke'} {acc} {TY[acc][0]}!", f'Touch your {en}!', f'Fass {deacc} an!'); put(f'Preke {acc}!', f'Touch the {en}!', f'Tippe auf {"die" if de in ("Zähne","Hände","Finger","Nase","Beine","Ohren") else "das" if de=="Auge" else "den"} {de}!')
    put(f'Tregoni {acc} {TY[acc][1]}. A tha «{nom}»?', f'Point to your own {en}. Did they say "{en}"?', f'Zeigen Sie auf {"Ihre" if de in ("Zähne","Hände","Finger","Nase","Beine","Ohren") else "Ihr" if de=="Auge" else "Ihren"} {de}. Hat es „{de}" gesagt?')
    put(nom, en, de)
PAIN = [('barku','barkun','tummy','Bauch'), ('fyti','fytin','throat','Hals'), ('koka','kokën','head','Kopf'), ('këmba','këmbën','leg','Bein'), ('shpina','shpinën','back','Rücken'), ('syri','syrin','eye','Auge'), ('veshi','veshin','ear','Ohr')]
TE = {'barku':'te barku','fyti':'te fyti','koka':'te koka','këmba':'te këmba','shpina':'te shpina','syri':'te syri','veshi':'te veshi'}
for nom, acc, en, de in PAIN:
    put(f'Mbajeni dorën {TE[nom]}. Pritet: «Të dhemb {nom}». Pastaj ai/ajo e thotë për vete: «Më dhemb {nom}».', f'Hold your hand on your {en}. Expected: "Your {en} hurts". Then they say it about themselves: "My {en} hurts".', f'Halten Sie die Hand an {"das" if de in ("Bein","Auge","Ohr") else "den"} {de}. Erwartet: „Dir tut {"das" if de in ("Bein","Auge","Ohr") else "der"} {de} weh". Dann sagt es über sich: „Mir tut {"das" if de in ("Bein","Auge","Ohr") else "der"} {de} weh".')
for sq, en, de in [('A e preku pjesën e duhur në trupin e vet?','Did they touch the right part of their own body?','Hat es die richtige Stelle am eigenen Körper berührt?'), ('këmba','leg','Bein'),
 ('Çka më dhemb mua?','What hurts me?','Was tut mir weh?'),
 # vizuale
 ('5 format','5 shapes','5 Formen'), ('A e kreu vetë?','Did they complete it alone?','Hat es das allein geschafft?'), ('Bashko objektet e njëjta','Match identical objects','Gleiche Gegenstände zuordnen'),
 ('Bllokat sipas letrës','Blocks from a paper model','Klötze nach Vorlage auf Papier'), ('Bllokat sipas modelit','Blocks from a model','Klötze nach Modell'), ('Format me velcro','Velcro shapes','Klett-Formen'),
 ('Format në letër','Shapes on paper','Formen auf Papier'), ('Foto me foto (të njëjtat)','Photo to photo (identical)','Foto zu Foto (gleich)'), ('Foto me objektin e vërtetë','Photo to the real object','Foto zum echten Gegenstand'),
 ('Gjej katrorin!','Find the square!','Finde das Quadrat!'), ('Gjej rrethin!','Find the circle!','Finde den Kreis!'), ('Gjej trekëndëshin!','Find the triangle!','Finde das Dreieck!'),
 ('Gjej të njëjtën!','Find the same one!','Finde das Gleiche!'), ('Gjej yllin!','Find the star!','Finde den Stern!'), ('Gjej zemrën!','Find the heart!','Finde das Herz!'),
 ('Kulla e Hanoit','Tower of Hanoi','Turm von Hanoi'), ('Ndiqe vijën','Follow the line','Folge der Linie'), ('trekëndëshi','triangle','Dreieck'),
 # motorika fine
 ('Bashko pikat','Connect the dots','Punkte verbinden'), ('Boçe e vogël','Small bottle','Kleine Flasche'), ('Hapja e kutisë','Opening a box','Dose öffnen'), ('Hapja e shishes','Opening a bottle','Flasche öffnen'),
 ('Kapëset e rrobave','Clothes pegs','Wäscheklammern'), ('Klasifiko objekte të vogla','Sort small objects','Kleine Gegenstände sortieren'), ('Llastikët në gotë','Rubber bands on a cup','Gummibänder um einen Becher'),
 ('Loja me forma (5)','Shape game (5)','Formenspiel (5)'), ('Loja me peshq (me magnet)','Fishing game (with magnets)','Angelspiel (mit Magneten)'), ('Ndërto kullën me blloqe','Build a tower of blocks','Turm aus Klötzen bauen'),
 ('Ndërto kullën me gota','Build a tower of cups','Turm aus Bechern bauen'), ('Ngjyrosja','Colouring','Ausmalen'), ('Peizazh (imitim)','Landscape (copying)','Landschaft (abmalen)'),
 ('Perla e madhe në pe','Big beads on a string','Große Perlen auffädeln'), ('Perla e vogël në pe','Small beads on a string','Kleine Perlen auffädeln'), ('Po, vetë / me ndihmë / ende jo','Yes, alone / with help / not yet','Ja, allein / mit Hilfe / noch nicht'),
 ('Prerja me gërshërë','Cutting with scissors','Schneiden mit der Schere'), ('Rruazat në pe','Beads on a string','Perlen auffädeln'), ('Shkopinjtë në shishe','Sticks into a bottle','Stäbchen in eine Flasche'),
 ('Topat me kapëse','Balls with tongs','Bälle mit der Zange'), ('Zhetoni i madh në kuti','Big tokens into a box','Große Chips in eine Dose'), ('Zhetoni i vogël në kuti','Small tokens into a box','Kleine Chips in eine Dose'),
 ('Zhvendosja e objekteve me gota','Moving objects with cups','Gegenstände mit Bechern umsetzen'),
 # motorika globale
 ('Balanca në top (5 s, 10 s)','Balance on a ball (5 s, 10 s)','Gleichgewicht auf dem Ball (5 s, 10 s)'), ('Ec mbrapsht','Walk backwards','Rückwärts gehen'), ('Ec në rrathë','Walk through hoops','Durch Reifen gehen'),
 ('Ec në vijë të drejtë','Walk along a straight line','Auf einer geraden Linie gehen'), ('Ec zig-zag','Walk in a zigzag','Im Zickzack gehen'), ('Hyr nën pengesë','Crawl under an obstacle','Unter einem Hindernis durchkriechen'),
 ('Kalo pengesën','Step over the obstacle','Über das Hindernis steigen'), ('Kap topat nga lart','Catch balls from above','Bälle von oben fangen'), ('Kape topin','Catch the ball','Fang den Ball'),
 ('Kërce mbi pengesë','Jump over an obstacle','Über ein Hindernis springen'), ('Kërce me këmbë të hapura','Jump with legs apart','Mit gespreizten Beinen springen'), ('Kërce me njërën këmbë','Hop on one leg','Auf einem Bein hüpfen'),
 ('Kërce në rrathë','Jump into hoops','In Reifen springen'), ('Rrotullo topin e madh','Roll the big ball','Den großen Ball rollen'), ('Shtrojat shqisore (me duar)','Sensory mats (with hands)','Sinnesmatten (mit den Händen)'),
 ('Shtrojat shqisore (me këmbë)','Sensory mats (with feet)','Sinnesmatten (mit den Füßen)'), ('Shtyje topin me këmbë','Push the ball with your foot','Den Ball mit dem Fuß schieben'),
 ('Shtyp topin e pembë','Press the pink ball','Den rosa Ball drücken'), ('Shtyp topin e verdhë','Press the yellow ball','Den gelben Ball drücken'), ('Topi në shenjë','Ball at the target','Ball ins Ziel'),
 ('Vrapo te konat','Run to the cones','Zu den Hütchen rennen'), ('Zhvendosja e topave','Moving balls','Bälle umsetzen'),
 # vetëkujdesi
 ('Deodoranti','Deodorant','Deo'), ('Kapja e flokëve','Tying hair up','Haare zusammenbinden'), ('Krehja e flokëve','Combing hair','Haare kämmen'), ('Lidhja e lidhëseve','Tying shoelaces','Schnürsenkel binden'),
 ('Mbathja e patikave','Putting on trainers','Turnschuhe anziehen'), ('Mbyllja e zinxhirit','Closing a zip','Reißverschluss schließen'), ('Ngrënia vetë me lugë','Eating alone with a spoon','Allein mit dem Löffel essen'),
 ('Ngrënia vetë me pirun','Eating alone with a fork','Allein mit der Gabel essen'), ('Palosja e duksit','Folding a sweatshirt','Pullover falten'), ('Palosja e maicës','Folding a T-shirt','T-Shirt falten'),
 ('Palosja e pantallonave','Folding trousers','Hose falten'), ('Pastrimi i dhëmbëve','Brushing teeth','Zähneputzen'), ('Pastrimi i tavolinës','Clearing the table','Tisch abräumen'),
 ('Prerja e flokëve (pa protestë)','Haircut (without protest)','Haare schneiden (ohne Protest)'), ('Prerja e thonjve (pa protestë)','Nail cutting (without protest)','Nägel schneiden (ohne Protest)'),
 ('Përdorimi i tualetit','Using the toilet','Toilette benutzen'), ('Përgatitja e çantës','Packing the bag','Tasche packen'), ('Shtrimi i tavolinës','Setting the table','Tisch decken'),
 ('Veshja e jaknës','Putting on a jacket','Jacke anziehen'), ('Veshja e maicës','Putting on a T-shirt','T-Shirt anziehen'), ('Veshja e pantallonave','Putting on trousers','Hose anziehen'),
 ('Veshja e çorapeve','Putting on socks','Socken anziehen'), ('Zbathja e patikave','Taking off trainers','Turnschuhe ausziehen'), ('Zgjidhja e lidhëseve','Untying shoelaces','Schnürsenkel öffnen'),
 ('Zhveshja e jaknës','Taking off a jacket','Jacke ausziehen'), ('Zhveshja e maicës','Taking off a T-shirt','T-Shirt ausziehen'), ('Zhveshja e pantallonave','Taking off trousers','Hose ausziehen'),
 ('Zhveshja e çorapeve','Taking off socks','Socken ausziehen')]: put(sq, en, de)
put('madh', 'big', 'groß'); put('veshi', 'ear', 'Ohr')

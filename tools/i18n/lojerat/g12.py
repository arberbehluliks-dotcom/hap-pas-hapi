# Pjesët e shtuara nga libri: çka ka gabim, PSE/KUR, tregimet e komplikuara, fotot e mëdha, lojërat me radhë, klasifikimi në distancë
T = {}
def put(sq, en, de): T[sq] = (en, de)
def rows(txt):
    for r in txt.strip().split('\n'): put(*[x.strip() for x in r.split('|')])
# përgjigjet me figura (edhe te «Pritet p.sh.»)
ANS = '''Bie shi|It is raining|Es regnet
Ka diell|The sun is shining|Die Sonne scheint
Është natë|It is night|Es ist Nacht
Bën ftohtë|It is cold|Es ist kalt
Bën nxehtë|It is hot|Es ist heiß
Është ditëlindje|It is a birthday|Es ist Geburtstag
Është errësirë|It is dark|Es ist dunkel
Është ditë|It is daytime|Es ist Tag
Kemi një mollë|We have an apple|Wir haben einen Apfel
Na dhemb diçka|Something hurts|Uns tut etwas weh
Kemi një dhuratë|We have a present|Wir haben ein Geschenk
Duam të luajmë|We want to play|Wir wollen spielen
Duam të blejmë bukë|We want to buy bread|Wir wollen Brot kaufen
Duam të flemë|We want to sleep|Wir wollen schlafen
Duam t’i lajmë dhëmbët|We want to brush our teeth|Wir wollen Zähne putzen
Që të jenë të pastër|So that they are clean|Damit sie sauber sind
Që të luajmë futboll|To play football|Um Fußball zu spielen
Që të flemë|To sleep|Um zu schlafen
Është e ndotur|It is dirty|Es ist schmutzig
Mori një dhuratë|She got a present|Sie hat ein Geschenk bekommen
I dhemb koka|Her head hurts|Ihr tut der Kopf weh
Është i lodhur|He is tired|Er ist müde
Ka uri|He is hungry|Er hat Hunger
Do të luajë|He wants to play|Er will spielen
Natën|At night|In der Nacht
Ditën|During the day|Am Tag
Kur hamë mollë|When we eat an apple|Wenn wir einen Apfel essen
Në mëngjes|In the morning|Am Morgen
Për ditëlindje|On a birthday|Am Geburtstag
Kur bie shi|When it rains|Wenn es regnet
Kur ka diell|When the sun shines|Wenn die Sonne scheint
Kur flemë|When we sleep|Wenn wir schlafen
Kur bie borë|When it snows|Wenn es schneit
Kur bën nxehtë|When it is hot|Wenn es heiß ist
Kur hamë|When we eat|Wenn wir essen
Kur na dhemb koka|When our head hurts|Wenn uns der Kopf wehtut
Kur i lajmë dhëmbët|When we brush our teeth|Wenn wir Zähne putzen
Kur jemi të sëmurë|When we are ill|Wenn wir krank sind
Kur luajmë|When we play|Wenn wir spielen
Kur marrim dhuratë|When we get a present|Wenn wir ein Geschenk bekommen
Para se të hamë|Before we eat|Bevor wir essen
Kur jemi në gjumë|When we are asleep|Wenn wir im Schlaf sind
Pas shiut|After the rain|Nach dem Regen
Peshku jeton në ujë, jo në pemë|Fish live in water, not in trees|Fische leben im Wasser, nicht auf Bäumen
Në pjatë vihet ushqimi, jo këpucët|Food goes on a plate, not shoes|Auf den Teller gehört Essen, keine Schuhe
Lopa nuk fle në shtrat|A cow does not sleep in a bed|Eine Kuh schläft nicht im Bett
Molla nuk është e kaltër|Apples are not blue|Äpfel sind nicht blau
Elefanti është shumë i madh për karrigen|The elephant is too big for the chair|Der Elefant ist zu groß für den Stuhl
Biçikleta ecën në rrugë, jo në qiell|A bike goes on the road, not in the sky|Ein Fahrrad fährt auf der Straße, nicht am Himmel
Makina ecën në rrugë, jo në ujë|A car goes on the road, not on water|Ein Auto fährt auf der Straße, nicht auf dem Wasser
Në çizme vihet këmba, jo akullorja|A foot goes in a boot, not ice cream|In den Stiefel gehört der Fuß, kein Eis'''
rows(ANS)
for r in ANS.split('\n'):
    a, en, de = r.split('|'); put(f'Pritet p.sh. «{a}».', f'Expected e.g. "{en}".', f'Erwartet z. B. „{de}".')
rows('''Pse e hapim ombrellën?|Why do we open the umbrella?|Warum machen wir den Regenschirm auf?
Pse i veshim dorezat?|Why do we put on gloves?|Warum ziehen wir Handschuhe an?
Pse i vëmë syzet e diellit?|Why do we wear sunglasses?|Warum setzen wir die Sonnenbrille auf?
Pse e ndezim dritën?|Why do we turn on the light?|Warum machen wir das Licht an?
Pse shkojmë te mjeku?|Why do we go to the doctor?|Warum gehen wir zum Arzt?
Pse shkojmë në market?|Why do we go to the shop?|Warum gehen wir in den Supermarkt?
Pse i lajmë dhëmbët?|Why do we brush our teeth?|Warum putzen wir uns die Zähne?
Pse e lajmë maicën?|Why do we wash the T-shirt?|Warum waschen wir das T-Shirt?
Pse u gëzua Era?|Why was Era happy?|Warum hat sich Era gefreut?
Pse po fle Arti?|Why is Arti sleeping?|Warum schläft Arti?
Kur flemë?|When do we sleep?|Wann schlafen wir?
Kur zgjohemi?|When do we wake up?|Wann wachen wir auf?
Kur e hapim ombrellën?|When do we open the umbrella?|Wann machen wir den Regenschirm auf?
Kur bëjmë njeri bore?|When do we build a snowman?|Wann bauen wir einen Schneemann?
Kur i shohim yjet?|When do we see the stars?|Wann sehen wir die Sterne?
Kur notojmë në det?|When do we swim in the sea?|Wann schwimmen wir im Meer?
Kur e hamë tortën?|When do we eat the cake?|Wann essen wir die Torte?
Kur shkojmë te mjeku?|When do we go to the doctor?|Wann gehen wir zum Arzt?
Kur i lajmë duart?|When do we wash our hands?|Wann waschen wir uns die Hände?
Kur del ylberi?|When does the rainbow come out?|Wann kommt der Regenbogen?
PSE? me figura|WHY? with pictures|WARUM? mit Bildern
KUR? me figura|WHEN? with pictures|WANN? mit Bildern
Pse? Kur? me fjalë|Why? When? in words|Warum? Wann? mit Worten
Prek përgjigjen e duhur.|Tap the right answer.|Tippe auf die richtige Antwort.
Pa figurë. Fëmija përgjigjet me fjalë.|No picture. The child answers in words.|Ohne Bild. Das Kind antwortet mit Worten.
Çka ka gabim?|What is wrong?|Was stimmt nicht?
Çka ka gabim në këtë foto?|What is wrong in this photo?|Was stimmt auf diesem Foto nicht?
Cila foto ka gabim?|Which photo is wrong?|Welches Foto stimmt nicht?
Gjeje foton me gabim|Find the wrong photo|Finde das falsche Foto
Njëra foto tregon diçka që s’mund të jetë.|One photo shows something that cannot be.|Ein Foto zeigt etwas, das es nicht geben kann.
Thuaj çka ka gabim|Say what is wrong|Sag, was nicht stimmt
Fëmija e shpjegon me fjalë.|The child explains it in words.|Das Kind erklärt es mit Worten.
peshku në pemë|fish in a tree|Fisch auf dem Baum
këpucët në pjatë|shoes on a plate|Schuhe auf dem Teller
lopa në shtrat|cow in bed|Kuh im Bett
molla e kaltër|blue apple|blauer Apfel
elefanti mbi karrige|elephant on a chair|Elefant auf dem Stuhl
biçikleta mbi re|bike on a cloud|Fahrrad auf der Wolke
makina në det|car in the sea|Auto im Meer
akullorja në çizme|ice cream in a boot|Eis im Stiefel
Lojërat me radhë|Turn-taking games|Spiele mit Abwechseln
Kartat e kujtesës|Memory cards|Memory
kartat e kujtesës|memory cards|Memory
Hap dy karta. A janë të njëjta?|Open two cards. Are they the same?|Decke zwei Karten auf. Sind sie gleich?
Gjej dy të njëjta!|Find two the same!|Finde zwei gleiche!
X dhe O|Noughts and crosses|Tic-Tac-Toe
X dhe O me prindin|Noughts and crosses with a parent|Tic-Tac-Toe mit den Eltern
X dhe O në letër|Noughts and crosses on paper|Tic-Tac-Toe auf Papier
Me radhë: fëmija vë mollë, prindi vë banane. Fiton kush bën tri në rresht.|Take turns: the child places apples, the parent places bananas. Three in a row wins.|Abwechselnd: Das Kind legt Äpfel, der Elternteil Bananen. Drei in einer Reihe gewinnt.
Bëj tri në rresht!|Make three in a row!|Schaffe drei in einer Reihe!
Fëmija|Child|Kind
Prindi|Parent|Elternteil
Mollë|Apple|Apfel
Banane|Banana|Banane
Vend i lirë|Empty square|Freies Feld
Karta e hapur|Open card|Offene Karte
Karta e mbyllur|Closed card|Verdeckte Karte
Lojëra me prindin|Games with a parent|Spiele mit den Eltern
Lojërat e librit me sende të vërteta.|Games with real objects.|Spiele mit echten Gegenständen.
Basketboll|Basketball|Basketball
Rruga me makina|Car road|Autostraße
Pop up|Pop up|Pop-up
Kartat e kujtesës në tavolinë|Memory cards on the table|Memory am Tisch
Hidheni topin në kosh ose në një kuti me radhë, nga 3 herë secili. A e priti radhën?|Take turns throwing the ball into a basket or a box, 3 times each. Did the child wait for their turn?|Werft den Ball abwechselnd in einen Korb oder eine Kiste, je 3-mal. Hat das Kind gewartet, bis es dran war?
Bëni një rrugë me kube ose me shirit në dysheme dhe ngisni makinat. A luajti bashkë me ju?|Make a road on the floor with blocks or tape and drive the cars. Did the child play together with you?|Baut mit Bausteinen oder Klebeband eine Straße auf dem Boden und fahrt mit den Autos. Hat das Kind mit Ihnen zusammen gespielt?
Me një lodër që kërcen lart kur e shtyp: thoni «një, dy, tre!» dhe pritni. A e priti çastin?|With a toy that pops up when pressed: say "one, two, three!" and wait. Did the child wait for the moment?|Mit einem Spielzeug, das auf Druck hochspringt: Sagen Sie „eins, zwei, drei!" und warten Sie. Hat das Kind den Moment abgewartet?
Ktheni 6 letra përmbys dhe gjeni çiftet me radhë. A e priti radhën?|Put 6 cards face down and take turns finding the pairs. Did the child wait for their turn?|Legt 6 Karten verdeckt hin und sucht abwechselnd die Paare. Hat das Kind gewartet, bis es dran war?
Luajeni në letër. A e vuri shenjën vetëm kur e kishte radhën?|Play it on paper. Did the child make a mark only on their turn?|Spielt es auf Papier. Hat das Kind nur gezeichnet, wenn es dran war?
Me gota dhe në distancë|With cups and at a distance|Mit Bechern und auf Entfernung
Me sende të vërteta: së pari në gota, pastaj në kuti larg fëmijës.|With real objects: first into cups, then into boxes away from the child.|Mit echten Gegenständen: zuerst in Becher, dann in Kisten weiter weg vom Kind.
Fut lugët në një gotë dhe lapsat në tjetrën!|Put the spoons in one cup and the pencils in the other!|Steck die Löffel in einen Becher und die Stifte in den anderen!
Nda lodrat dhe rrobat në dy kuti!|Sort the toys and the clothes into two boxes!|Sortiere Spielsachen und Kleidung in zwei Kisten!
Nda kubet sipas ngjyrës!|Sort the blocks by colour!|Sortiere die Bausteine nach Farbe!
Merre makinën dhe çoje te kutia e lodrave!|Take the car and bring it to the toy box!|Nimm das Auto und bring es zur Spielzeugkiste!
Merre çorapen dhe çoje te kutia e rrobave!|Take the sock and bring it to the clothes box!|Nimm die Socke und bring sie zur Kleiderkiste!
Merre mollën dhe çoje te kutia e ushqimeve!|Take the apple and bring it to the food box!|Nimm den Apfel und bring ihn zur Essenskiste!
Dy gota mbi tavolinë. A e vendosi ku duhet?|Two cups on the table. Did it go in the right place?|Zwei Becher auf dem Tisch. Kam es an den richtigen Platz?
Dy kuti pranë fëmijës. A e vendosi ku duhet?|Two boxes next to the child. Did it go in the right place?|Zwei Kisten neben dem Kind. Kam es an den richtigen Platz?
Dy ose tri kuti, një për çdo ngjyrë. A e vendosi ku duhet?|Two or three boxes, one per colour. Did it go in the right place?|Zwei oder drei Kisten, eine pro Farbe. Kam es an den richtigen Platz?
Kutia është 2–3 metra larg. A e vendosi ku duhet?|The box is 2–3 metres away. Did it go in the right place?|Die Kiste steht 2–3 Meter entfernt. Kam es an den richtigen Platz?
Kutia është në anën tjetër të dhomës. A e vendosi ku duhet?|The box is on the other side of the room. Did it go in the right place?|Die Kiste steht auf der anderen Seite des Zimmers. Kam es an den richtigen Platz?
Kërkojini fëmijës ta bëjë vetë. Pastaj shënoni si e bëri.|Ask the child to do it alone. Then mark how it went.|Bitten Sie das Kind, es allein zu machen. Notieren Sie dann, wie es ging.
Fotot e mëdha|Big photos|Große Fotos
Shikojeni foton bashkë. Fëmija tregon çka sheh.|Look at the photo together. The child says what they see.|Schaut das Foto zusammen an. Das Kind erzählt, was es sieht.
Çka sheh në foto?|What do you see in the photo?|Was siehst du auf dem Foto?
dita me borë|snowy day|Schneetag
Tregime të komplikuara|Longer stories|Längere Geschichten
Pesë pjesë me radhë.|Five parts in order.|Fünf Teile der Reihe nach.
Shiu në park|Rain in the park|Regen im Park
Supa|The soup|Die Suppe
Dita e Erës|Era's day|Eras Tag
Hapin ombrellën|They open the umbrella|Sie öffnen den Regenschirm
Del dielli|The sun comes out|Die Sonne kommt heraus
Luajnë me top|They play with a ball|Sie spielen Ball
Blejnë perime|They buy vegetables|Sie kaufen Gemüse
I lajnë perimet|They wash the vegetables|Sie waschen das Gemüse
Mami gatuan|Mum cooks|Mama kocht
Supa është gati|The soup is ready|Die Suppe ist fertig
E hanë me lugë|They eat it with a spoon|Sie essen sie mit dem Löffel
Shkon në shkollë|Goes to school|Geht in die Schule
Fle në mbrëmje|Sleeps in the evening|Schläft am Abend
Lopa ha bar|The cow eats grass|Die Kuh frisst Gras
Jep qumësht|It gives milk|Sie gibt Milch
E blejmë në market|We buy it in the shop|Wir kaufen sie im Supermarkt
E hedhim në tas|We pour it into a bowl|Wir gießen sie in eine Schüssel
E hamë me shije|We enjoy eating it|Wir essen sie mit Genuss
Pritet: vijnë retë, pastaj bie shi, pastaj hapin ombrellën, pastaj del dielli, pastaj luajnë me top. A i tha pjesët me radhë?|Expected: clouds come, then it rains, then they open the umbrella, then the sun comes out, then they play with a ball. Were the parts in order?|Erwartet: Wolken kommen, dann regnet es, dann öffnen sie den Regenschirm, dann kommt die Sonne heraus, dann spielen sie Ball. Waren die Teile in der richtigen Reihenfolge?
Pritet: blejnë perime, pastaj i lajnë perimet, pastaj mami gatuan, pastaj supa është gati, pastaj e hanë me lugë. A i tha pjesët me radhë?|Expected: they buy vegetables, then wash them, then mum cooks, then the soup is ready, then they eat it with a spoon. Were the parts in order?|Erwartet: Sie kaufen Gemüse, dann waschen sie es, dann kocht Mama, dann ist die Suppe fertig, dann essen sie sie mit dem Löffel. Waren die Teile in der richtigen Reihenfolge?
Pritet: zgjohet, pastaj lan dhëmbët, pastaj vishet, pastaj shkon në shkollë, pastaj fle në mbrëmje. A i tha pjesët me radhë?|Expected: wakes up, then brushes teeth, then gets dressed, then goes to school, then sleeps in the evening. Were the parts in order?|Erwartet: wacht auf, putzt dann die Zähne, zieht sich dann an, geht dann in die Schule, schläft dann am Abend. Waren die Teile in der richtigen Reihenfolge?
Pritet: lopa ha bar, pastaj jep qumësht, pastaj e blejmë në market, pastaj e hedhim në tas, pastaj e hamë me shije. A i tha pjesët me radhë?|Expected: the cow eats grass, then gives milk, then we buy it in the shop, then pour it into a bowl, then enjoy eating it. Were the parts in order?|Erwartet: Die Kuh frisst Gras, dann gibt sie Milch, dann kaufen wir sie im Supermarkt, dann gießen wir sie in eine Schüssel, dann essen wir sie mit Genuss. Waren die Teile in der richtigen Reihenfolge?
Hapat: vesh maicën → vesh pantallonat → mbath çorapet → mbath këpucët. A i tha me radhë?|Steps: put on the T-shirt → put on the trousers → put on the socks → put on the shoes. Were they in order?|Schritte: T-Shirt anziehen → Hose anziehen → Socken anziehen → Schuhe anziehen. War die Reihenfolge richtig?
Me çka i krehim flokët?|What do we comb our hair with?|Womit kämmen wir uns die Haare?
Me çka e fshijmë atë që kemi shkruar?|What do we rub out writing with?|Womit radieren wir Geschriebenes weg?
Ku e vëmë kokën kur flemë?|Where do we put our head when we sleep?|Wohin legen wir den Kopf, wenn wir schlafen?
Me çka e pastrojmë hundën?|What do we wipe our nose with?|Womit putzen wir uns die Nase?
krehëri|the comb|der Kamm
goma|the rubber|der Radiergummi
jastëku|the pillow|das Kissen
shamia e letrës|the tissue|das Taschentuch
shamia e letrës – peshqiri|tissue – towel|Taschentuch – Handtuch
Çka kanë ndryshe shamia e letrës dhe peshqiri?|How are a tissue and a towel different?|Was ist bei Taschentuch und Handtuch anders?
Thuaj diçka që nuk të pëlqen.|Say something you do not like.|Sag etwas, das du nicht magst.
Thuaj diçka që të bën të mërzitur.|Say something that makes you sad.|Sag etwas, das dich traurig macht.
Thuaj diçka që të pëlqen.|Say something you like.|Sag etwas, das du magst.
Thuaj diçka që është e pastër.|Say something that is clean.|Sag etwas, das sauber ist.
Thuaj diçka që është e shkurtër.|Say something that is short.|Sag etwas, das kurz ist.
Cila është e pastër?|Which one is clean?|Was ist sauber?
Cila është e shkurtër?|Which one is short?|Was ist kurz?
nuk të pëlqen|you do not like|magst du nicht
të bën të mërzitur|makes you sad|macht dich traurig
të pëlqen|you like|magst du
është e pastër|is clean|ist sauber
është e shkurtër|is short|ist kurz
P.sh. akullorja, topi, përralla|E.g. ice cream, a ball, a story|Z. B. Eis, ein Ball, ein Märchen
P.sh. kur prishet lodra|E.g. when a toy breaks|Z. B. wenn ein Spielzeug kaputtgeht
P.sh. lapsi i vogël, bishti i lepurit|E.g. a small pencil, a rabbit's tail|Z. B. ein kleiner Stift, der Hasenschwanz
P.sh. maica e larë, duart pas larjes|E.g. a washed T-shirt, hands after washing|Z. B. ein gewaschenes T-Shirt, die Hände nach dem Waschen
P.sh. zhurma, një ushqim|E.g. noise, a certain food|Z. B. Lärm, ein bestimmtes Essen''')
for t in ('Shiu në park', 'Supa', 'Dita e Erës', 'Qumështi'):
    en, de = {**{'Qumështi': ('Milk', 'Milch')}, **T}[t]; put(f'{t}: çka ndodh së pari?', f'{en}: what happens first?', f'{de}: Was passiert zuerst?')
L3 = {'bari, porta, vendet për njerëz': ('grass, goal, seats', 'Rasen, Tor, Sitzplätze'), 'deti, rëra, qielli': ('sea, sand, sky', 'Meer, Sand, Himmel'), 'divani, tavolina, dritarja': ('sofa, table, window', 'Sofa, Tisch, Fenster'),
      'dollapi, shporeti, lavamani': ('cupboard, cooker, sink', 'Schrank, Herd, Spüle'), 'lavamani, pasqyra, peshqiri': ('sink, mirror, towel', 'Waschbecken, Spiegel, Handtuch'), 'pemët, bari, rruga': ('trees, grass, path', 'Bäume, Gras, Weg'),
      'pemët, bora, qielli': ('trees, snow, sky', 'Bäume, Schnee, Himmel'), 'raftet, ushqimet, rruga në mes': ('shelves, food, the aisle', 'Regale, Lebensmittel, der Gang')}
for a, (en, de) in L3.items(): put(f'Pritet të thotë së paku 3 gjëra. P.sh. {a}.', f'The child should name at least 3 things. E.g. {en}.', f'Das Kind soll mindestens 3 Dinge nennen. Z. B. {de}.')
SEND = [('goma', 'gomën', 'Fshijmë', 'the rubber', 'We rub out', 'der Radiergummi', 'den Radiergummi', 'dem Radiergummi', 'Wir radieren'), ('jastëku', 'jastëkun', 'E vëmë kokën mbi të', 'the pillow', 'We put our head on it', 'das Kissen', 'das Kissen', 'dem Kissen', 'Wir legen den Kopf darauf'),
        ('krehëri', 'krehërin', 'Krehim flokët', 'the comb', 'We comb our hair', 'der Kamm', 'den Kamm', 'dem Kamm', 'Wir kämmen die Haare'), ('shamia e letrës', 'shaminë e letrës', 'Pastrojmë hundën', 'the tissue', 'We wipe our nose', 'das Taschentuch', 'das Taschentuch', 'dem Taschentuch', 'Wir putzen uns die Nase')]
for n, acc, u, en, enu, de, dea, ded, deu in SEND:
    put(f'A tha p.sh. «{u}»?', f'Did the child say e.g. "{enu}"?', f'Hat das Kind z. B. „{deu}" gesagt?'); put(f'Pa figurë. A tha p.sh. «{u}»?', f'No picture. Did the child say e.g. "{enu}"?', f'Ohne Bild. Hat das Kind z. B. „{deu}" gesagt?')
    put(f'Pa figurë. A tha «{n}»?', f'No picture. Did the child say "{en}"?', f'Ohne Bild. Hat das Kind „{de}" gesagt?'); put(f'Çka bëjmë me {acc}?', f'What do we do with {en}?', f'Was machen wir mit {ded}?')
    put(f'Krijoni situatën: i duhet {n}.', f'Create the situation: the child needs {en}.', f'Schaffen Sie die Situation: Das Kind braucht {dea}.'); put(f'Pritet: «Ma jep {acc}» ose «Dua {acc}».', f'Expected: "Give me {en}" or "I want {en}".', f'Erwartet: „Gib mir {dea}" oder „Ich möchte {dea}".')
for e in ('🍌 🍋 🧀 🐤', '🐘 🚚 🚌 🪨', '🚗 🚌 🚚 🚑', '🚲 🛵 🛴', '🥛 💧 🥤', '🧊 🍦 ⛄ ❄️', '🪶 🎈 🍃 ✉️'): put(f'P.sh. {e}', f'E.g. {e}', f'Z. B. {e}')
rows('''kur bie shi|when it rains|wenn es regnet
në ujë|in the water|im Wasser
të kripura|salty|salzig
ëmbëlsira|sweets|Süßes
Foto|Photo|Foto
Unë / ti / ne / ju|I / you / we / you (plural)|ich / du / wir / ihr
Luajeni me lëvizje të vërteta, pastaj pyeteni.|Act it out with real movements, then ask.|Spielen Sie es mit echten Bewegungen, dann fragen Sie.''')

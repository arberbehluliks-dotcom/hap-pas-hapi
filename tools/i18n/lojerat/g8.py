# Modulet e librit: përshkruaj dhe lidh, tregimet në figura
T = {}
def put(sq, en, de): T[sq] = (en, de)
# --- Thuaj 3 …
L3 = [('anëtarë të familjes','family members','Familienmitglieder','P.sh. mami, babi, vëllai','E.g. mum, dad, brother','Z. B. Mama, Papa, Bruder'),
 ('emra djemsh',"boys' names",'Jungennamen','P.sh. Arti, Lisi, Miri','E.g. Arti, Lisi, Miri','Z. B. Arti, Lisi, Miri'), ('emra vajzash',"girls' names",'Mädchennamen','P.sh. Era, Dea, Rita','E.g. Era, Dea, Rita','Z. B. Era, Dea, Rita'),
 ('fruta','fruits','Obstsorten','P.sh. 🍎 🍌 🍇','E.g. 🍎 🍌 🍇','Z. B. 🍎 🍌 🍇'), ('gjëra me ngjyrë të kuqe','red things','rote Dinge','P.sh. 🍎 🍓 🍅','E.g. 🍎 🍓 🍅','Z. B. 🍎 🍓 🍅'),
 ('gjëra që i hamë','things we eat','Dinge, die wir essen','P.sh. 🍞 🍎 🧀','E.g. 🍞 🍎 🧀','Z. B. 🍞 🍎 🧀'), ('gjëra që i kanë njerëzit dhe kafshët','things people and animals both have','Dinge, die Menschen und Tiere haben','P.sh. sy, veshë, gojë','E.g. eyes, ears, mouth','Z. B. Augen, Ohren, Mund'),
 ('gjëra që i mbathim','things we put on our feet','Dinge, die wir an die Füße ziehen','P.sh. 👟 🧦 🥾','E.g. 👟 🧦 🥾','Z. B. 👟 🧦 🥾'), ('gjëra që i pimë','things we drink','Dinge, die wir trinken','P.sh. 🥛 💧 🧃','E.g. 🥛 💧 🧃','Z. B. 🥛 💧 🧃'),
 ('gjëra që i veshin djemtë dhe vajzat','things boys and girls wear','Dinge, die Jungen und Mädchen anziehen','P.sh. 👕 👖 🧥','E.g. 👕 👖 🧥','Z. B. 👕 👖 🧥'),
 ('gjëra që të kujtojnë Vitin e Ri','things that remind you of New Year','Dinge, die dich an Silvester erinnern','P.sh. 🎄 🎆 🎁','E.g. 🎄 🎆 🎁','Z. B. 🎄 🎆 🎁'),
 ('insekte','insects','Insekten','P.sh. 🐝 🐜 🦋','E.g. 🐝 🐜 🦋','Z. B. 🐝 🐜 🦋'), ('kafshë që jetojnë në ujë','animals that live in water','Tiere, die im Wasser leben','P.sh. 🐟 🐬 🐙','E.g. 🐟 🐬 🐙','Z. B. 🐟 🐬 🐙'),
 ('kafshë të vogla','small animals','kleine Tiere','P.sh. 🐭 🐰 🐤','E.g. 🐭 🐰 🐤','Z. B. 🐭 🐰 🐤'), ('qytete','towns','Städte','P.sh. Prishtina, Prizreni, Peja','E.g. London, Pristina, Vienna','Z. B. Berlin, Prishtina, Wien'),
 ('rroba të dimrit','winter clothes','Winterkleidung','P.sh. 🧥 🧣 🧤','E.g. 🧥 🧣 🧤','Z. B. 🧥 🧣 🧤'), ('rroba të verës','summer clothes','Sommerkleidung','P.sh. 🩳 👕 🩴','E.g. 🩳 👕 🩴','Z. B. 🩳 👕 🩴'),
 ('shtete','countries','Länder','P.sh. Kosova, Shqipëria, Gjermania','E.g. Kosovo, Albania, Germany','Z. B. Kosovo, Albanien, Deutschland'),
 ('ushqime jo të shëndetshme','unhealthy foods','ungesunde Lebensmittel','P.sh. 🍭 🍟 🍩','E.g. 🍭 🍟 🍩','Z. B. 🍭 🍟 🍩'), ('ushqime të shëndetshme','healthy foods','gesunde Lebensmittel','P.sh. 🍎 🥕 🥦','E.g. 🍎 🥕 🥦','Z. B. 🍎 🥕 🥦')]
for sq, en, de, exsq, exen, exde in L3:
    put(f'Thuaj 3 {sq}.', f'Name 3 {en}.', f'Nenne 3 {de}.'); put(sq, en, de); put(exsq, exen, exde)
ABOUT = [('akulloren','ice cream','das Eis'), ('babin','Dad','Papa'), ('bananen','a banana','die Banane'), ('gjyshen','Grandma','Oma'), ('gjyshin','Grandpa','Opa'), ('kapelën','a hat','die Mütze'),
 ('librin','a book','das Buch'), ('lugën','a spoon','den Löffel'), ('macen','a cat','die Katze'), ('makinën','a car','das Auto'), ('mamin','Mum','Mama'), ('mollën','an apple','den Apfel'),
 ('ombrellën','an umbrella','den Regenschirm'), ('qenin','a dog','den Hund'), ('shokun ose shoqen','your friend','deinen Freund oder deine Freundin'), ('shtratin','a bed','das Bett'),
 ('topin','a ball','den Ball'), ('vëllain ose motrën','your brother or sister','deinen Bruder oder deine Schwester')]
for sq, en, de in ABOUT: put(f'Thuaj 3 gjëra për {sq}.', f'Say 3 things about {en}.', f'Sag 3 Dinge über {de}.')
put('shokun ose shoqen', 'your friend', 'deinen Freund oder deine Freundin'); put('vëllain ose motrën', 'your brother or sister', 'deinen Bruder oder deine Schwester')
# --- dallime / ngjashmëri
N = {'banania':('banana','Banane','die'), 'limoni':('lemon','Zitrone','die'), 'biçikleta':('bike','Fahrrad','das'), 'makina':('car','Auto','das'), 'dhia':('goat','Ziege','die'), 'bleta':('bee','Biene','die'),
 'dita':('day','Tag','der'), 'nata':('night','Nacht','die'), 'gota':('cup','Becher','der'), 'shishja':('bottle','Flasche','die'), 'lëngu':('juice','Saft','der'), 'uji':('water','Wasser','das'),
 'maica':('T-shirt','T-Shirt','das'), 'jakna':('jacket','Jacke','die'), 'mami':('Mum','Mama','die'), 'babi':('Dad','Papa','der'), 'mandarina':('tangerine','Mandarine','die'), 'domatja':('tomato','Tomate','die'),
 'ngjyra':('crayon','Buntstift','der'), 'lapsi':('pencil','Bleistift','der'), 'peshku':('fish','Fisch','der'), 'balena':('whale','Wal','der'), 'elefanti':('elephant','Elefant','der'),
 'piruni':('fork','Gabel','die'), 'luga':('spoon','Löffel','der'), 'qeni':('dog','Hund','der'), 'ujku':('wolf','Wolf','der'), 'qershia':('cherry','Kirsche','die'), 'molla':('apple','Apfel','der'),
 'qumështi':('milk','Milch','die'), 'tavolina':('table','Tisch','der'), 'karrigia':('chair','Stuhl','der'), 'telefoni':('phone','Telefon','das'), 'aparati fotografik':('camera','Kamera','die'),
 'thika':('knife','Messer','das'), 'gërshërët':('scissors','Schere','die'), 'torta':('cake','Torte','die'), 'akullorja':('ice cream','Eis','das'), 'ariu':('bear','Bär','der'),
 'çorapet':('socks','Socken','die'), 'patikat':('trainers','Turnschuhe','die'), 'goma':('rubber','Radiergummi','der'), 'zogu':('bird','Vogel','der'), 'aeroplani':('aeroplane','Flugzeug','das')}
def en_(k): e = N[k][0]; return e if e in ('Mum','Dad') else 'the ' + e
def de_(k): e, d, a = N[k][1], N[k][1], N[k][2]; return e if e in ('Mama','Papa') else f'{a} {d}'
DIFF = ['banania|limoni','biçikleta|makina','dhia|bleta','dita|nata','gota|shishja','lëngu|uji','maica|jakna','mami|babi','mandarina|domatja','ngjyra|lapsi','peshku|balena','peshku|elefanti',
 'piruni|luga','qeni|ujku','qershia|molla','qumështi|molla','tavolina|karrigia','telefoni|aparati fotografik','thika|gërshërët','torta|akullorja','ujku|ariu','çorapet|patikat']
SAME = ['goma|lapsi','limoni|banania','makina|biçikleta','zogu|aeroplani','çorapet|maica']
for p in DIFF:
    a, b = p.split('|'); put(f'Çka kanë ndryshe {a} dhe {b}?', f'How are {en_(a)} and {en_(b)} different?', f'Worin unterscheiden sich {de_(a)} und {de_(b)}?')
    put(f'{a} – {b}', f'{N[a][0]} – {N[b][0]}', f'{N[a][1]} – {N[b][1]}')
for p in SAME:
    a, b = p.split('|'); put(f'Çka kanë të njëjtë {a} dhe {b}?', f'What do {en_(a)} and {en_(b)} have in common?', f'Was haben {de_(a)} und {de_(b)} gemeinsam?')
    put(f'{a} – {b}', f'{N[a][0]} – {N[b][0]}', f'{N[a][1]} – {N[b][1]}')
ASSOC = {'aeroplani':('aeroplane','Flugzeug'), 'akullore':('ice cream','Eis'), 'karrigia':('chair','Stuhl'), 'lapsi':('pencil','Stift'), 'libri':('book','Buch'), 'lopa':('cow','Kuh'), 'luga':('spoon','Löffel'),
 'maica':('T-shirt','T-Shirt'), 'makina':('car','Auto'), 'mjeku':('doctor','Arzt'), 'molla':('apple','Apfel'), 'ora':('clock','Uhr'), 'qeni':('dog','Hund'), 'syzet':('glasses','Brille'), 'tavolina':('table','Tisch'),
 'telefoni':('phone','Telefon'), 'topi':('ball','Ball'), 'treni':('train','Zug'), 'çanta':('bag','Tasche'), 'çokollata':('chocolate','Schokolade')}
for sq, (en, de) in ASSOC.items(): put(f'Çka të kujtohet kur thua «{sq}»?', f'What comes to mind when you say "{en}"?', f'Was fällt dir ein, wenn du „{de}" sagst?')
put('çanta', 'bag', 'Tasche'); put('çokollata', 'chocolate', 'Schokolade')
for sq, en, de in [('Kriteri: 3 fjalë të lidhura (p.sh. akullore → e ftohtë, e ëmbël, verë).','Criterion: 3 related words (e.g. ice cream → cold, sweet, summer).','Kriterium: 3 passende Wörter (z. B. Eis → kalt, süß, Sommer).'),
 ('P.sh. ngjyra, forma, ku e gjejmë, çka bëjmë me të.','E.g. colour, shape, where we find it, what we do with it.','Z. B. Farbe, Form, wo wir es finden, was wir damit machen.'),
 ('P.sh. si duket, çka punon, çka i pëlqen.','E.g. what they look like, what they do, what they like.','Z. B. wie er/sie aussieht, was er/sie arbeitet, was er/sie mag.'),
 ('P.sh. «Fluturojnë, kanë krahë». 1 = mirë, 2 = shumë mirë.','E.g. "They fly, they have wings." 1 = good, 2 = very good.','Z. B. „Sie fliegen, sie haben Flügel." 1 = gut, 2 = sehr gut.'),
 ('P.sh. «I përdorim për të shkruar, në shkollë». 1 = mirë, 2 = shumë mirë.','E.g. "We use them for writing, at school." 1 = good, 2 = very good.','Z. B. „Wir schreiben damit, in der Schule." 1 = gut, 2 = sehr gut.'),
 ('P.sh. «I veshim, janë rroba». 1 = mirë, 2 = shumë mirë.','E.g. "We wear them, they are clothes." 1 = good, 2 = very good.','Z. B. „Wir ziehen sie an, es ist Kleidung." 1 = gut, 2 = sehr gut.'),
 ('P.sh. «Janë të verdhë, janë fruta». 1 = mirë, 2 = shumë mirë.','E.g. "They are yellow, they are fruit." 1 = good, 2 = very good.','Z. B. „Sie sind gelb, es ist Obst." 1 = gut, 2 = sehr gut.'),
 ('P.sh. «Kanë rrota, i ngasim». 1 = mirë, 2 = shumë mirë.','E.g. "They have wheels, we ride them." 1 = good, 2 = very good.','Z. B. „Sie haben Räder, wir fahren damit." 1 = gut, 2 = sehr gut.'),
 ('Pranoni çdo dallim të saktë (madhësia, ngjyra, ku jetojnë, çka bëjmë me to).','Accept any correct difference (size, colour, where they live, what we do with them).','Akzeptieren Sie jeden richtigen Unterschied (Größe, Farbe, wo sie leben, was wir damit machen).'),
 ('Shënoni «Po, vetë» nëse u përgjigj në 3–4 pyetje.','Mark "Yes, alone" if they answered 3–4 questions.','Markieren Sie „Ja, allein", wenn es 3–4 Fragen beantwortet hat.')]: put(sq, en, de)
# --- tregimet në figura: hapat (shqip, en, de)
STEP = [('Akullorja shkrihet','The ice cream melts','Das Eis schmilzt'), ('Bie borë','It snows','Es schneit'), ('Bie shi','It rains','Es regnet'), ('Blen akullore','Buys an ice cream','Kauft ein Eis'),
 ('Blen në market','Shops at the supermarket','Kauft im Supermarkt ein'), ('Bora shkrihet','The snow melts','Der Schnee schmilzt'), ('Bëhet e madhe','It gets big','Er wird groß'), ('Bëhet pulë','Becomes a hen','Wird ein Huhn'),
 ('Bën njeri bore','Builds a snowman','Baut einen Schneemann'), ('Del bima','The plant comes up','Die Pflanze wächst heraus'), ('Del molla','An apple grows','Ein Apfel wächst'), ('Del ylberi','A rainbow appears','Ein Regenbogen erscheint'),
 ('Del zogu','The chick comes out','Das Küken schlüpft'), ('Dielli e nxeh','The sun warms it','Die Sonne wärmt es'), ('E hamë','We eat it','Wir essen es'), ('E hap','Opens it','Macht es auf'), ('E pjek','Bakes it','Backt es'),
 ('Fle','Sleeps','Schläft'), ('Fryn tullumbacen','Blows up the balloon','Bläst den Luftballon auf'), ('Ha mëngjes','Has breakfast','Frühstückt'), ('Kulla bie','The tower falls','Der Turm fällt um'),
 ('Lahet','Has a bath','Badet'), ('Lexon përrallë','Reads a story','Liest eine Geschichte'), ('Luan me arushin','Plays with the teddy','Spielt mit dem Teddy'), ('Lulja rritet','The flower grows','Die Blume wächst'),
 ('Mbjellim','We plant','Wir pflanzen'), ('Mbjellim farën','We plant the seed','Wir pflanzen den Samen'), ('Merr dhuratë','Gets a present','Bekommt ein Geschenk'), ('Merr kubet','Takes the blocks','Nimmt die Klötze'),
 ('Ndërton kullën','Builds the tower','Baut den Turm'), ('Plas','It pops','Er platzt'), ('Përzien','Mixes','Rührt'), ('Rritet pema','The tree grows','Der Baum wächst'), ('Shkon në kopsht','Goes to nursery','Geht in den Kindergarten'),
 ('Vesh dorezat','Puts on gloves','Zieht Handschuhe an'), ('Veza çelet','The egg hatches','Das Ei bricht auf'), ('Vijnë retë','Clouds come','Wolken kommen'), ('Vishet','Gets dressed','Zieht sich an'),
 ('Zgjohet','Wakes up','Wacht auf'), ('Zogu i vogël','The little chick','Das kleine Küken'), ('Çel lulja','The flower opens','Die Blume blüht auf'), ('Çelet','It hatches','Es schlüpft'), ('Veza','The egg','Das Ei'),
 ('Lan dhëmbët','Brushes teeth','Putzt die Zähne')]
SD = {sq.lower(): (en[0].lower() + en[1:], de[0].lower() + de[1:]) for sq, en, de in STEP}
for sq, en, de in STEP: put(sq, en, de)
TOP = [('Akullorja','The ice cream','Das Eis'), ('Bie shi','It rains','Es regnet'), ('Bora','Snow','Schnee'), ('Byreku','Pie','Börek'), ('Dhurata','The present','Das Geschenk'), ('Gjumi','Bedtime','Schlafenszeit'),
 ('Kulla','The tower','Der Turm'), ('Lulja rritet','The flower grows','Die Blume wächst'), ('Molla','The apple','Der Apfel'), ('Mëngjesi','Morning','Der Morgen'), ('Pula','The hen','Das Huhn'),
 ('Për në kopsht','Off to nursery','Ab in den Kindergarten'), ('Tullumbacja','The balloon','Der Luftballon'), ('Veza çelet','The egg hatches','Das Ei schlüpft')]
for sq, en, de in TOP:
    put(sq, en, de); put(f'{sq}: çka ndodh së pari?', f'{en}: what happens first?', f'{de}: Was passiert zuerst?')
EXP = ['bie borë|vesh dorezat|bën njeri bore|bora shkrihet', 'blen akullore|dielli e nxeh|akullorja shkrihet', 'blen në market|përzien|e pjek|e hamë', 'fle|zgjohet|ha mëngjes',
 'fryn tullumbacen|bëhet e madhe|plas', 'lahet|lan dhëmbët|lexon përrallë|fle', 'mbjellim farën|del bima|çel lulja', 'mbjellim|rritet pema|del molla|e hamë', 'merr dhuratë|e hap|luan me arushin',
 'merr kubet|ndërton kullën|kulla bie', 'veza|del zogu|zogu i vogël', 'veza|çelet|zogu i vogël|bëhet pulë', 'vijnë retë|bie shi|del ylberi', 'zgjohet|lan dhëmbët|vishet|shkon në kopsht']
for e in EXP:
    parts = e.split('|')
    sq = 'Pritet: ' + ', pastaj '.join(parts) + '. A i tha pjesët me radhë?'
    en = 'Expected: ' + ', then '.join(SD[p][0] for p in parts) + '. Did they tell the parts in order?'
    de = 'Erwartet: ' + ', dann '.join(SD[p][1] for p in parts) + '. Hat es die Teile der Reihe nach erzählt?'
    put(sq, en, de)
put('Trego çka ndodhi.', 'Tell what happened.', 'Erzähl, was passiert ist.')
put('Çka të kujtohet kur thua «çorapet»?', 'What comes to mind when you say "socks"?', 'Was fällt dir ein, wenn du „Socken" sagst?')

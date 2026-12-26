# Programi i librit, njësitë p-*: shqip → (anglisht, gjermanisht)
T = {}
def put(sq, en, de): T[sq] = (en, de)
# --- p-objektet: emëror, kallëzore shqip, (en emri, de emri, de kallëzore me nyje)
OBJ = [
 ('akullorja','akulloren','ice cream','Eis','das Eis'), ('banania','bananen','banana','Banane','die Banane'), ('buka','bukën','bread','Brot','das Brot'),
 ('dardha','dardhën','pear','Birne','die Birne'), ('djathi','djathin','cheese','Käse','den Käse'), ('domatja','domaten','tomato','Tomate','die Tomate'),
 ('furça e dhëmbëve','furçën e dhëmbëve','toothbrush','Zahnbürste','die Zahnbürste'), ('gërshërët','gërshërët','scissors','Schere','die Schere'),
 ('kapela','kapelën','hat','Mütze','die Mütze'), ('karota','karotën','carrot','Karotte','die Karotte'), ('karrigia','karrigen','chair','Stuhl','den Stuhl'),
 ('këpuca','këpucën','shoe','Schuh','den Schuh'), ('lapsi','lapsin','pencil','Bleistift','den Bleistift'), ('libri','librin','book','Buch','das Buch'),
 ('luga','lugën','spoon','Löffel','den Löffel'), ('maica','maicën','T-shirt','T-Shirt','das T-Shirt'), ('makina','makinën','car','Auto','das Auto'),
 ('molla','mollën','apple','Apfel','den Apfel'), ('pjata','pjatën','plate','Teller','den Teller'), ('portokalli','portokallin','orange','Orange','die Orange'),
 ('qumështi','qumështin','milk','Milch','die Milch'), ('rrushi','rrushin','grapes','Trauben','die Trauben'), ('sapuni','sapunin','soap','Seife','die Seife'),
 ('shtrati','shtratin','bed','Bett','das Bett'), ('telefoni','telefonin','phone','Telefon','das Telefon'), ('topi','topin','ball','Ball','den Ball'),
 ('veza','vezën','egg','Ei','das Ei'), ('çelësi','çelësin','key','Schlüssel','den Schlüssel'), ('çorapet','çorapet','socks','Socken','die Socken'),
]
for nom, acc, en, de, deacc in OBJ:
    put(f'A tha «{nom}»? Pranohet edhe fjala pa nyje.', f'Did they say "{en}"? The word on its own also counts.', f'Hat es „{de}" gesagt? Auch das Wort ohne Artikel zählt.')
    put(f'Preke {acc}!', f'Touch the {en}!', f'Tippe auf {deacc}!')
    put(nom, en, de); put(nom[0].upper() + nom[1:], en[0].upper() + en[1:], de)
for sq, en, de in [
 ('Ku flemë?','Where do we sleep?','Wo schlafen wir?'), ('Ku ulemi?','Where do we sit?','Wo sitzen wir?'),
 ('Me çka e hapim derën?','What do we open the door with?','Womit öffnen wir die Tür?'), ('Me çka e presim letrën?','What do we cut paper with?','Womit schneiden wir Papier?'),
 ('Me çka flasim me gjyshen kur është larg?','What do we use to talk to grandma when she is far away?','Womit sprechen wir mit Oma, wenn sie weit weg ist?'),
 ('Me çka hamë supë?','What do we eat soup with?','Womit essen wir Suppe?'), ('Me çka i lajmë dhëmbët?','What do we brush our teeth with?','Womit putzen wir die Zähne?'),
 ('Me çka i lajmë duart?','What do we wash our hands with?','Womit waschen wir die Hände?'), ('Me çka luajmë futboll?','What do we play football with?','Womit spielen wir Fußball?'),
 ('Me çka shkruajmë?','What do we write with?','Womit schreiben wir?'), ('Me çka udhëtojmë?','What do we travel in?','Womit fahren wir?'),
 ('Çka del nga pula?','What comes from a hen?','Was legt das Huhn?'), ('Çka lexojmë?','What do we read?','Was lesen wir?'), ('Çka pimë?','What do we drink?','Was trinken wir?'),
 ('Çka vëmë në kokë?','What do we put on our head?','Was setzen wir auf den Kopf?'), ('Çka vëmë në këmbë?','What do we put on our feet?','Was ziehen wir an die Füße?'),
 ('Çka është kjo?','What is this?','Was ist das?')]: put(sq, en, de)
# --- p-ngjyrat
COL = [('E bardhë','e bardhë','ngjyrën e bardhë','White','Weiß','white','weiß'), ('E gjelbër','e gjelbër','ngjyrën e gjelbër','Green','Grün','green','grün'),
 ('E kaftë','e kaftë','ngjyrën e kaftë','Brown','Braun','brown','braun'), ('E kaltër','e kaltër','ngjyrën e kaltër','Blue','Blau','blue','blau'),
 ('E kuqe','e kuqe','ngjyrën e kuqe','Red','Rot','red','rot'), ('E pembë','e pembë','ngjyrën e pembë','Pink','Rosa','pink','rosa'),
 ('E portokalltë','e portokalltë','ngjyrën e portokalltë','Orange','Orange','orange','orange'), ('E verdhë','e verdhë','ngjyrën e verdhë','Yellow','Gelb','yellow','gelb'),
 ('E zezë','e zezë','ngjyrën e zezë','Black','Schwarz','black','schwarz'), ('Hiri','hiri','ngjyrën hiri','Grey','Grau','grey','grau'), ('Vjollcë','vjollcë','ngjyrën vjollcë','Purple','Lila','purple','lila')]
for cap, low, acc, en, de, enl, del_ in COL:
    put(f'A tha «{cap}»?', f'Did they say "{en}"?', f'Hat es „{de}" gesagt?'); put(f'Preke {acc}!', f'Touch {enl}!', f'Tippe auf {del_}!')
    put(cap, en, de); put(low, enl, del_)
for sq, en, de in [('Cila ngjyrë është kjo?','What colour is this?','Welche Farbe ist das?'),
 ('Çfarë ngjyre ka banania?','What colour is a banana?','Welche Farbe hat eine Banane?'), ('Çfarë ngjyre ka bari?','What colour is grass?','Welche Farbe hat Gras?'),
 ('Çfarë ngjyre ka bora?','What colour is snow?','Welche Farbe hat Schnee?'), ('Çfarë ngjyre ka domatja?','What colour is a tomato?','Welche Farbe hat eine Tomate?'),
 ('Çfarë ngjyre ka limoni?','What colour is a lemon?','Welche Farbe hat eine Zitrone?'), ('Çfarë ngjyre ka lulëkuqja?','What colour is a poppy?','Welche Farbe hat eine Mohnblume?'),
 ('Çfarë ngjyre ka portokalli?','What colour is an orange?','Welche Farbe hat eine Orange?'), ('Çfarë ngjyre ka qielli kur ka diell?','What colour is the sky when it is sunny?','Welche Farbe hat der Himmel, wenn die Sonne scheint?'),
 ('Çfarë ngjyre ka qumështi?','What colour is milk?','Welche Farbe hat Milch?'), ('Çfarë ngjyre ka çokollata?','What colour is chocolate?','Welche Farbe hat Schokolade?')]: put(sq, en, de)
# --- p-veprimet: (shqip pa «po», en -ing, de 3. veta)
ACT = [('bisedon','talking','telefoniert'), ('fle','sleeping','schläft'), ('fryn','blowing','pustet'), ('fshin hundën','wiping their nose','putzt sich die Nase'),
 ('gatuan','cooking','kocht'), ('gjuan topin','kicking the ball','schießt den Ball'), ('gropon','digging','gräbt'), ('ha','eating','isst'), ('i lan dhëmbët','brushing their teeth','putzt sich die Zähne'),
 ('këndon','singing','singt'), ('kërcen','jumping','springt'), ('lahet','having a bath','badet'), ('lexon','reading','liest'), ('luan','playing','spielt'),
 ('lëkundet','swinging','schaukelt'), ('mban','carrying','trägt'), ('mbathet','putting on shoes','zieht Schuhe an'), ('ndërton','building','baut'),
 ('ngas makinën','driving the car','fährt Auto'), ('ngjitet','climbing','klettert'), ('noton','swimming','schwimmt'), ('pastron','cleaning','putzt'), ('pi','drinking','trinkt'),
 ('pret barin','mowing the grass','mäht den Rasen'), ('pret','cutting','schneidet'), ('puth','kissing','küsst'), ('përqafon','hugging','umarmt'), ('përshëndet','waving','winkt'),
 ('qan','crying','weint'), ('qesh','laughing','lacht'), ('rrëshqet','sliding','rutscht'), ('shkruan','writing','schreibt'), ('shtyn','pushing','schiebt'),
 ('than rrobat','drying the clothes','trocknet die Wäsche'), ('ulet','sitting down','setzt sich'), ('vallëzon','dancing','tanzt'), ('vishet','getting dressed','zieht sich an'),
 ('vozit biçikletën','riding a bike','fährt Fahrrad'), ('vrapon','running','rennt')]
DE_IMP = {'telefoniert':'telefonieren','schläft':'schlafen','pustet':'pusten','putzt sich die Nase':'dir die Nase putzen','kocht':'kochen','schießt den Ball':'den Ball schießen','gräbt':'graben','isst':'essen',
 'putzt sich die Zähne':'dir die Zähne putzen','singt':'singen','springt':'springen','badet':'baden','liest':'lesen','spielt':'spielen','schaukelt':'schaukeln','trägt':'etwas tragen','zieht Schuhe an':'Schuhe anziehen',
 'baut':'bauen','fährt Auto':'Auto fahren','klettert':'klettern','schwimmt':'schwimmen','putzt':'putzen','trinkt':'trinken','mäht den Rasen':'den Rasen mähen','schneidet':'schneiden','küsst':'küssen',
 'umarmt':'umarmen','winkt':'winken','weint':'weinen','lacht':'lachen','rutscht':'rutschen','schreibt':'schreiben','schiebt':'schieben','trocknet die Wäsche':'die Wäsche trocknen','setzt sich':'dich hinsetzen',
 'tanzt':'tanzen','zieht sich an':'dich anziehen','fährt Fahrrad':'Fahrrad fahren','rennt':'rennen'}
for sq, en, de in ACT:
    cap = 'Po ' + sq
    put(f'A tha «{cap}»? Mjafton edhe vetëm folja.', f'Did they say "{en}"? The verb alone is enough.', f'Hat es „{de}" gesagt? Das Verb allein reicht.')
    put(f'Bëj sikur po {sq}!', f'Pretend you are {en}!', f'Tu so, als würdest du {DE_IMP[de]}!')
    put(f'Preke atë që po {sq}!', f'Touch the one who is {en}!', f'Tippe auf den, der {de}!')
    put('po ' + sq, en, de); put(cap, en[0].upper() + en[1:], de[0].upper() + de[1:])
EX = [('Babi po e nget makinën','Dad is driving the car','Papa fährt das Auto'), ('Babi po mban kutinë','Dad is carrying the box','Papa trägt die Kiste'),
 ('Babi po pastron dhomën','Dad is cleaning the room','Papa putzt das Zimmer'), ('Bebja po qan fort','The baby is crying loudly','Das Baby weint laut'),
 ('Djali po fle në shtrat','The boy is sleeping in bed','Der Junge schläft im Bett'), ('Djali po fryn tullumbacen','The boy is blowing up a balloon','Der Junge bläst einen Luftballon auf'),
 ('Djali po gjuan topin','The boy is kicking the ball','Der Junge schießt den Ball'), ('Djali po gropon në rërë','The boy is digging in the sand','Der Junge gräbt im Sand'),
 ('Djali po kërcen lart','The boy is jumping high','Der Junge springt hoch'), ('Djali po ndërton një kullë','The boy is building a tower','Der Junge baut einen Turm'),
 ('Djali po ngjitet lart','The boy is climbing up','Der Junge klettert nach oben'), ('Burri po noton në pishinë','The man is swimming in the pool','Der Mann schwimmt im Becken'),
 ('Djali po pi ujë','The boy is drinking water','Der Junge trinkt Wasser'), ('Djali po shkruan detyrat','The boy is doing his homework','Der Junge macht Hausaufgaben'),
 ('Djali po ulet në karrige','The boy is sitting down on a chair','Der Junge setzt sich auf einen Stuhl'), ('Djali po vishet','The boy is getting dressed','Der Junge zieht sich an'),
 ('Djali po vrapon shpejt','The boy is running fast','Der Junge rennt schnell'), ('Arushi po lahet në vaskë','The teddy bear is having a bath in the tub','Der Teddybär badet in der Wanne'),
 ('Fëmija po luan me arushin','The child is playing with the teddy bear','Das Kind spielt mit dem Teddy'), ('Fëmija po qesh shumë','The child is laughing a lot','Das Kind lacht viel'),
 ('Fëmija po rrëshqet në akull','The child is sliding on the ice','Das Kind rutscht auf dem Eis'), ('Fëmija po shtyn karrocën','The child is pushing the pram','Das Kind schiebt den Kinderwagen'),
 ('Gjyshi po pret barin','Grandpa is mowing the grass','Opa mäht den Rasen'), ('Gjyshja po bisedon në telefon','Grandma is talking on the phone','Oma telefoniert'),
 ('Mami po gatuan supë','Mum is cooking soup','Mama kocht Suppe'), ('Mami po pret bukë','Mum is cutting bread','Mama schneidet Brot'), ('Mami po puth bebin','Mum is kissing the baby','Mama küsst das Baby'),
 ('Mami po përqafon fëmijën','Mum is hugging the child','Mama umarmt das Kind'), ('Mami po than rrobat','Mum is drying the clothes','Mama trocknet die Wäsche'),
 ('Vajza po fshin hundën','The girl is wiping her nose','Das Mädchen putzt sich die Nase'), ('Vajza po ha mollë','The girl is eating an apple','Das Mädchen isst einen Apfel'),
 ('Vajza po i lan dhëmbët','The girl is brushing her teeth','Das Mädchen putzt sich die Zähne'), ('Vajza po këndon një këngë','The girl is singing a song','Das Mädchen singt ein Lied'),
 ('Vajza po lexon libër','The girl is reading a book','Das Mädchen liest ein Buch'), ('Vajza po lëkundet','The girl is swinging','Das Mädchen schaukelt'),
 ('Vajza po mbath këpucët','The girl is putting on her shoes','Das Mädchen zieht die Schuhe an'), ('Vajza po përshëndet me dorë','The girl is waving','Das Mädchen winkt'),
 ('Vajza po vallëzon','The girl is dancing','Das Mädchen tanzt'), ('Vajza po vozit biçikletën','The girl is riding a bike','Das Mädchen fährt Fahrrad')]
for sq, en, de in EX: put(f'Shembull: «{sq}». A tha të paktën 3 fjalë?', f'Example: "{en}". Did they say at least 3 words?', f'Beispiel: „{de}". Hat es mindestens 3 Wörter gesagt?')
put('A e bëri veprimin me trup, pa figurë? Mund ta tregoni një herë vetë.', 'Did they act it out without a picture? You may show it once yourself.', 'Hat es die Handlung ohne Bild vorgemacht? Sie dürfen es einmal selbst zeigen.')
put('Thuaje me fjali: kush, çka bën…', 'Say it in a sentence: who, what they are doing…', 'Sag es in einem Satz: wer, was macht…')
put('Çka po bën?', 'What are they doing?', 'Was macht er/sie?')
# --- p-emocionet
EMO = [('habitur','surprised','überrascht'), ('lumtur','happy','fröhlich'), ('menduar','thoughtful','nachdenklich'), ('mërzitur','sad','traurig'),
 ('nervozuar','angry','wütend'), ('përgjumur','sleepy','müde'), ('turpëruar','embarrassed','verlegen')]
for sq, en, de in EMO:
    put(f'A tha «I {sq}» (ose «e {sq}»)?', f'Did they say "{en}"?', f'Hat es „{de}" gesagt?')
    st = de[:-1] if de.endswith('e') else de; a = 'an' if en[0] in 'aeiou' else 'a'
    put(f'Bëj fytyrë të {sq}!', f'Make {a} {en} face!', f'Mach ein {st}es Gesicht!')
    put(f'Bëni fytyrë të {sq}. A tha «i {sq}» ose «e {sq}»?', f'Make {a} {en} face. Did they say "{en}"?', f'Machen Sie ein {st}es Gesicht. Hat es „{de}" gesagt?')
    put(f'Preke fytyrën e {sq}!', f'Touch the {en} face!', f'Tippe auf das {st}e Gesicht!')
    put(f'i {sq}', en, de); put(f'I {sq}', en[0].upper() + en[1:], de[0].upper() + de[1:])
for sq, en, de in [
 ('A e bëri shprehjen e fytyrës?','Did they make the facial expression?','Hat es den Gesichtsausdruck gemacht?'),
 ('Arbit i ra akullorja në tokë.','Arbi dropped his ice cream on the ground.','Arbi ist das Eis auf den Boden gefallen.'),
 ('Dea gaboi para gjithë klasës dhe u skuq.','Dea made a mistake in front of the whole class and blushed.','Dea hat vor der ganzen Klasse einen Fehler gemacht und ist rot geworden.'),
 ('Dikush ia prishi kullën Lisit.','Someone knocked down Lis’s tower.','Jemand hat Lis’ Turm kaputt gemacht.'),
 ('Era mori një dhuratë për ditëlindje.','Era got a birthday present.','Era hat ein Geburtstagsgeschenk bekommen.'),
 ('Gzimi po mendon si ta zgjidhë enigmën.','Gzim is thinking how to solve the puzzle.','Gzim überlegt, wie er das Rätsel löst.'),
 ('Ishte vonë dhe Miri mezi i mbante sytë hapur.','It was late and Miri could hardly keep his eyes open.','Es war spät und Miri konnte kaum die Augen offen halten.'),
 ('Rita pa një elefant në rrugë!','Rita saw an elephant in the street!','Rita hat einen Elefanten auf der Straße gesehen!'),
 ('Si ndihem unë?','How do I feel?','Wie fühle ich mich?'),
 ('Si ndihesh kur dikush ta merr lodrën pa të pyetur?','How do you feel when someone takes your toy without asking?','Wie fühlst du dich, wenn dir jemand das Spielzeug wegnimmt, ohne zu fragen?'),
 ('Si ndihesh kur merr një dhuratë?','How do you feel when you get a present?','Wie fühlst du dich, wenn du ein Geschenk bekommst?'),
 ('Si ndihesh kur sheh diçka shumë të çuditshme?','How do you feel when you see something very strange?','Wie fühlst du dich, wenn du etwas sehr Seltsames siehst?'),
 ('Si ndihesh kur të bie akullorja në tokë?','How do you feel when your ice cream falls on the ground?','Wie fühlst du dich, wenn dir das Eis runterfällt?'),
 ('Si ndihesh vonë në mbrëmje para gjumit?','How do you feel late in the evening before bed?','Wie fühlst du dich spät am Abend vor dem Schlafen?'),
 ('Si ndihet?','How do they feel?','Wie fühlt er/sie sich?')]:
    put(sq, en, de)
    if sq.endswith('.') or sq.endswith('!'):
        put(sq + ' Si ndihet?', en + ' How do they feel?', de + ' Wie fühlt er/sie sich?')
# --- p-kategorite
CAT = [('Automjete','automjete','një automjet','vehicles','Fahrzeuge','a vehicle','ein Fahrzeug','🚗 🚌 🚲','🚗 🚌 🚲 ✈️ 🚂 🚑'),
 ('Kafshë','kafshë','një kafshë','animals','Tiere','an animal','ein Tier','🐶 🐱 🐮','🐶 🐱 🐮 🐑 🐔 🐴'),
 ('Sende të shtëpisë','sende të shtëpisë','një send të shtëpisë','household objects','Haushaltsgegenstände','a household object','einen Haushaltsgegenstand','🛏️ 🪑 🛋️','🛏️ 🪑 🛋️ 🚪 🧼 🪥'),
 ('Ushqime','ushqime','një ushqim','food','Essen','a food','etwas zu essen','🍎 🍞 🧀','🍎 🍞 🧀 🥕 🍌 🍇'),
 ('Veshje','veshje','një veshje','clothes','Kleidung','a piece of clothing','ein Kleidungsstück','👕 👖 🧦','👕 👖 🧦 🧢 👟 🧥')]
for cap, low, one, en, de, enone, deone, e3, e6 in CAT:
    put(f'A tha «{cap}»?', f'Did they say "{en}"?', f'Hat es „{de}" gesagt?')
    put(f'Preke {one}!', f'Touch {enone}!', f'Tippe auf {deone}!')
    put(f'Thuaj 3 {low}!', f'Name 3 {en}!', f'Nenne 3 {de}!'); put(f'Thuaj 5 {low}!', f'Name 5 {en}!', f'Nenne 5 {de}!')
    put(f'A tha 5? P.sh. {e6}', f'Did they say 5? E.g. {e6}', f'Hat es 5 genannt? Z. B. {e6}')
    put(f'A tha të paktën 3? P.sh. {e3}', f'Did they say at least 3? E.g. {e3}', f'Hat es mindestens 3 genannt? Z. B. {e3}')
    put(f'A tha të paktën 5? P.sh. {e3}', f'Did they say at least 5? E.g. {e3}', f'Hat es mindestens 5 genannt? Z. B. {e3}')
    put(low, en, de); put(cap, en[0].upper() + en[1:], de)
put('Çka janë këto?', 'What are these?', 'Was ist das alles?')
# --- p-dhomat
ROOM = [('banjon','banjo','bathroom','Badezimmer','das Badezimmer','im Badezimmer'), ('dhomën e gjumit','dhoma e gjumit','bedroom','Schlafzimmer','das Schlafzimmer','im Schlafzimmer'),
 ('kuzhinën','kuzhina','kitchen','Küche','die Küche','in der Küche'), ('sallonin','salloni','living room','Wohnzimmer','das Wohnzimmer','im Wohnzimmer')]
for acc, nom, en, de, deacc, dein in ROOM:
    put(f'Preke {acc}!', f'Touch the {en}!', f'Tippe auf {deacc}!'); put(f'Thuaj 3 gjëra që i gjejmë në {acc}.', f'Name 3 things we find in the {en}.', f'Nenne 3 Dinge, die wir {dein} finden.')
    put(nom, en, de); put(nom[0].upper() + nom[1:], en[0].upper() + en[1:], de)
for sq, en, de in [('Ku e hapim frigoriferin?','Where do we open the fridge?','Wo öffnen wir den Kühlschrank?'), ('Ku e përgatisim ushqimin?','Where do we prepare food?','Wo bereiten wir das Essen zu?'),
 ('Ku flemë në gjumë?','Where do we sleep?','Wo schlafen wir?'), ('Ku hamë ushqim?','Where do we eat?','Wo essen wir?'), ('Ku i bëjmë detyrat?','Where do we do homework?','Wo machen wir Hausaufgaben?'),
 ('Ku i lajmë dhëmbët?','Where do we brush our teeth?','Wo putzen wir die Zähne?'), ('Ku i lajmë duart?','Where do we wash our hands?','Wo waschen wir die Hände?'),
 ('Ku i lajmë enët?','Where do we wash the dishes?','Wo spülen wir das Geschirr?'), ('Ku i palojmë rrobat?','Where do we fold the clothes?','Wo legen wir die Wäsche zusammen?'),
 ('Ku i vendosim enët në makinën e larjes?','Where do we load the dishwasher?','Wo räumen wir die Spülmaschine ein?'), ('Ku lahemi?','Where do we have a bath?','Wo baden wir?'),
 ('Ku luajmë me lodra?','Where do we play with toys?','Wo spielen wir mit Spielsachen?'), ('Ku pimë kafe?','Where do we drink coffee?','Wo trinken wir Kaffee?'),
 ('Ku pushojmë?','Where do we rest?','Wo ruhen wir uns aus?'), ('Ku relaksohemi?','Where do we relax?','Wo entspannen wir?'), ('Ku rrimë me familjen?','Where do we sit with the family?','Wo sitzen wir mit der Familie?'),
 ('Ku shikojmë televizor?','Where do we watch TV?','Wo schauen wir fern?'), ('Ku thahemi me peshqir?','Where do we dry ourselves with a towel?','Wo trocknen wir uns mit dem Handtuch ab?'),
 ('Ku urinojmë?','Where do we go to the toilet?','Wo gehen wir aufs Klo?'), ('Me 5 = shumë mirë.','With 5 = very good.','Mit 5 = sehr gut.'),
 ('P.sh. «Flemë». Pranohet çdo përgjigje e saktë.','E.g. "We sleep." Any correct answer counts.','Z. B. „Wir schlafen." Jede richtige Antwort zählt.'),
 ('P.sh. «Gatuajmë ushqimin». Pranohet çdo përgjigje e saktë.','E.g. "We cook food." Any correct answer counts.','Z. B. „Wir kochen Essen." Jede richtige Antwort zählt.'),
 ('P.sh. «Lahemi». Pranohet çdo përgjigje e saktë.','E.g. "We wash." Any correct answer counts.','Z. B. „Wir waschen uns." Jede richtige Antwort zählt.'),
 ('P.sh. «Pushojmë dhe shikojmë televizor». Pranohet çdo përgjigje e saktë.','E.g. "We rest and watch TV." Any correct answer counts.','Z. B. „Wir ruhen uns aus und schauen fern." Jede richtige Antwort zählt.'),
 ('Çka bëjmë këtu?','What do we do here?','Was machen wir hier?')]: put(sq, en, de)

# Moduli «Pyetjet KUSH? KU? ÇKA?», temat dhe pyetjet e fëmijës
T = {}
def put(sq, en, de): T[sq] = (en, de)
# skena: fjalia, [kush], [ku], [çka] → (pyetja sq, en, de), përgjigjet
S = [
 ('Ari ka blerë mish në mishtore.', 'Ari bought meat at the butcher’s.', 'Ari hat beim Metzger Fleisch gekauft.',
  ('Kush ka blerë mish?','Who bought meat?','Wer hat Fleisch gekauft?'), ('Ku ka blerë Ari mish?','Where did Ari buy meat?','Wo hat Ari Fleisch gekauft?'), ('Çka ka blerë Ari?','What did Ari buy?','Was hat Ari gekauft?'),
  ('Ari','Ari','Ari'), ('Në mishtore','At the butcher’s','Beim Metzger'), ('Mish','Meat','Fleisch')),
 ('Arti po pastrohet në banjo.', 'Arti is washing in the bathroom.', 'Arti wäscht sich im Badezimmer.',
  ('Kush po pastrohet?','Who is washing?','Wer wäscht sich?'), ('Ku po pastrohet Arti?','Where is Arti washing?','Wo wäscht sich Arti?'), ('Çka po bën Arti?','What is Arti doing?','Was macht Arti?'),
  ('Arti','Arti','Arti'), ('Në banjo','In the bathroom','Im Badezimmer'), ('Po pastrohet','Washing','Er wäscht sich')),
 ('Dea po mëson në shkollë.', 'Dea is learning at school.', 'Dea lernt in der Schule.',
  ('Kush po mëson?','Who is learning?','Wer lernt?'), ('Ku po mëson Dea?','Where is Dea learning?','Wo lernt Dea?'), ('Çka po bën Dea?','What is Dea doing?','Was macht Dea?'),
  ('Dea','Dea','Dea'), ('Në shkollë','At school','In der Schule'), ('Po mëson','Learning','Sie lernt')),
 ('Diellza po blen çokollatë në market.', 'Diellza is buying chocolate at the supermarket.', 'Diellza kauft im Supermarkt Schokolade.',
  ('Kush po blen çokollatë?','Who is buying chocolate?','Wer kauft Schokolade?'), ('Ku po blen Diellza çokollatë?','Where is Diellza buying chocolate?','Wo kauft Diellza Schokolade?'), ('Çka po blen Diellza?','What is Diellza buying?','Was kauft Diellza?'),
  ('Diellza','Diellza','Diellza'), ('Në market','At the supermarket','Im Supermarkt'), ('Çokollatë','Chocolate','Schokolade')),
 ('Elena po bën detyrat në dhomën e gjumit.', 'Elena is doing her homework in the bedroom.', 'Elena macht im Schlafzimmer Hausaufgaben.',
  ('Kush po bën detyrat?','Who is doing homework?','Wer macht Hausaufgaben?'), ('Ku po bën Elena detyrat?','Where is Elena doing her homework?','Wo macht Elena Hausaufgaben?'), ('Çka po bën Elena?','What is Elena doing?','Was macht Elena?'),
  ('Elena','Elena','Elena'), ('Në dhomën e gjumit','In the bedroom','Im Schlafzimmer'), ('Detyrat','Homework','Hausaufgaben')),
 ('Era dhe Rejhanja po shikojnë film në kinema.', 'Era and Rejhane are watching a film at the cinema.', 'Era und Rejhane schauen im Kino einen Film.',
  ('Kush po shikon film?','Who is watching a film?','Wer schaut einen Film?'), ('Ku po shikojnë film?','Where are they watching a film?','Wo schauen sie einen Film?'), ('Çka po shikojnë Era dhe Rejhanja?','What are Era and Rejhane watching?','Was schauen Era und Rejhane?'),
  ('Era dhe Rejhanja','Era and Rejhane','Era und Rejhane'), ('Në kinema','At the cinema','Im Kino'), ('Film','A film','Einen Film')),
 ('Fëmijët po notojnë në pishinë.', 'The children are swimming in the pool.', 'Die Kinder schwimmen im Schwimmbad.',
  ('Kush po noton?','Who is swimming?','Wer schwimmt?'), ('Ku po notojnë fëmijët?','Where are the children swimming?','Wo schwimmen die Kinder?'), ('Çka po bëjnë fëmijët?','What are the children doing?','Was machen die Kinder?'),
  ('Fëmijët','The children','Die Kinder'), ('Në pishinë','In the pool','Im Schwimmbad'), ('Po notojnë','Swimming','Sie schwimmen')),
 ('Gjyshja po shikon televizor në sallon.', 'Grandma is watching TV in the living room.', 'Oma schaut im Wohnzimmer fern.',
  ('Kush po shikon televizor?','Who is watching TV?','Wer schaut fern?'), ('Ku po shikon gjyshja televizor?','Where is Grandma watching TV?','Wo schaut Oma fern?'), ('Çka po shikon gjyshja?','What is Grandma watching?','Was schaut Oma?'),
  ('Gjyshja','Grandma','Oma'), ('Në sallon','In the living room','Im Wohnzimmer'), ('Televizor','TV','Fernsehen')),
 ('Jeta po blen ilaçe në farmaci.', 'Jeta is buying medicine at the pharmacy.', 'Jeta kauft in der Apotheke Medikamente.',
  ('Kush po blen ilaçe?','Who is buying medicine?','Wer kauft Medikamente?'), ('Ku po blen Jeta ilaçe?','Where is Jeta buying medicine?','Wo kauft Jeta Medikamente?'), ('Çka po blen Jeta?','What is Jeta buying?','Was kauft Jeta?'),
  ('Jeta','Jeta','Jeta'), ('Në farmaci','At the pharmacy','In der Apotheke'), ('Ilaçe','Medicine','Medikamente')),
 ('Lisi po luan me top në park.', 'Lis is playing with a ball in the park.', 'Lis spielt im Park mit dem Ball.',
  ('Kush po luan në park?','Who is playing in the park?','Wer spielt im Park?'), ('Ku po luan Lisi?','Where is Lis playing?','Wo spielt Lis?'), ('Me çka po luan Lisi?','What is Lis playing with?','Womit spielt Lis?'),
  ('Lisi','Lis','Lis'), ('Në park','In the park','Im Park'), ('Me top','With a ball','Mit dem Ball')),
 ('Mali po shkon në tualet në banjo.', 'Mal is going to the toilet in the bathroom.', 'Mal geht im Badezimmer auf die Toilette.',
  ('Kush po shkon në tualet?','Who is going to the toilet?','Wer geht auf die Toilette?'), ('Ku po shkon Mali në tualet?','Where is Mal going to the toilet?','Wo geht Mal auf die Toilette?'), ('Çka po bën Mali?','What is Mal doing?','Was macht Mal?'),
  ('Mali','Mal','Mal'), ('Në banjo','In the bathroom','Im Badezimmer'), ('Po shkon në tualet','Going to the toilet','Er geht auf die Toilette')),
 ('Mami po blen bukë në furrë.', 'Mum is buying bread at the bakery.', 'Mama kauft beim Bäcker Brot.',
  ('Kush po blen bukë?','Who is buying bread?','Wer kauft Brot?'), ('Ku po blen mami bukë?','Where is Mum buying bread?','Wo kauft Mama Brot?'), ('Çka po blen mami?','What is Mum buying?','Was kauft Mama?'),
  ('Mami','Mum','Mama'), ('Në furrë','At the bakery','Beim Bäcker'), ('Bukë','Bread','Brot')),
 ('Miri po merr libra në librari.', 'Miri is getting books at the bookshop.', 'Miri holt Bücher in der Buchhandlung.',
  ('Kush po merr libra?','Who is getting books?','Wer holt Bücher?'), ('Ku po merr Miri libra?','Where is Miri getting books?','Wo holt Miri Bücher?'), ('Çka po merr Miri?','What is Miri getting?','Was holt Miri?'),
  ('Miri','Miri','Miri'), ('Në librari','At the bookshop','In der Buchhandlung'), ('Libra','Books','Bücher')),
 ('Rita po lan duart në banjo.', 'Rita is washing her hands in the bathroom.', 'Rita wäscht sich im Badezimmer die Hände.',
  ('Kush po lan duart?','Who is washing their hands?','Wer wäscht sich die Hände?'), ('Ku po lan Rita duart?','Where is Rita washing her hands?','Wo wäscht sich Rita die Hände?'), ('Çka po lan Rita?','What is Rita washing?','Was wäscht Rita?'),
  ('Rita','Rita','Rita'), ('Në banjo','In the bathroom','Im Badezimmer'), ('Duart','Her hands','Die Hände')),
 ('Vëllai po përgatit ushqim në kuzhinë.', 'My brother is making food in the kitchen.', 'Der Bruder macht in der Küche Essen.',
  ('Kush po përgatit ushqim?','Who is making food?','Wer macht Essen?'), ('Ku po përgatit vëllai ushqim?','Where is my brother making food?','Wo macht der Bruder Essen?'), ('Çka po përgatit vëllai?','What is my brother making?','Was macht der Bruder?'),
  ('Vëllai','My brother','Der Bruder'), ('Në kuzhinë','In the kitchen','In der Küche'), ('Ushqim','Food','Essen'))]
for sent, sen, sde, q1, q2, q3, who, where, what in S:
    put(sent, sen, sde)
    for q in (q1, q2, q3): put(q[0], q[1], q[2]); put(f'{sent} {q[0]}', f'{sen} {q[1]}', f'{sde} {q[2]}')
    for a in (who, where, what): put(a[0], a[1], a[2]); put(f'Pritet: «{a[0]}».', f'Expected: "{a[1]}".', f'Erwartet: „{a[2]}".')
    put(f'kush: {who[0]}', f'who: {who[1]}', f'wer: {who[2]}'); put(f'ku: {where[0][0].lower() + where[0][1:]}', f'where: {where[1][0].lower() + where[1][1:]}', f'wo: {where[2][0].lower() + where[2][1:]}')
    put(f'çka: {what[0]}', f'what: {what[1]}', f'was: {what[2]}')
for sq, en, de in [('dhomën e gjumit','bedroom','Schlafzimmer'), ('furrë','bakery','Bäckerei'), ('kuzhinë','kitchen','Küche'), ('pishinë','pool','Schwimmbad'), ('shkollë','school','Schule')]: put(sq, en, de)
TOP = {'Dimri': ('Winter','Winter', [('Kur bie borë?','When does it snow?','Wann schneit es?'), ('Me çka rrëshqasim?','What do we slide on?','Worauf rutschen wir?'), ('Pse është ftohtë?','Why is it cold?','Warum ist es kalt?'), ('Çka bie në dimër?','What falls in winter?','Was fällt im Winter vom Himmel?'), ('Çka veshim në dimër?','What do we wear in winter?','Was ziehen wir im Winter an?')]),
 'Mëngjesi': ('Breakfast','Frühstück', [('Ku e ha mëngjesin?','Where do you have breakfast?','Wo frühstückst du?'), ('Kur e ha mëngjesin?','When do you have breakfast?','Wann frühstückst du?'), ('Kush e përgatit mëngjesin?','Who makes breakfast?','Wer macht das Frühstück?'), ('Pse e hamë mëngjesin?','Why do we eat breakfast?','Warum frühstücken wir?'), ('Çka ha për mëngjes?','What do you eat for breakfast?','Was isst du zum Frühstück?')]),
 'Pastrimi': ('Washing','Waschen', [('Ku pastrohesh?','Where do you wash?','Wo wäschst du dich?'), ('Kur pastrohesh?','When do you wash?','Wann wäschst du dich?'), ('Kush të pastron?','Who washes you?','Wer wäscht dich?'), ('Pse pastrohesh?','Why do you wash?','Warum wäschst du dich?'), ('Çka pastron?','What do you wash?','Was wäschst du?')]),
 'Shkolla / kopshti': ('School / nursery','Schule / Kindergarten', [('Ku shkon në shkollë?','Where do you go to school?','Wo gehst du zur Schule?'), ('Kur shkon?','When do you go?','Wann gehst du hin?'), ('Me kë shkon?','Who do you go with?','Mit wem gehst du?'), ('Pse shkon në shkollë?','Why do you go to school?','Warum gehst du zur Schule?'), ('Çka bën në shkollë?','What do you do at school?','Was machst du in der Schule?')]),
 'Te daja': ('At our relatives’','Bei den Verwandten', [('Ku jeton daja?','Where does your uncle live?','Wo wohnt dein Onkel?'), ('Kur shkon te daja?','When do you go to your uncle’s?','Wann gehst du zum Onkel?'), ('Me kë shkon?','Who do you go with?','Mit wem gehst du?'), ('Pse shkon te daja?','Why do you go to your uncle’s?','Warum gehst du zum Onkel?'), ('Çka bën te daja?','What do you do at your uncle’s?','Was machst du beim Onkel?')]),
 'Te logopedi / qendra': ('At the speech therapist','Bei der Logopädin', [('Ku ndodhet?','Where is it?','Wo ist das?'), ('Kur shkojmë te logopedi?','When do we go to the speech therapist?','Wann gehen wir zur Logopädin?'), ('Me kë vjen?','Who do you come with?','Mit wem kommst du?'), ('Pse shkojmë atje?','Why do we go there?','Warum gehen wir dorthin?'), ('Çka bëjmë atje?','What do we do there?','Was machen wir dort?')])}
for t, (ten, tde, qs) in TOP.items():
    for q, en, de in qs: put(q, en, de); put(f'{t}: {q}', f'{ten}: {en}', f'{tde}: {de}')
for sq, en, de, tsq, ten, tde in [('A të ka pëlqyer?','Did you like it?','Hat es dir gefallen?','Dje kam parë një film.','Yesterday I watched a film.','Gestern habe ich einen Film gesehen.'),
 ('Cilin film e ke parë?','Which film did you watch?','Welchen Film hast du gesehen?','Dje kam parë një film.','Yesterday I watched a film.','Gestern habe ich einen Film gesehen.'),
 ('Ku ke ngrënë? / Kush ta ka përgatitur?','Where did you eat? / Who made it?','Wo hast du gegessen? / Wer hat es gekocht?','Unë kam ngrënë shumë ushqim.','I ate a lot of food.','Ich habe viel gegessen.'),
 ('Kur ke qenë?','When were you there?','Wann warst du dort?','Unë kam qenë në det.','I was at the seaside.','Ich war am Meer.'), ('Kush ta ka blerë?','Who bought it for you?','Wer hat es dir gekauft?','Kam marrë një dhuratë.','I got a present.','Ich habe ein Geschenk bekommen.'),
 ('Me kë ke qenë?','Who were you with?','Mit wem warst du dort?','Unë kam shkuar në park.','I went to the park.','Ich bin in den Park gegangen.'), ('Me kë ke shkuar?','Who did you go with?','Mit wem bist du gegangen?','Unë kam shkuar në park.','I went to the park.','Ich bin in den Park gegangen.'),
 ('Çfarë dhurate?','What present?','Was für ein Geschenk?','Kam marrë një dhuratë.','I got a present.','Ich habe ein Geschenk bekommen.'), ('Çka ke ngrënë?','What did you eat?','Was hast du gegessen?','Kam ngrënë në shtëpi.','I ate at home.','Ich habe zu Hause gegessen.'),
 ('Çka keni bërë atje?','What did you do there?','Was habt ihr dort gemacht?','Unë kam qenë në det.','I was at the seaside.','Ich war am Meer.')]:
    put(sq, en, de); put(f'Pritet që fëmija të pyesë: «{sq}»', f'The child is expected to ask: "{en}"', f'Das Kind soll fragen: „{de}"')
for sq, en, de in [('Dje kam parë një film.','Yesterday I watched a film.','Gestern habe ich einen Film gesehen.'), ('E kam parë me motrën.','I watched it with my sister.','Ich habe ihn mit meiner Schwester gesehen.'),
 ('Jemi shkuar sot.','We went today.','Wir waren heute dort.'), ('Kam marrë një dhuratë.','I got a present.','Ich habe ein Geschenk bekommen.'), ('Kam ngrënë në shtëpi.','I ate at home.','Ich habe zu Hause gegessen.'),
 ('Një fustan.','A dress.','Ein Kleid.'), ('Në verë.','In summer.','Im Sommer.'), ('Unë kam ngrënë shumë ushqim.','I ate a lot of food.','Ich habe viel gegessen.'), ('Unë kam qenë në det.','I was at the seaside.','Ich war am Meer.'),
 ('Unë kam shkuar në park.','I went to the park.','Ich bin in den Park gegangen.')]: put(f'Thoni: «{sq}»', f'Say: "{en}"', f'Sagen Sie: „{de}"')
put('A u përgjigj me kuptim (jo vetëm «po/jo»)?', 'Did they answer meaningfully (not just "yes/no")?', 'Hat es sinnvoll geantwortet (nicht nur „ja/nein")?')
for sq, en, de in [('macja','cat','Katze'), ('mamin','Mum','Mama'), ('ngjyrat','crayons','Buntstifte'), ('ombrella','umbrella','Regenschirm'), ('rrethi','circle','Kreis'),
 ('katrori','square','Quadrat'), ('ylli','star','Stern'), ('zemra','heart','Herz'), ('semafori','traffic light','Ampel'), ('sholja','toilet','Toilette'), ('thika','knife','Messer'),
 ('babin','Dad','Papa'), ('qeni','dog','Hund'), ('lopa','cow','Kuh')]: T.setdefault(sq, (en, de))
for sq, en, de in [('gota','cup','Becher'), ('ndezur','on','an'), ('automjet','vehicle','Fahrzeug'), ('brenda','inside','drinnen'), ('dita','day','Tag'), ('forte','hard','hart'),
 ('gjate','long','lang'), ('kafshe','animal','Tier'), ('ketu','here','hier'), ('mbi','on','auf'), ('menduar','thoughtful','nachdenklich'), ('ngrire','frozen','gefroren'), ('nxehte','hot','heiß'),
 ('para','in front','vorne'), ('paster','clean','sauber'), ('rroba','clothes','Kleidung'), ('shtepi','home','Zuhause'), ('trashe','thick','dick'), ('ushqim','food','Essen'), ('vajza','girl','Mädchen'),
 ('fikur','off','aus'), ('thate','dry','trocken'), ('holle','thin','dünn'), ('poshte','down','unten'), ('majtas','left','links'), ('djathtas','right','rechts'), ('mbrapa','behind','hinten'),
 ('shkrire','melted','geschmolzen'), ('bute','soft','weich'), ('nata','night','Nacht'), ('djali','boy','Junge'), ('ftohte','cold','kalt'), ('vogel','small','klein'), ('shkurter','short','kurz'),
 ('hapur','open','offen'), ('mbyllur','closed','geschlossen'), ('ndotur','dirty','schmutzig'), ('zbrazet','empty','leer'), ('ngadale','slow','langsam'), ('shpejt','fast','schnell'), ('pak','few','wenig')]: T.setdefault(sq, (en, de))

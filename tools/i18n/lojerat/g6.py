# Modulet e librit: funksioni i sendeve, vendet
T = {}
def put(sq, en, de): T[sq] = (en, de)
# funksioni: (emëror, kallëzore, en, de, de kallëzore, de dhanore me «mit»)
F = [('brusha','brushën','hairbrush','Haarbürste','die Haarbürste','der Haarbürste'), ('gota','gotën','cup','Becher','den Becher','dem Becher'), ('gërshërët','gërshërët','scissors','Schere','die Schere','der Schere'),
 ('kapela','kapelën','hat','Mütze','die Mütze','der Mütze'), ('karrigia','karrigen','chair','Stuhl','den Stuhl','dem Stuhl'), ('lapsi','lapsin','pencil','Stift','den Stift','dem Stift'),
 ('libri','librin','book','Buch','das Buch','dem Buch'), ('luga','lugën','spoon','Löffel','den Löffel','dem Löffel'), ('makina','makinën','car','Auto','das Auto','dem Auto'),
 ('mikrofoni','mikrofonin','microphone','Mikrofon','das Mikrofon','dem Mikrofon'), ('ngjyrat','ngjyrat','crayons','Buntstifte','die Buntstifte','den Buntstiften'),
 ('ombrella','ombrellën','umbrella','Regenschirm','den Regenschirm','dem Regenschirm'), ('pjata','pjatën','plate','Teller','den Teller','dem Teller'), ('sapuni','sapunin','soap','Seife','die Seife','der Seife'),
 ('sholja','sholjen','toilet','Toilette','die Toilette','der Toilette'), ('shtrati','shtratin','bed','Bett','das Bett','dem Bett'), ('telefoni','telefonin','phone','Telefon','das Telefon','dem Telefon'),
 ('thika','thikën','knife','Messer','das Messer','dem Messer'), ('topi','topin','ball','Ball','den Ball','dem Ball'), ('çelësi','çelësin','key','Schlüssel','den Schlüssel','dem Schlüssel')]
for nom, acc, en, de, deacc, dedat in F:
    put(f'Krijoni situatën: i duhet {nom}.', f'Set up the situation: they need the {en}.', f'Schaffen Sie die Situation: Es braucht {deacc}.')
    put(f'Pa figurë. A tha «{nom}»?', f'No picture. Did they say "{en}"?', f'Ohne Bild. Hat es „{de}" gesagt?')
    put(f'Pritet: «Ma jep {acc}» ose «Dua {acc}».', f'Expected: "Give me the {en}" or "I want the {en}".', f'Erwartet: „Gib mir {deacc}" oder „Ich will {deacc}".')
    put(f'Çka bëjmë me {acc}?', f'What do we do with the {en}?', f'Was machen wir mit {dedat}?')
U = [('E vëmë në kokë','We put it on our head','Wir setzen sie auf'), ('Flasim, telefonojmë','We talk, we phone','Wir sprechen, wir telefonieren'), ('Flemë','We sleep','Wir schlafen'),
 ('Hamë supë','We eat soup','Wir essen Suppe'), ('Hapim derën','We open the door','Wir öffnen die Tür'), ('Këndojmë','We sing','Wir singen'), ('Lajmë dhëmbët','We brush our teeth','Wir putzen die Zähne'),
 ('Lajmë duart','We wash our hands','Wir waschen die Hände'), ('Lexojmë','We read','Wir lesen'), ('Luajmë','We play','Wir spielen'), ('Mbrohemi nga shiu','We keep dry in the rain','Wir schützen uns vor Regen'),
 ('Ngjyrosim','We colour','Wir malen aus'), ('Pimë ujë','We drink water','Wir trinken Wasser'), ('Presim letër','We cut paper','Wir schneiden Papier'), ('Presim','We cut','Wir schneiden'),
 ('Shkruajmë','We write','Wir schreiben'), ('Udhëtojmë','We travel','Wir fahren'), ('Ulemi','We sit','Wir sitzen'), ('Urinojmë, shkojmë në tualet','We go to the toilet','Wir gehen aufs Klo'),
 ('Vendosim ushqimin','We put food on it','Wir legen Essen darauf')]
for sq, en, de in U:
    put(f'A tha p.sh. «{sq}»?', f'Did they say e.g. "{en}"?', f'Hat es z. B. „{de}" gesagt?'); put(f'Pa figurë. A tha p.sh. «{sq}»?', f'No picture. Did they say e.g. "{en}"?', f'Ohne Bild. Hat es z. B. „{de}" gesagt?')
for sq, en, de in [('Ku e vendosim ushqimin?','Where do we put food?','Worauf legen wir das Essen?'), ('Me çka flasim me gjyshen?','What do we use to talk to grandma?','Womit sprechen wir mit Oma?'),
 ('Me çka këndojmë fort?','What do we sing loudly into?','Womit singen wir laut?'), ('Me çka mbrohemi nga shiu?','What keeps us dry in the rain?','Was schützt uns vor Regen?'),
 ('Me çka ngjyrosim?','What do we colour with?','Womit malen wir aus?'), ('Me çka pimë ujë?','What do we drink water from?','Woraus trinken wir Wasser?'), ('Me çka presim bukën?','What do we cut bread with?','Womit schneiden wir Brot?'),
 ('Me çka presim letrën?','What do we cut paper with?','Womit schneiden wir Papier?'), ('Çka vëmë në kokë kur ka diell?','What do we put on our head when it is sunny?','Was setzen wir auf, wenn die Sonne scheint?')]: put(sq, en, de)
# vendet: (emëror, kallëzore, vendore pas «në», en, de, de kallëzore, de «in/im»)
V = [('aeroporti','aeroportin','aeroport','airport','Flughafen','den Flughafen','am Flughafen'), ('deti','detin','det','beach','Meer','das Meer','am Meer'),
 ('furra e bukës','furrën e bukës','furrën e bukës','bakery','Bäckerei','die Bäckerei','in der Bäckerei'), ('fusha e futbollit','fushën e futbollit','fushën e futbollit','football pitch','Fußballplatz','den Fußballplatz','auf dem Fußballplatz'),
 ('kinemaja','kinemanë','kinema','cinema','Kino','das Kino','im Kino'), ('kopshti zoologjik','kopshtin zoologjik','kopshtin zoologjik','zoo','Zoo','den Zoo','im Zoo'),
 ('libraria','librarinë','librari','bookshop','Buchhandlung','die Buchhandlung','in der Buchhandlung'), ('marketi','marketin','market','supermarket','Supermarkt','den Supermarkt','im Supermarkt'),
 ('parku','parkun','park','park','Park','den Park','im Park'), ('pishina','pishinën','pishinë','swimming pool','Schwimmbad','das Schwimmbad','im Schwimmbad'),
 ('pompa e benzinës','pompën e benzinës','pompën e benzinës','petrol station','Tankstelle','die Tankstelle','an der Tankstelle'), ('restoranti','restorantin','restorant','restaurant','Restaurant','das Restaurant','im Restaurant'),
 ('shkolla','shkollën','shkollë','school','Schule','die Schule','in der Schule'), ('spitali','spitalin','spital','hospital','Krankenhaus','das Krankenhaus','im Krankenhaus'),
 ('stacioni i autobusit','stacionin e autobusit','stacionin e autobusit','bus stop','Bushaltestelle','die Bushaltestelle','an der Bushaltestelle')]
for nom, acc, loc, en, de, deacc, dein in V:
    put(f'A tha «{nom}»?', f'Did they say "{en}"?', f'Hat es „{de}" gesagt?'); put(f'Preke {acc}!', f'Touch the {en}!', f'Tippe auf {deacc}!')
    put(f'Çka bëjmë në {loc}?', f'What do we do at the {en}?', f'Was machen wir {dein}?'); put(nom, en, de); put(nom[0].upper() + nom[1:], en[0].upper() + en[1:], de)
for sq, en, de in [('Blejmë bukë','We buy bread','Wir kaufen Brot'), ('Blejmë libra','We buy books','Wir kaufen Bücher'), ('Blejmë ushqim','We buy food','Wir kaufen Essen'), ('Hamë','We eat','Wir essen'),
 ('Hipim në aeroplan','We get on a plane','Wir steigen ins Flugzeug'), ('Luajmë dhe shëtisim','We play and go for a walk','Wir spielen und gehen spazieren'), ('Luajmë futboll','We play football','Wir spielen Fußball'),
 ('Mbushim makinën me benzinë','We fill the car with petrol','Wir tanken das Auto'), ('Mësojmë','We learn','Wir lernen'), ('Na shërojnë kur jemi sëmurë','They make us better when we are ill','Sie machen uns gesund, wenn wir krank sind'),
 ('Notojmë dhe luajmë me rërë','We swim and play in the sand','Wir schwimmen und spielen im Sand'), ('Notojmë','We swim','Wir schwimmen'), ('Presim autobusin','We wait for the bus','Wir warten auf den Bus'),
 ('Shikojmë filma','We watch films','Wir schauen Filme'), ('Shikojmë kafshët','We look at the animals','Wir schauen uns die Tiere an')]:
    put(f'P.sh. «{sq}».', f'E.g. "{en}".', f'Z. B. „{de}".')
P3 = [('në banjo','in the bathroom','im Badezimmer'), ('në det','at the beach','am Meer'), ('në dhomën e gjumit','in the bedroom','im Schlafzimmer'), ('në dimër','in winter','im Winter'),
 ('në ditëlindje','at a birthday party','an einem Geburtstag'), ('në kuzhinë','in the kitchen','in der Küche'), ('në park','in the park','im Park'), ('në restorant','in a restaurant','im Restaurant'),
 ('në sallon','in the living room','im Wohnzimmer'), ('në shkollë','at school','in der Schule'), ('te daja (te të afërmit)','at our relatives’ house','bei den Verwandten')]
for sq, en, de in P3:
    put(f'Thuaj 3 gjëra që bëjmë {sq}.', f'Name 3 things we do {en}.', f'Nenne 3 Dinge, die wir {de} machen.'); put(sq, en, de)
put('A tha 3 veprime të ndryshme? (Me 5 = shumë mirë)', 'Did they say 3 different actions? (5 = very good)', 'Hat es 3 verschiedene Tätigkeiten genannt? (5 = sehr gut)')

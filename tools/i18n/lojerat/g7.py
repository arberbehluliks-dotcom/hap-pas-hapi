# Modulet e librit: kërkesat dhe mesazhet, rreth meje, «Thuaj diçka që…»
T = {}
def put(sq, en, de): T[sq] = (en, de)
def ex(sq, en, de): put(sq, en, de); put(sq + '!', en + '!', de + '!')
for sq, en, de in [('Dërgoja librin babit në kuzhinë','Take the book to Dad in the kitchen','Bring das Buch Papa in die Küche'), ('Dërgoja topin mamit','Take the ball to Mum','Bring den Ball zu Mama'),
 ('Ma jep','Give it to me','Gib es mir'), ('Ma jep topin','Give me the ball','Gib mir den Ball'), ('Ma jep topin (në distancë)','Give me the ball (from a distance)','Gib mir den Ball (aus der Ferne)'),
 ('Merre','Take it','Nimm es'), ('Merre gotën nga mami në kuzhinë','Get the cup from Mum in the kitchen','Hol den Becher von Mama aus der Küche'), ('Merre lapsin','Take the pencil','Nimm den Stift'),
 ('Merre librin (në distancë)','Get the book (from a distance)','Hol das Buch (aus der Ferne)'), ('Merre lugën nga motra','Get the spoon from your sister','Hol den Löffel von deiner Schwester'),
 ('Shko te babi','Go to Dad','Geh zu Papa'), ('Shko te dera','Go to the door','Geh zur Tür'), ('Shko te dritarja në dhomën tjetër','Go to the window in the other room','Geh zum Fenster im anderen Zimmer')]: ex(sq, en, de)
W = [('Edhe','More','Mehr'), ('Hajde','Come','Komm'), ('Hape','Open it','Mach auf'), ('Jo','No','Nein'), ('Kapmë / Merrmë në krahë','Pick me up','Nimm mich hoch'), ('Mbaroi','Finished','Fertig'),
 ('Mos','Don’t','Nicht'), ('Ndihmomë','Help me','Hilf mir'), ('Po dua','Yes please','Ja, bitte'), ('Prit pak','Wait a moment','Warte kurz')]
for sq, en, de in W: put(sq, en, de); put(f'«{sq}»', f'"{en}"', f'„{de}"')
SIT = [('Kur dikush i merr lodrën: «Mos!»','When someone takes their toy: "Don’t!"','Wenn jemand das Spielzeug wegnimmt: „Nicht!"'),
 ('Kur do që dikush të vijë: «Hajde!»','When they want someone to come: "Come!"','Wenn jemand kommen soll: „Komm!"'),
 ('Kur do të ngrihet në krahë','When they want to be picked up','Wenn es hochgenommen werden will'),
 ('Kur i ofroni diçka që e do: «Po dua»','When you offer something they want: "Yes please"','Wenn Sie etwas anbieten, das es möchte: „Ja, bitte"'),
 ('Kur i ofroni diçka që nuk e do: «Jo»','When you offer something they don’t want: "No"','Wenn Sie etwas anbieten, das es nicht möchte: „Nein"'),
 ('Kur i thoni «prit», a e përsërit ose e pranon?','When you say "wait", do they repeat it or accept it?','Wenn Sie „warte" sagen, wiederholt oder akzeptiert es das?'),
 ('Kur mbaron loja: «Mbaroi»','When the game ends: "Finished"','Wenn das Spiel vorbei ist: „Fertig"'),
 ('Kur nuk e hap dot kutinë: «Ndihmomë!»','When they can’t open the box: "Help me!"','Wenn es die Dose nicht aufbekommt: „Hilf mir!"'),
 ('Para një kutie ose dere të mbyllur: «Hape!»','In front of a closed box or door: "Open it!"','Vor einer geschlossenen Dose oder Tür: „Mach auf!"'),
 ('Pas një kafshate: «Edhe!»','After a bite: "More!"','Nach einem Bissen: „Mehr!"')]
for sq, en, de in SIT: put(f'{sq} A e përdori vetë në situatën e duhur?', f'{en} Did they use it on their own in the right situation?', f'{de} Hat es das selbst in der passenden Situation benutzt?')
for kind, ken, kde in [('Mesazh','Message','Botschaft'), ('Pyetje','Question','Frage')]:
    for lev, len_, lde in [('i lehtë' if kind == 'Mesazh' else 'e lehtë','easy','einfache' if kind == 'Pyetje' else 'einfache'), ('i komplikuar' if kind == 'Mesazh' else 'e komplikuar','complex','schwierige')]:
        for where, wen, wde in [('në dhomë','in the room','im Zimmer'), ('jashtë dhomës','outside the room','außerhalb des Zimmers')]:
            put(f'{kind} {lev}, {where}. A e çoi mesazhin saktë (dhe solli përgjigjen)?', f'{len_.capitalize()} {ken.lower()}, {wen}. Did they deliver it correctly (and bring back the answer)?', f'{lde.capitalize()} {kde}, {wde}. Hat es sie richtig überbracht (und die Antwort zurückgebracht)?')
for sq, en, de in [('Distancë e largët. A e kreu pa u kthyer për ndihmë?','Long distance. Did they do it without coming back for help?','Weite Entfernung. Hat es das geschafft, ohne zurückzukommen und um Hilfe zu bitten?'),
 ('Distancë e shkurtër. A e kreu pa u kthyer për ndihmë?','Short distance. Did they do it without coming back for help?','Kurze Entfernung. Hat es das geschafft, ohne zurückzukommen und um Hilfe zu bitten?'),
 ('Libri është në anën tjetër të dhomës.','The book is on the other side of the room.','Das Buch liegt auf der anderen Seite des Zimmers.'), ('Me objekt të caktuar, në tavolinë para tij.','With a specific object, on the table in front of them.','Mit einem bestimmten Gegenstand, auf dem Tisch vor dem Kind.'),
 ('Me objekt të caktuar.','With a specific object.','Mit einem bestimmten Gegenstand.'), ('Pyete babin: «Çka po bën dhe kur vjen?»','Ask Dad: "What are you doing and when are you coming?"','Frag Papa: „Was machst du und wann kommst du?"'),
 ('Pyete mamin: «Ku është topi?»','Ask Mum: "Where is the ball?"','Frag Mama: „Wo ist der Ball?"'), ('Shko në kuzhinë dhe thuaji mamit: «Kam etje»','Go to the kitchen and tell Mum: "I’m thirsty"','Geh in die Küche und sag Mama: „Ich habe Durst"'),
 ('Shko te babi dhe thuaji: «Mami thotë hajde në tavolinë, se u bë gati darka»','Go to Dad and tell him: "Mum says come to the table, dinner is ready"','Geh zu Papa und sag: „Mama sagt, komm an den Tisch, das Abendessen ist fertig"'),
 ('Shko te gjyshi dhe pyete: «A do çaj?»','Go to Grandpa and ask: "Would you like tea?"','Geh zu Opa und frag: „Möchtest du Tee?"'),
 ('Shko te motra dhe pyete: «Cilën lodër do dhe ku e ke?»; pastaj kthehu dhe ma trego përgjigjen','Go to your sister and ask: "Which toy do you want and where is it?"; then come back and tell me the answer','Geh zu deiner Schwester und frag: „Welches Spielzeug willst du und wo ist es?"; dann komm zurück und sag mir die Antwort'),
 ('Thuaji babit: «Hajde të hamë»','Tell Dad: "Come and eat"','Sag Papa: „Komm essen"'), ('Thuaji motrës: «Merre librin dhe eja këtu»','Tell your sister: "Take the book and come here"','Sag deiner Schwester: „Nimm das Buch und komm her"'),
 ('Topi është 2–3 metra larg.','The ball is 2–3 metres away.','Der Ball ist 2–3 Meter entfernt.'), ('Tregoni një send dhe thoni «Merre».','Point to an object and say "Take it".','Zeigen Sie auf einen Gegenstand und sagen Sie „Nimm es".'),
 ('Zgjatni dorën pa thënë se çka. A ju jep diçka?','Hold out your hand without saying what. Does your child give you something?','Strecken Sie die Hand aus, ohne zu sagen, was. Gibt Ihnen Ihr Kind etwas?'),
 # rreth meje
 ('A e tha fjalinë e plotë dhe saktë?','Did they say the whole sentence correctly?','Hat es den ganzen Satz richtig gesagt?'), ('A u përgjigj me kuptim?','Did they answer meaningfully?','Hat es sinnvoll geantwortet?'), ('A u përgjigj saktë?','Did they answer correctly?','Hat es richtig geantwortet?'),
 ('Cila kafshë të pëlqen?','Which animal do you like?','Welches Tier magst du?'), ('Cila këngë të pëlqen?','Which song do you like?','Welches Lied magst du?'), ('Cila ngjyrë të pëlqen?','Which colour do you like?','Welche Farbe magst du?'),
 ('Cila pije të pëlqen?','Which drink do you like?','Was trinkst du gern?'), ('Cili film të pëlqen?','Which film do you like?','Welchen Film magst du?'), ('Cili ushqim të pëlqen?','Which food do you like?','Was isst du gern?'),
 ('Cili është numri i telefonit të mamit?','What is Mum’s phone number?','Wie ist Mamas Telefonnummer?'), ('Ku ke qenë?','Where have you been?','Wo warst du?'), ('Kur e ke ditëlindjen?','When is your birthday?','Wann hast du Geburtstag?'),
 ('Kë e ke parë?','Whom did you see?','Wen hast du gesehen?'), ('Me kë jeton?','Who do you live with?','Mit wem wohnst du?'), ('Me kë ke ardhur?','Who did you come with?','Mit wem bist du gekommen?'),
 ('Me kë po punon?','Who are you working with?','Mit wem arbeitest du gerade?'), ('Me çka shkon në shkollë?','How do you get to school?','Wie kommst du zur Schule?'), ('Me çka të pëlqen të luash?','What do you like to play with?','Womit spielst du gern?'),
 ('Nga ke ardhur?','Where have you come from?','Woher kommst du gerade?'), ('Në cilin qytet jeton?','Which town do you live in?','In welcher Stadt wohnst du?'), ('Në cilin shtet jeton?','Which country do you live in?','In welchem Land wohnst du?'),
 ('Në cilën klasë je?','Which class are you in?','In welche Klasse gehst du?'), ('Në cilën shkollë / kopsht shkon?','Which school / nursery do you go to?','In welche Schule / welchen Kindergarten gehst du?'),
 ('Pyeteni pas një aktiviteti të vërtetë. A u përgjigj në kohën e kaluar?','Ask after a real activity. Did they answer in the past tense?','Fragen Sie nach einer echten Aktivität. Hat es in der Vergangenheit geantwortet?'),
 ('Sa vjeç je?','How old are you?','Wie alt bist du?'), ('Si e ka emrin babi?','What is Dad’s name?','Wie heißt Papa?'), ('Si e ka emrin mami?','What is Mum’s name?','Wie heißt Mama?'),
 ('Si e ka emrin mësuesja?','What is your teacher’s name?','Wie heißt deine Lehrerin?'), ('Si e ka emrin shoku?','What is your friend’s name?','Wie heißt dein Freund?'), ('Si e ke emrin?','What is your name?','Wie heißt du?'),
 ('Si e ke mbiemrin?','What is your surname?','Wie ist dein Nachname?'), ('Si i kanë emrat gjyshërit?','What are your grandparents’ names?','Wie heißen deine Großeltern?'),
 ('Si i kanë emrat motrat?','What are your sisters’ names?','Wie heißen deine Schwestern?'), ('Si i kanë emrat vëllezërit?','What are your brothers’ names?','Wie heißen deine Brüder?'), ('Si je?','How are you?','Wie geht es dir?'),
 ('Çfarë ngjyre i ke sytë?','What colour are your eyes?','Welche Farbe haben deine Augen?'), ('Çka bën në mëngjes?','What do you do in the morning?','Was machst du am Morgen?'),
 ('Çka e ke… (motrën)?','Who is she to you… (your sister)?','Wer ist sie für dich… (deine Schwester)?'), ('Çka e ke… (vëllain)?','Who is he to you… (your brother)?','Wer ist er für dich… (dein Bruder)?'),
 ('Çka e ke… babin?','Who is he to you… Dad?','Wer ist er für dich… Papa?'), ('Çka e ke… mamin?','Who is she to you… Mum?','Wer ist sie für dich… Mama?'), ('Çka ke bërë në shkollë?','What did you do at school?','Was hast du in der Schule gemacht?'),
 ('Çka ke bërë?','What did you do?','Was hast du gemacht?'), ('Çka ke në çantë?','What is in your bag?','Was ist in deiner Tasche?'), ('Çka ke veshur?','What are you wearing?','Was hast du an?'),
 ('Çka punon babi?','What does Dad do for work?','Was arbeitet Papa?'), ('Çka punon mami?','What does Mum do for work?','Was arbeitet Mama?')]: put(sq, en, de)
FS = [('Babi im e ka emrin …','My dad’s name is …','Mein Papa heißt …'), ('Babi im është … (p.sh. mjek)','My dad is a … (e.g. doctor)','Mein Papa ist … (z. B. Arzt)'), ('Kafsha ime e preferuar është …','My favourite animal is …','Mein Lieblingstier ist …'),
 ('Mami im e ka emrin …','My mum’s name is …','Meine Mama heißt …'), ('Mami im është …','My mum is a …','Meine Mama ist …'), ('Motra ime quhet …','My sister is called …','Meine Schwester heißt …'),
 ('Mua më pëlqen ngjyra …','I like the colour …','Ich mag die Farbe …'), ('Mësuesja ime quhet …','My teacher is called …','Meine Lehrerin heißt …'), ('Unë e kam emrin …','My name is …','Ich heiße …'),
 ('Unë e kam mbiemrin …','My surname is …','Mein Nachname ist …'), ('Unë i kam sytë …','My eyes are …','Meine Augen sind …'), ('Unë jam i vogël / e vogël','I am small','Ich bin klein'),
 ('Unë jam vajzë / djalë','I am a girl / a boy','Ich bin ein Mädchen / ein Junge'), ('Unë jam … vjeç','I am … years old','Ich bin … Jahre alt'), ('Unë jetoj në …','I live in …','Ich wohne in …'),
 ('Unë kam veshur …','I am wearing …','Ich habe … an'), ('Unë luaj me …','I play with …','Ich spiele mit …'), ('Unë shkoj në … (kopsht, shkollë)','I go to … (nursery, school)','Ich gehe in … (Kindergarten, Schule)'),
 ('Ushqimi im i preferuar është …','My favourite food is …','Mein Lieblingsessen ist …'), ('Vëllai im quhet …','My brother is called …','Mein Bruder heißt …')]
for sq, en, de in FS: put(sq, en, de); put(f'Plotësoje: «{sq}»', f'Complete it: "{en}"', f'Ergänze: „{de}"')
# Thuaj diçka që…
TH = [('e mbathim','we put on our feet','wir an die Füße ziehen','👟 🥾 👠 🩴'), ('e ngasim','we drive','wir fahren','🚗 🚌 🚚 🛻'), ('e veshim','we wear','wir anziehen','👕 🧥 👖 👗'),
 ('fluturon','flies','fliegt','🐦 ✈️ 🦋 🐝'), ('jeton në ujë','lives in water','im Wasser lebt','🐟 🐙 🐬 🦀'), ('ka dy rrota','has two wheels','zwei Räder hat','🚲 🛵 🏍️ 🛴'),
 ('ka erë të keqe','smells bad','schlecht riecht','🗑️ 💩 🧦 🦨'), ('ka erë të mirë','smells nice','gut riecht','🌸 🌹 🧼 🍓'), ('ka katër rrota','has four wheels','vier Räder hat','🚗 🚲 🛴 🚌'),
 ('të bën të lumtur','makes you happy','dich glücklich macht','🎁 🎂 🍦 🎈'), ('është e butë','is soft','weich ist','🧸 ☁️ 🐑 🛏️'), ('është e fortë','is hard','hart ist','🪨 🧱 🔨 🔑'),
 ('është e ftohtë','is cold','kalt ist','🧊 🍦 ⛄ 🥶'), ('është e gjatë','is long','lang ist','🦒 🐍 🚂 🌳'), ('është e lehtë','is light','leicht ist','🪶 🎈 🍃 📄'),
 ('është e madhe','is big','groß ist','🐘 🏠 🚌 🐋'), ('është e nxehtë','is hot','heiß ist','☕ 🔥 🌞 🍲'), ('është e rrumbullakët','is round','rund ist','⚽ 🍊 🌕 🍪'),
 ('është e rëndë','is heavy','schwer ist','🐘 🚚 🧱 🪨'), ('është e thartë','is sour','sauer ist','🍋'), ('është e verdhë','is yellow','gelb ist','🍌 🍋 🌞 🐤'),
 ('është e vogël','is small','klein ist','🐜 🐞 🍒 🔑'), ('është e ëmbël','is sweet','süß ist','🍰 🍬 🍫 🍯'), ('është më e vogël se ti','is smaller than you','kleiner ist als du','🐭 🐜 🐞 🍓')]
for sq, en, de, e in TH:
    q = sq.replace('është','është')
    put(f'Thuaj diçka që {sq}.', f'Say something that {en}.', f'Nenne etwas, das {de}.'); put(sq, en, de)
    put('Cila ' + sq + '?', f'Which one {en}?', f'Was ist etwas, das {de}?')
    put(f'P.sh. {e}', f'E.g. {e}', f'Z. B. {e}')
put('Thuaj diçka që fillon me shkronjën A.', 'Say something that starts with the letter A.', 'Nenne etwas, das mit dem Buchstaben A anfängt.')
put('fillon me shkronjën A', 'starts with the letter A', 'mit A anfängt'); put('Cila fillon me shkronjën A?', 'Which one starts with A?', 'Was fängt mit A an?')
put('P.sh. 🐻 ariu 🍍 ananasi ✈️ aeroplani', 'E.g. 🐜 ant 🍎 apple ✈️ aeroplane', 'Z. B. 🍎 Apfel 🐜 Ameise 🚗 Auto')

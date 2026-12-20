# Programi i librit: p-konceptet, p-profesionet
T = {}
def put(sq, en, de): T[sq] = (en, de)
# konceptet: (Shqip me shkronjë të madhe, en, de)
C = [('Brenda kutisë','In the box','In der Kiste'), ('Ditë','Day','Tag'), ('Djalë','Boy','Junge'), ('E ftohtë','Cold','Kalt'), ('E madhe','Big','Groß'),
 ('E mbushur','Full','Voll'), ('E ndotur','Dirty','Schmutzig'), ('E nxehtë','Hot','Heiß'), ('E pastër','Clean','Sauber'), ('E vogël','Small','Klein'),
 ('E zbrazët','Empty','Leer'), ('I gjatë','Long','Lang'), ('I hapur','Open','Offen'), ('I mbyllur','Closed','Geschlossen'), ('I shkurtër','Short','Kurz'),
 ('Jashtë kutisë','Out of the box','Außerhalb der Kiste'), ('Mbi karrige','On the chair','Auf dem Stuhl'), ('Natë','Night','Nacht'), ('Ngadalë','Slow','Langsam'),
 ('Nën karrige','Under the chair','Unter dem Stuhl'), ('Pak','Few','Wenig'), ('Shpejt','Fast','Schnell'), ('Shumë','Many','Viel'), ('Vajzë','Girl','Mädchen')]
for sq, en, de in C:
    put(f'A tha «{sq}»?', f'Did they say "{en.lower()}"?', f'Hat es „{de}" gesagt?'); put(sq, en, de)
    low = sq[0].lower() + sq[1:]; put(low, en.lower(), de if de[0].isupper() and de in ('Tag','Junge','Nacht','Mädchen') else de.lower())
for sq, en, de in [
 ('A e bëri ose e tha saktë në situatën e shtëpisë?','Did they do or say it correctly in the home situation?','Hat es das in der Alltagssituation richtig gemacht oder gesagt?'),
 ('A ka pak apo shumë mollë?','Are there few or many apples?','Sind es wenige oder viele Äpfel?'),
 ('Ec ngadalë… tani ec shpejt.','Walk slowly… now walk fast.','Geh langsam… jetzt geh schnell.'),
 ('Fute lodrën brenda kutisë.','Put the toy in the box.','Leg das Spielzeug in die Kiste.'),
 ('Ku është topi?','Where is the ball?','Wo ist der Ball?'),
 ('Kur flemë, ditën apo natën?','When do we sleep, in the day or at night?','Wann schlafen wir, am Tag oder in der Nacht?'),
 ('Kush është ky fëmijë, vajzë apo djalë?','Is this child a girl or a boy?','Ist dieses Kind ein Mädchen oder ein Junge?'),
 ('Më jep shumë lodra… tani më jep pak.','Give me many toys… now give me a few.','Gib mir viele Spielsachen… jetzt gib mir wenige.'),
 ('Preke atë që ecën ngadalë!','Touch the one that moves slowly!','Tippe auf das, was langsam ist!'),
 ('Preke atë që ecën shpejt!','Touch the one that moves fast!','Tippe auf das, was schnell ist!'),
 ('Preke atë që është e ftohtë!','Touch the one that is cold!','Tippe auf das, was kalt ist!'),
 ('Preke atë që është e nxehtë!','Touch the one that is hot!','Tippe auf das, was heiß ist!'),
 ('Preke ditën!','Touch the day!','Tippe auf den Tag!'), ('Preke djalin!','Touch the boy!','Tippe auf den Jungen!'),
 ('Preke gotën e mbushur!','Touch the full cup!','Tippe auf den vollen Becher!'), ('Preke gotën e zbrazët!','Touch the empty cup!','Tippe auf den leeren Becher!'),
 ('Preke ku ka pak mollë!','Touch where there are few apples!','Tippe dahin, wo wenige Äpfel sind!'), ('Preke ku ka shumë mollë!','Touch where there are many apples!','Tippe dahin, wo viele Äpfel sind!'),
 ('Preke kutinë e madhe!','Touch the big box!','Tippe auf die große Kiste!'), ('Preke kutinë e vogël!','Touch the small box!','Tippe auf die kleine Kiste!'),
 ('Preke lapsin e gjatë!','Touch the long pencil!','Tippe auf den langen Stift!'), ('Preke lapsin e shkurtër!','Touch the short pencil!','Tippe auf den kurzen Stift!'),
 ('Preke librin e hapur!','Touch the open book!','Tippe auf das offene Buch!'), ('Preke librin e mbyllur!','Touch the closed book!','Tippe auf das geschlossene Buch!'),
 ('Preke maicën e ndotur!','Touch the dirty T-shirt!','Tippe auf das schmutzige T-Shirt!'), ('Preke maicën e pastër!','Touch the clean T-shirt!','Tippe auf das saubere T-Shirt!'),
 ('Preke natën!','Touch the night!','Tippe auf die Nacht!'),
 ('Preke topin brenda kutisë!','Touch the ball in the box!','Tippe auf den Ball in der Kiste!'), ('Preke topin jashtë kutisë!','Touch the ball outside the box!','Tippe auf den Ball außerhalb der Kiste!'),
 ('Preke topin mbi karrige!','Touch the ball on the chair!','Tippe auf den Ball auf dem Stuhl!'), ('Preke topin nën karrige!','Touch the ball under the chair!','Tippe auf den Ball unter dem Stuhl!'),
 ('Preke vajzën!','Touch the girl!','Tippe auf das Mädchen!'),
 ('Si ecën kjo kafshë, shpejt apo ngadalë?','How does this animal move, fast or slowly?','Wie bewegt sich dieses Tier, schnell oder langsam?'),
 ('Si është gota?','What is the cup like?','Wie ist der Becher?'), ('Si është kjo, e nxehtë apo e ftohtë?','Is this hot or cold?','Ist das heiß oder kalt?'),
 ('Si është kutia?','What is the box like?','Wie ist die Kiste?'), ('Si është lapsi?','What is the pencil like?','Wie ist der Stift?'),
 ('Si është libri?','What is the book like?','Wie ist das Buch?'), ('Si është maica?','What is the T-shirt like?','Wie ist das T-Shirt?'),
 ('Ti je vajzë apo djalë?','Are you a girl or a boy?','Bist du ein Mädchen oder ein Junge?'),
 ('Trego diçka të gjatë në dhomë.','Show something long in the room.','Zeig etwas Langes im Zimmer.'),
 ('Trego diçka të madhe në dhomë.','Show something big in the room.','Zeig etwas Großes im Zimmer.'),
 ('Trego një gotë apo shishe të zbrazët në shtëpi.','Show an empty cup or bottle at home.','Zeig einen leeren Becher oder eine leere Flasche zu Hause.'),
 ('Trego: a është dera e hapur apo e mbyllur?','Show: is the door open or closed?','Zeig: Ist die Tür offen oder zu?'),
 ('Vendose lodrën mbi tavolinë… tani nën tavolinë.','Put the toy on the table… now under the table.','Leg das Spielzeug auf den Tisch… jetzt unter den Tisch.'),
 ('Çka bëjmë kur na ndotet maica?','What do we do when our T-shirt gets dirty?','Was machen wir, wenn das T-Shirt schmutzig wird?'),
 ('Çka është e nxehtë në kuzhinë?','What is hot in the kitchen?','Was ist heiß in der Küche?'), ('Është ditë apo natë?','Is it day or night?','Ist es Tag oder Nacht?')]: put(sq, en, de)
# profesionet: (emëror, kallëzore, en, de, çka bën en, de, shembulli shqip)
P = [('Frizerja','frizeren','hairdresser','Friseurin','cut hair','schneidet Haare','Pret flokët','Kush i pret flokët?','Who cuts our hair?','Wer schneidet die Haare?'),
 ('Futbollisti','futbollistin','footballer','Fußballspieler','play football','spielt Fußball','Luan futboll','Kush luan futboll në stadium?','Who plays football in the stadium?','Wer spielt im Stadion Fußball?'),
 ('Kamarieri','kamarierin','waiter','Kellner','bring the food','bringt das Essen','Sjell ushqimin','Kush na sjell ushqimin në restorant?','Who brings us food in a restaurant?','Wer bringt uns im Restaurant das Essen?'),
 ('Kuzhinieri','kuzhinierin','cook','Koch','cook','kocht','Gatuan','Kush gatuan në restorant?','Who cooks in a restaurant?','Wer kocht im Restaurant?'),
 ('Mekaniku','mekanikun','mechanic','Mechaniker','fix cars','repariert Autos','Rregullon makinat','Kush e rregullon makinën?','Who fixes the car?','Wer repariert das Auto?'),
 ('Mjeku','mjekun','doctor','Arzt','make us better','macht uns gesund','Na shëron','Kush na shëron kur jemi sëmurë?','Who makes us better when we are ill?','Wer macht uns gesund, wenn wir krank sind?'),
 ('Mësuesja','mësuesen','teacher','Lehrerin','teach us','bringt uns etwas bei','Na mëson','Kush na mëson në shkollë?','Who teaches us at school?','Wer bringt uns in der Schule etwas bei?'),
 ('Piloti','pilotin','pilot','Pilot','fly the plane','fliegt das Flugzeug','Drejton aeroplanin','Kush e drejton aeroplanin?','Who flies the plane?','Wer fliegt das Flugzeug?'),
 ('Polici','policin','police officer','Polizist','keep us safe','passt auf uns auf','Na ruan','Kush na ruan në rrugë?','Who keeps us safe in the street?','Wer passt auf der Straße auf uns auf?'),
 ('Postieri','postierin','postman','Briefträger','bring the letters','bringt die Briefe','Sjell letrat','Kush na i sjell letrat?','Who brings us the letters?','Wer bringt uns die Briefe?'),
 ('Shitësja','shitësen','shop assistant','Verkäuferin','sell things','verkauft','Shet','Kush na shet në market?','Who sells to us in the shop?','Wer verkauft uns etwas im Laden?'),
 ('Shoferi','shoferin','bus driver','Busfahrer','drive the bus','fährt den Bus','Nget autobusin','Kush e nget autobusin?','Who drives the bus?','Wer fährt den Bus?'),
 ('Veterinarja','veterinaren','vet','Tierärztin','make animals better','macht Tiere gesund','Shëron kafshët','Kush i shëron kafshët?','Who makes animals better?','Wer macht Tiere gesund?'),
 ('Zjarrfikësi','zjarrfikësin','firefighter','Feuerwehrmann','put out fires','löscht Feuer','Shuan zjarrin','Kush e shuan zjarrin?','Who puts out the fire?','Wer löscht das Feuer?')]
DEART = {'Friseurin':'die','Fußballspieler':'den','Kellner':'den','Koch':'den','Mechaniker':'den','Arzt':'den','Lehrerin':'die','Pilot':'den','Polizist':'den Polizisten','Briefträger':'den','Verkäuferin':'die','Busfahrer':'den','Tierärztin':'die','Feuerwehrmann':'den'}
DENOM = {'Friseurin':'die','Fußballspieler':'der','Kellner':'der','Koch':'der','Mechaniker':'der','Arzt':'der','Lehrerin':'die','Pilot':'der','Polizist':'der','Briefträger':'der','Verkäuferin':'die','Busfahrer':'der','Tierärztin':'die','Feuerwehrmann':'der'}
for nom, acc, en, de, doen, dode, exsq, q, qen, qde in P:
    a = 'an' if en[0] in 'aeiou' else 'a'
    deacc = DEART[de] if ' ' in DEART[de] else f'{DEART[de]} {de}'
    put(f'A tha «{nom}»?', f'Did they say "{en}"?', f'Hat es „{de}" gesagt?')
    put(f'Pa figurë. Pritet: «{nom}».', f'No picture. Expected: "{en}".', f'Ohne Bild. Erwartet: „{de}".')
    put(f'Preke {acc}!', f'Touch the {en}!', f'Tippe auf {deacc}!')
    put(f'Çka bën {nom[0].lower() + nom[1:]}?', f'What does the {en} do?', f'Was macht {DENOM[de]} {de}?')
    put(nom, en[0].upper() + en[1:], de); put(nom[0].lower() + nom[1:], en, de)
    put(q, qen, qde)
EXS = {'Drejton aeroplanin':('Flies the plane','Fliegt das Flugzeug'),'Gatuan':('Cooks','Kocht'),'Luan futboll':('Plays football','Spielt Fußball'),'Na mëson':('Teaches us','Bringt uns etwas bei'),
 'Na ruan':('Keeps us safe','Passt auf uns auf'),'Na shëron':('Makes us better','Macht uns gesund'),'Nget autobusin':('Drives the bus','Fährt den Bus'),'Pret flokët':('Cuts hair','Schneidet Haare'),
 'Rregullon makinat':('Fixes cars','Repariert Autos'),'Shet':('Sells things','Verkauft'),'Shuan zjarrin':('Puts out fires','Löscht Feuer'),'Shëron kafshët':('Makes animals better','Macht Tiere gesund'),
 'Sjell letrat':('Brings the letters','Bringt die Briefe'),'Sjell ushqimin':('Brings the food','Bringt das Essen')}
for sq, (en, de) in EXS.items():
    put(f'P.sh. «{sq}».', f'E.g. "{en}".', f'Z. B. „{de}".'); put(f'Pa figurë. P.sh. «{sq}».', f'No picture. E.g. "{en}".', f'Ohne Bild. Z. B. „{de}".')
put('Kush është ky?', 'Who is this?', 'Wer ist das?')
for sq, en, de in [('Fëmija e bën vetë fytyrën.','The child makes the face themselves.','Das Kind macht das Gesicht selbst.'),
 ('Fëmija e thotë me fjali: kush + çka bën + çka.','The child says it in a sentence: who + does + what.','Das Kind sagt es in einem Satz: wer + macht + was.'),
 ('Ju bëni fytyrën; fëmija e emërton.','You make the face; the child names it.','Sie machen das Gesicht; das Kind benennt es.'),
 ('Dëgjo tregimin dhe prek si ndihet.','Listen to the story and tap how they feel.','Hör die Geschichte und tippe, wie er/sie sich fühlt.'),
 ('Preke','Touch','Tippen'), ('Thuaje','Say it','Sag es'), ('Përgjithëso','Generalise','Übertragen'),
 ('banjoja','bathroom','Badezimmer'), ('Banjoja','Bathroom','Badezimmer'), ('hapur','open','offen'), ('shume','many','viele'),
 ('Zakonisht nga {0}–{1} vjeç.','Usually from {0}–{1} years.','Meist ab {0}–{1} Jahren.'), ('Zakonisht nga {0}+ vjeç.','Usually from {0}+ years.','Meist ab {0}+ Jahren.'),
 ('Zakonisht nga {0}½–{1} vjeç.','Usually from {0}½–{1} years.','Meist ab {0}½–{1} Jahren.')]: put(sq, en, de)

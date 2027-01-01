# Ngjyrosja: e lirë dhe sipas udhëzimit
T = {
'Ngjyros': ('Colouring', 'Ausmalen'), 'Dëgjo dhe ngjyros': ('Listen and colour', 'Hören und ausmalen'),
'Zgjidh një figurë për ta ngjyrosur!': ('Choose a picture to colour!', 'Such dir ein Bild zum Ausmalen aus!'), 'Ngjyrose me gisht!': ('Colour it with your finger!', 'Male es mit dem Finger aus!'),
'Së pari zgjidh një ngjyrë': ('Choose a colour first', 'Wähle zuerst eine Farbe'), 'Prek ngjyrën, pastaj figurën.': ('Tap the colour, then the picture.', 'Tippe auf die Farbe, dann auf das Bild.'),
'Për prindin: pyeteni «Çka po ngjyros? Çfarë ngjyre është?»': ('For the parent: ask “What are you colouring? What colour is it?”', 'Für die Eltern: Fragen Sie „Was malst du aus? Welche Farbe ist das?“'),
'Furça': ('Brush', 'Pinsel'), 'Mbush': ('Fill', 'Füllen'), 'Goma': ('Eraser', 'Radierer'), 'Kthe': ('Undo', 'Zurück'), 'Mbarova': ('Finished', 'Fertig'), 'Fleta për ngjyrosje': ('Colouring sheet', 'Malblatt'),
'Topi': ('Ball', 'Ball'), 'Molla': ('Apple', 'Apfel'), 'Shtëpia': ('House', 'Haus'), 'Makina': ('Car', 'Auto'), 'Peshku': ('Fish', 'Fisch'), 'Flutura': ('Butterfly', 'Schmetterling'), 'Lulja': ('Flower', 'Blume'),
'Varka': ('Boat', 'Boot'), 'Dielli': ('Sun', 'Sonne'), 'Macja': ('Cat', 'Katze'), 'Akullorja': ('Ice cream', 'Eis'), 'Pema': ('Tree', 'Baum'),
}
for o, oe, od in [('topin', 'ball', 'den Ball'), ('mollën', 'apple', 'den Apfel'), ('shtëpinë', 'house', 'das Haus'), ('makinën', 'car', 'das Auto'), ('peshkun', 'fish', 'den Fisch'), ('fluturën', 'butterfly', 'den Schmetterling'), ('lulen', 'flower', 'die Blume'), ('varkën', 'boat', 'das Boot')]:
    for c, ce, cd in [('të kuqe', 'red', 'rot'), ('të kaltër', 'blue', 'blau'), ('të verdhë', 'yellow', 'gelb'), ('të gjelbër', 'green', 'grün'), ('të portokalltë', 'orange', 'orange'), ('vjollcë', 'purple', 'lila')]:
        T[f'Ngjyrose {o} me ngjyrë {c}!'] = (f'Colour the {oe} {ce}!', f'Male {od} {cd} aus!')

# Pyetjet e reja kundër përsëritjes: madhësitë, pak/shumë, moti, emocionet, kërko me figurë
T = {}
for sq_m, sq_v, en, de, dem in [('Cila makinë është e madhe?', 'Cila makinë është e vogël?', 'car', 'Auto', 'Welches'), ('Cila mollë është e madhe?', 'Cila mollë është e vogël?', 'apple', 'Apfel', 'Welcher'), ('Cili arush është i madh?', 'Cili arush është i vogël?', 'teddy bear', 'Teddybär', 'Welcher'),
                                ('Cili peshk është i madh?', 'Cili peshk është i vogël?', 'fish', 'Fisch', 'Welcher'), ('Cila kapelë është e madhe?', 'Cila kapelë është e vogël?', 'cap', 'Mütze', 'Welche')]:
    T[sq_m] = (f'Which {en} is big?', f'{dem} {de} ist groß?'); T[sq_v] = (f'Which {en} is small?', f'{dem} {de} ist klein?')
for sq, en, de in [('topa', 'balls', 'Bälle'), ('peshq', 'fish', 'Fische'), ('luleshtrydhe', 'strawberries', 'Erdbeeren'), ('makina', 'cars', 'Autos'), ('banane', 'bananas', 'Bananen'), ('arushë', 'teddy bears', 'Teddybären')]:
    T[f'Ku ka më shumë {sq}?'] = (f'Where are more {en}?', f'Wo sind mehr {de}?'); T[f'Ku ka më pak {sq}?'] = (f'Where are fewer {en}?', f'Wo sind weniger {de}?')
for sq, en, de in [('Syzet e diellit', 'Sunglasses', 'Sonnenbrille'), ('Çizmet e shiut', 'Rain boots', 'Gummistiefel'), ('Dorezat', 'Gloves', 'Handschuhe'), ('Çizmet e dimrit', 'Winter boots', 'Winterstiefel'), ('Pantallonat e shkurta', 'Shorts', 'Kurze Hose')]:
    T[f'{sq}: kur i përdorim?'] = (f'{en}: when do we use them?', f'{de}: wann brauchen wir das?'); T.setdefault(sq, (en, de))
for sq, en, de in [('Shalli', 'Scarf', 'Schal'), ('Xhaketa e ngrohtë', 'Warm jacket', 'Warme Jacke')]:
    T[f'{sq}: kur e përdorim?'] = (f'{en}: when do we use it?', f'{de}: wann brauchen wir das?'); T[sq] = (en, de)
T.update({
'I madh': ('Big', 'Groß'), 'I mesëm': ('Medium', 'Mittel'), 'I vogël': ('Small', 'Klein'),
'Ku është topi mbi karrige?': ('Where is the ball on the chair?', 'Wo ist der Ball auf dem Stuhl?'), 'Ku është topi nën karrige?': ('Where is the ball under the chair?', 'Wo ist der Ball unter dem Stuhl?'),
'Karrigia pa top': ('Chair without a ball', 'Stuhl ohne Ball'), 'Nën karrige': ('Under the chair', 'Unter dem Stuhl'),
'I përgjumur': ('Sleepy', 'Schläfrig'), 'Kush është i përgjumur?': ('Who is sleepy?', 'Wer ist schläfrig?'), 'I menduar': ('Thoughtful', 'Nachdenklich'), 'Kush është i menduar?': ('Who is thinking?', 'Wer denkt nach?'),
'Mbajeni ushqimin e preferuar në një enë të mbyllur që shihet. A e kërkoi fëmija me figurë, me gjest ose me fjalë?': ('Keep a favourite food in a closed see-through container. Did your child ask for it with a picture, a gesture or words?', 'Bewahren Sie das Lieblingsessen in einem geschlossenen, durchsichtigen Behälter auf. Hat Ihr Kind mit einem Bild, einer Geste oder Worten darum gebeten?'),
'Luani me top, pastaj mbajeni në dorë dhe prisni. A e kërkoi fëmija me figurë, me gjest ose me fjalë?': ('Play with a ball, then hold it and wait. Did your child ask for it with a picture, a gesture or words?', 'Spielen Sie Ball, halten Sie ihn dann fest und warten Sie. Hat Ihr Kind mit einem Bild, einer Geste oder Worten darum gebeten?'),
})

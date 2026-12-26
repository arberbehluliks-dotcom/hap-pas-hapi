// Programi i ushtrimeve sipas librit të terapisë: çdo njësi ka tri mënyra –
// R = kuptueshmëri (fëmija prek), E = verbale (fëmija thotë, prindi shënon), G = gjeneralizim.
// Moshat janë të përafërta (b1 = 1½–3, b2 = 3–5, b3 = 5–7, b4 = 7+). Fjalët i shqyrton logopedi.
(function () {
  const D = window.HPH_DATA;

  // [çelësi, emoji, emri, kallëzore, kategoria]
  const THINGS = [
    ['molle', '🍎', 'molla', 'mollën', 'ushqim'], ['banane', '🍌', 'banania', 'bananen', 'ushqim'], ['buke', '🍞', 'buka', 'bukën', 'ushqim'],
    ['qumesht', '🥛', 'qumështi', 'qumështin', 'pije'], ['veze', '🥚', 'veza', 'vezën', 'ushqim'], ['djath', '🧀', 'djathi', 'djathin', 'ushqim'],
    ['portokall', '🍊', 'portokalli', 'portokallin', 'ushqim'], ['dardhe', '🍐', 'dardha', 'dardhën', 'ushqim'], ['rrush', '🍇', 'rrushi', 'rrushin', 'ushqim'],
    ['karote', '🥕', 'karota', 'karotën', 'ushqim'], ['domate', '🍅', 'domatja', 'domaten', 'ushqim'], ['akullore', '🍦', 'akullorja', 'akulloren', 'ushqim'],
    ['luge', '🥄', 'luga', 'lugën', 'kuzhine'], ['pjate', '🍽️', 'pjata', 'pjatën', 'kuzhine'],
    ['top', '⚽', 'topi', 'topin', 'lodra'], ['liber', '📕', 'libri', 'librin', 'lodra'], ['laps', '✏️', 'lapsi', 'lapsin', 'lodra'],
    ['kepuce', '👟', 'këpuca', 'këpucën', 'veshje'], ['kapele', '🧢', 'kapela', 'kapelën', 'veshje'], ['corape', '🧦', 'çorapet', 'çorapet', 'veshje'], ['maice', '👕', 'maica', 'maicën', 'veshje'],
    ['furce', '🪥', 'furça e dhëmbëve', 'furçën e dhëmbëve', 'shtepi'], ['telefon', '📱', 'telefoni', 'telefonin', 'shtepi'], ['karrige', '🪑', 'karrigia', 'karrigen', 'shtepi'],
    ['shtrat', '🛏️', 'shtrati', 'shtratin', 'shtepi'], ['celes', '🔑', 'çelësi', 'çelësin', 'shtepi'], ['sapun', '🧼', 'sapuni', 'sapunin', 'shtepi'],
    ['gersher', '✂️', 'gërshërët', 'gërshërët', 'shtepi'], ['makine', '🚗', 'makina', 'makinën', 'automjet']
  ].map(([k, e, n, acc, cat]) => ({ k, e, n, acc, cat }));
  const T = Object.fromEntries(THINGS.map((x) => [x.k, x]));
  // Gjeneralizimi i objekteve: pyetje për përdorimin (pa figurë në pyetje)
  const USE = [
    ['Çka pimë?', 'qumesht'], ['Me çka hamë supë?', 'luge'], ['Çka vëmë në këmbë?', 'kepuce'], ['Çka vëmë në kokë?', 'kapele'],
    ['Me çka luajmë futboll?', 'top'], ['Ku flemë?', 'shtrat'], ['Ku ulemi?', 'karrige'], ['Me çka i lajmë dhëmbët?', 'furce'],
    ['Me çka flasim me gjyshen kur është larg?', 'telefon'], ['Me çka e hapim derën?', 'celes'], ['Çka lexojmë?', 'liber'], ['Me çka shkruajmë?', 'laps'],
    ['Çka del nga pula?', 'veze'], ['Me çka i lajmë duart?', 'sapun'], ['Me çka e presim letrën?', 'gersher'], ['Me çka udhëtojmë?', 'makine']
  ];

  // Ngjyrat: [çelësi, ngjyra, emri, niveli]
  const COLORS = [
    ['kuqe', '#D93A32', 'e kuqe', 1], ['kalter', '#2F6FD0', 'e kaltër', 1], ['gjelber', '#2E9E48', 'e gjelbër', 1], ['verdhe', '#F2C21B', 'e verdhë', 1],
    ['bardhe', '#FFFFFF', 'e bardhë', 2], ['zeze', '#222222', 'e zezë', 2], ['pembe', '#F28DB8', 'e pembë', 2], ['portokallte', '#F08A24', 'e portokalltë', 2],
    ['kafte', '#8B5A2B', 'e kaftë', 3], ['vjollce', '#8E44AD', 'vjollcë', 3], ['hiri', '#9AA0A6', 'hiri', 3]
  ].map(([k, c, n, l]) => ({ k, c, n, l }));
  const COLOR_OF = [
    ['Çfarë ngjyre ka bari?', 'gjelber'], ['Çfarë ngjyre ka qielli kur ka diell?', 'kalter'], ['Çfarë ngjyre ka bora?', 'bardhe'],
    ['Çfarë ngjyre ka banania?', 'verdhe'], ['Çfarë ngjyre ka domatja?', 'kuqe'], ['Çfarë ngjyre ka portokalli?', 'portokallte'],
    ['Çfarë ngjyre ka çokollata?', 'kafte'], ['Çfarë ngjyre ka limoni?', 'verdhe'], ['Çfarë ngjyre ka lulëkuqja?', 'kuqe'], ['Çfarë ngjyre ka qumështi?', 'bardhe']
  ];

  // Veprimet: [çelësi, emoji, «po …», niveli]
  const ACTS = [
    ['pi', '🧒🥛', 'po pi', 1], ['ha', '🧒🍽️', 'po ha', 1], ['fle', '🛌', 'po fle', 1], ['vrapon', '🏃', 'po vrapon', 1], ['qan', '😭', 'po qan', 1],
    ['qesh', '😂', 'po qesh', 1], ['lahet', '🛀', 'po lahet', 2], ['noton', '🏊', 'po noton', 2], ['vallezon', '💃', 'po vallëzon', 2],
    ['vozit', '🚴', 'po vozit biçikletën', 2], ['pershendet', '🙋', 'po përshëndet', 2], ['lexon', '🧒📖', 'po lexon', 2],
    ['shkruan', '✍️', 'po shkruan', 3], ['gatuan', '👩🍲', 'po gatuan', 3], ['kendon', '🧒🎤', 'po këndon', 3], ['gjuan', '🧒⚽', 'po gjuan topin', 3],
    ['dhembet', '🧒🪥', 'po i lan dhëmbët', 3], ['ngjitet', '🧗', 'po ngjitet', 3]
  ].map(([k, e, v, l]) => ({ k, e, v, l }));
  const PRETEND = { pi: 'Bëj sikur po pi ujë!', ha: 'Bëj sikur po ha!', fle: 'Bëj sikur po fle!', vrapon: 'Bëj sikur po vrapon!', qan: 'Bëj sikur po qan!', qesh: 'Bëj sikur po qesh!',
    lahet: 'Bëj sikur po lahesh!', noton: 'Bëj sikur po noton!', vallezon: 'Bëj sikur po vallëzon!', vozit: 'Bëj sikur po vozit biçikletën!', pershendet: 'Përshëndet me dorë!',
    lexon: 'Bëj sikur po lexon një libër!', shkruan: 'Bëj sikur po shkruan!', gatuan: 'Bëj sikur po gatuan!', kendon: 'Bëj sikur po këndon!', gjuan: 'Bëj sikur po gjuan topin!',
    dhembet: 'Bëj sikur po i lan dhëmbët!', ngjitet: 'Bëj sikur po ngjitesh!' };

  // Konceptet: çifte me dy figura. v = si vizatohet secila anë; q = pyetja verbale; a/b = përgjigjet
  const CONC = [
    { k: 'madh', l: 1, R: ['Preke kutinë e madhe!', 'Preke kutinë e vogël!'], q: 'Si është kutia?', a: { e: '📦', s: 1.5, n: 'E madhe' }, b: { e: '📦', s: 0.7, n: 'E vogël' }, g: 'Trego diçka të madhe në dhomë.' },
    { k: 'mbushur', l: 1, R: ['Preke gotën e mbushur!', 'Preke gotën e zbrazët!'], q: 'Si është gota?', a: { i: 'cupFull', n: 'E mbushur' }, b: { i: 'cupEmpty', n: 'E zbrazët' }, g: 'Trego një gotë apo shishe të zbrazët në shtëpi.' },
    { k: 'shume', l: 1, R: ['Preke ku ka shumë mollë!', 'Preke ku ka pak mollë!'], q: 'A ka pak apo shumë mollë?', a: { e: '🍎', c: 7, n: 'Shumë' }, b: { e: '🍎', c: 2, n: 'Pak' }, g: 'Më jep shumë lodra… tani më jep pak.' },
    { k: 'hapur', l: 1, R: ['Preke librin e hapur!', 'Preke librin e mbyllur!'], q: 'Si është libri?', a: { e: '📖', n: 'I hapur' }, b: { e: '📕', n: 'I mbyllur' }, g: 'Trego: a është dera e hapur apo e mbyllur?' },
    { k: 'gjate', l: 2, R: ['Preke lapsin e gjatë!', 'Preke lapsin e shkurtër!'], q: 'Si është lapsi?', a: { e: '✏️', w: 1.8, ph: 'laps-gjate', n: 'I gjatë' }, b: { e: '✏️', w: 0.7, ph: 'laps-shkurter', n: 'I shkurtër' }, g: 'Trego diçka të gjatë në dhomë.' },
    { k: 'nxehte', l: 2, R: ['Preke atë që është e nxehtë!', 'Preke atë që është e ftohtë!'], q: 'Si është kjo, e nxehtë apo e ftohtë?', a: { e: '☕', n: 'E nxehtë' }, b: { e: '🍦', n: 'E ftohtë' }, g: 'Çka është e nxehtë në kuzhinë?' },
    { k: 'vajza', l: 2, R: ['Preke vajzën!', 'Preke djalin!'], q: 'Kush është ky fëmijë, vajzë apo djalë?', a: { e: '👧', n: 'Vajzë' }, b: { e: '👦', n: 'Djalë' }, g: 'Ti je vajzë apo djalë?' },
    { k: 'dita', l: 2, R: ['Preke ditën!', 'Preke natën!'], q: 'Është ditë apo natë?', a: { e: '🌞', n: 'Ditë' }, b: { e: '🌙', n: 'Natë' }, g: 'Kur flemë, ditën apo natën?' },
    { k: 'mbi', l: 2, R: ['Preke topin mbi karrige!', 'Preke topin nën karrige!'], q: 'Ku është topi?', a: { e: '🪑', o: '⚽', pos: 'up', ph: 'top-mbi', n: 'Mbi karrige' }, b: { e: '🪑', o: '⚽', pos: 'down', ph: 'top-nen', n: 'Nën karrige' }, g: 'Vendose lodrën mbi tavolinë… tani nën tavolinë.' },
    { k: 'brenda', l: 2, R: ['Preke topin brenda kutisë!', 'Preke topin jashtë kutisë!'], q: 'Ku është topi?', a: { e: '📦', o: '⚽', pos: 'in', ph: 'top-brenda', n: 'Brenda kutisë' }, b: { e: '📦', o: '⚽', pos: 'out', ph: 'top-jashte', n: 'Jashtë kutisë' }, g: 'Fute lodrën brenda kutisë.' },
    { k: 'paster', l: 3, R: ['Preke maicën e pastër!', 'Preke maicën e ndotur!'], q: 'Si është maica?', a: { e: '👕', n: 'E pastër' }, b: { e: '👕', dirty: true, ph: 'maice-ndotur', n: 'E ndotur' }, g: 'Çka bëjmë kur na ndotet maica?' },
    { k: 'shpejt', l: 3, R: ['Preke atë që ecën shpejt!', 'Preke atë që ecën ngadalë!'], q: 'Si ecën kjo kafshë, shpejt apo ngadalë?', a: { e: '🐇', n: 'Shpejt' }, b: { e: '🐢', n: 'Ngadalë' }, g: 'Ec ngadalë… tani ec shpejt.' }
  ];

  // Kategoritë
  const CATS = [
    { k: 'ushqim', n: 'ushqime', one: 'një ushqim', e: ['🍎', '🍞', '🧀', '🥕', '🍌', '🍇'] },
    { k: 'rroba', n: 'veshje', one: 'një veshje', e: ['👕', '👖', '🧦', '🧢', '👟', '🧥'] },
    { k: 'kafshe', n: 'kafshë', one: 'një kafshë', e: ['🐶', '🐱', '🐮', '🐑', '🐔', '🐴'] },
    { k: 'automjet', n: 'automjete', one: 'një automjet', e: ['🚗', '🚌', '🚲', '✈️', '🚂', '🚑'] },
    { k: 'shtepi', n: 'sende të shtëpisë', one: 'një send të shtëpisë', e: ['🛏️', '🪑', '🛋️', '🚪', '🧼', '🪥'] }
  ];

  // Emocionet: [çelësi, emoji, emri, kallëzore e fytyrës, pyetja e gjeneralizimit]
  const EMO = [
    ['lumtur', '😀', 'i lumtur', 'fytyrën e lumtur', 'Si ndihesh kur merr një dhuratë?'],
    ['merzitur', '😢', 'i mërzitur', 'fytyrën e mërzitur', 'Si ndihesh kur të bie akullorja në tokë?'],
    ['nervozuar', '😠', 'i nervozuar', 'fytyrën e nervozuar', 'Si ndihesh kur dikush ta merr lodrën pa të pyetur?'],
    ['habitur', '😮', 'i habitur', 'fytyrën e habitur', 'Si ndihesh kur sheh diçka shumë të çuditshme?'],
    ['pergjumur', '😴', 'i përgjumur', 'fytyrën e përgjumur', 'Si ndihesh vonë në mbrëmje para gjumit?'],
    ['turperuar', '😳', 'i turpëruar', 'fytyrën e turpëruar', null]
  ].map(([k, e, n, acc, g]) => ({ k, e, n, acc, g }));

  // Dhomat e shtëpisë
  const ROOMS = [
    ['gjumi', '🛏️', 'dhoma e gjumit', 'dhomën e gjumit', 'Flemë'], ['banjo', '🛁', 'banjoja', 'banjon', 'Lahemi'],
    ['kuzhina', '🍳', 'kuzhina', 'kuzhinën', 'Gatuajmë ushqimin'], ['salloni', '🛋️', 'salloni', 'sallonin', 'Pushojmë dhe shikojmë televizor']
  ].map(([k, e, n, acc, use]) => ({ k, e, n, acc, use }));
  const ROOM_Q = [['Ku flemë?', 'gjumi'], ['Ku i lajmë dhëmbët?', 'banjo'], ['Ku e gatuajmë ushqimin?', 'kuzhina'], ['Ku e shikojmë televizorin?', 'salloni'],
    ['Ku e lajmë trupin?', 'banjo'], ['Ku e hapim frigoriferin?', 'kuzhina'], ['Ku rrimë bashkë me familjen?', 'salloni'], ['Ku i palojmë rrobat?', 'gjumi']];

  // Profesionet
  const JOBS = [
    ['mesuesja', '👩‍🏫', 'mësuesja', 'mësuesen', 'Kush na mëson në shkollë?'], ['mjeku', '🧑‍⚕️', 'mjeku', 'mjekun', 'Kush na shëron kur jemi sëmurë?'],
    ['polici', '👮', 'polici', 'policin', 'Kush na ruan në rrugë?'], ['kuzhinieri', '🧑‍🍳', 'kuzhinieri', 'kuzhinierin', 'Kush gatuan në restorant?'],
    ['zjarrfikesi', '🧑‍🚒', 'zjarrfikësi', 'zjarrfikësin', 'Kush e shuan zjarrin?'], ['mekaniku', '🧑‍🔧', 'mekaniku', 'mekanikun', 'Kush e rregullon makinën?'],
    ['frizerja', '💇', 'frizerja', 'frizeren', 'Kush i pret flokët?'], ['piloti', '🧑‍✈️', 'piloti', 'pilotin', 'Kush e drejton aeroplanin?']
  ].map(([k, e, n, acc, g]) => ({ k, e, n, acc, g }));

  const UNITS = [
    { id: 'p-objektet', n: 'Objektet dhe ushqimet', e: '🍎', bands: { r: 'b1', e: 'b1', g: 'b2' } },
    { id: 'p-veprimet', n: 'Veprimet', e: '🏃', bands: { r: 'b1', e: 'b1', g: 'b1' } },
    { id: 'p-ngjyrat', n: 'Ngjyrat', e: '🎨', bands: { r: 'b2', e: 'b2', g: 'b2' } },
    { id: 'p-konceptet', n: 'Konceptet', e: '📦', bands: { r: 'b2', e: 'b2', g: 'b2' } },
    { id: 'p-emocionet', n: 'Emocionet', e: '😀', bands: { r: 'b2', e: 'b2', g: 'b3' } },
    { id: 'p-kategorite', n: 'Kategoritë', e: '🐶', bands: { r: 'b2', e: 'b3', g: 'b3' } },
    { id: 'p-dhomat', n: 'Dhomat e shtëpisë', e: '🏠', bands: { r: 'b3', e: 'b3', g: 'b3' } },
    { id: 'p-profesionet', n: 'Profesionet', e: '🧑‍⚕️', bands: { r: 'b3', e: 'b3', g: 'b4' } }
  ];
  const MODES = { r: { n: 'Kuptueshmëri', v: 'Preke', note: 'Fëmija dëgjon dhe prek figurën e duhur.' }, e: { n: 'Verbale', v: 'Thuaje', note: 'Fëmija e thotë me fjalë. Prindi shënon.' }, g: { n: 'Gjeneralizim', v: 'Përgjithëso', note: 'E njëjta aftësi në një situatë tjetër, pa figurën e mësuar.' } };

  D.PROG = { THINGS, T, USE, COLORS, COLOR_OF, ACTS, PRETEND, CONC, CATS, EMO, ROOMS, ROOM_Q, JOBS, UNITS, MODES };
  // njësitë shfaqen nga grupi i parë i moshës deri te 7+
  const order = ['b1', 'b2', 'b3', 'b4'];
  for (const u of UNITS) { const from = Math.min(...Object.values(u.bands).map((b) => order.indexOf(b))); D.GAME_BANDS[u.id] = order.slice(from); }
})();

// Pyetësori për prindin: aftësitë që bëhen fizikisht. [teksti, grupi i moshës kur shumica e fëmijëve e bëjnë]
// Moshat janë të përafërta dhe shërbejnë vetëm për orientim, jo për diagnozë.
(function () {
  const D = window.HPH_DATA;
  D.QUEST = [
    { k: 'globale', n: 'Motorika globale', items: [
      ['Ecën vetë, pa u mbajtur', 'b1'], ['Vrapon pa rënë shpesh', 'b1'], ['E gjuan topin me këmbë', 'b1'], ['Ngjitet në shkallë duke u mbajtur', 'b1'],
      ['Kërcen me të dy këmbët në vend', 'b2'], ['E kap topin e madh me dy duar', 'b2'], ['Qëndron në një këmbë disa sekonda', 'b2'], ['Ecën në një vijë të drejtë', 'b2'],
      ['Ecën mbrapsht', 'b2'], ['Kalon mbi një pengesë të ulët', 'b2'], ['Vozit biçikletën me tri rrota ose me rrota ndihmëse', 'b2'],
      ['Kërcen me një këmbë', 'b3'], ['Kërcen mbi një pengesë', 'b3'], ['Ecën në zig-zag pa u penguar', 'b3'], ['E kap topin e vogël', 'b3'],
      ['Vozit biçikletën pa rrota ndihmëse', 'b4'], ['Kërcen me litar', 'b4']
    ] },
    { k: 'fine', n: 'Motorika fine', items: [
      ['Kap sende të vogla me gishtin e madh dhe treguesin', 'b1'], ['Vendos 3–4 kube njëri mbi tjetrin', 'b1'], ['Hap kutinë ose kapakun e shishes', 'b1'], ['Bën vija me laps ose ngjyrë', 'b1'],
      ['Ndërton kullë me 6 e më shumë kube', 'b2'], ['Fut rruaza të mëdha në pe', 'b2'], ['Vizaton një rreth', 'b2'], ['Pret letër me gërshërë', 'b2'], ['Bashkon një puzzle të thjeshtë', 'b2'],
      ['E mban lapsin me gishta, jo me grusht', 'b3'], ['Vizaton një kryq dhe një katror', 'b3'], ['Ngjyros kryesisht brenda vijave', 'b3'], ['Pret me gërshërë përgjatë vijës', 'b3'], ['Shkruan disa shkronja ose emrin e vet', 'b3'],
      ['Shkruan qartë fjalë dhe fjali të shkurtra', 'b4'], ['Bashkon pikat dhe vizaton figura me detaje', 'b4']
    ] },
    { k: 'vetekujdesi', n: 'Vetëkujdesi', items: [
      ['Ha vetë me lugë', 'b1'], ['Pi nga gota', 'b1'], ['I zbath çorapet dhe këpucët', 'b1'],
      ['Ha me pirun', 'b2'], ['I lan dhe i than duart', 'b2'], ['I lan dhëmbët me ndihmë', 'b2'], ['I mbath këpucët', 'b2'], ['E vesh dhe e zhvesh maicën', 'b2'],
      ['E vesh dhe e zhvesh xhaketën', 'b2'], ['Shkon vetë në tualet gjatë ditës', 'b2'],
      ['I lan dhëmbët vetë', 'b3'], ['E mbyll zinxhirin', 'b3'], ['I kreh flokët', 'b3'], ['E shtron ose e pastron tavolinën', 'b3'], ['E palos maicën', 'b3'],
      ['I lidh lidhëset e këpucëve', 'b4'], ['E përgatit çantën vetë', 'b4']
    ] }
  ];
  D.QANS = [['po', 'Po, vetë'], ['ndihme', 'Me ndihmë'], ['jo', 'Ende jo'], ['dij', 'Nuk e di']];
})();

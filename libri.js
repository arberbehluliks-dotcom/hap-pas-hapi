// Programi i plotë sipas librit të seancave (Libri i fëmijëve 2026), i përkthyer në lojëra dhe ushtrime.
// Çdo modul ka disa mënyra (kolonat e librit: REC, EKS, GJEN, pa ndihmë vizuale, në vend / në distancë…).
// kind: 'pick' = fëmija prek në ekran · 'parent' = prindi drejton dhe shënon · 'order' = radhit figurat.
// Moshat (b1 = 1½–3, b2 = 3–5, b3 = 5–7, b4 = 7+) janë të përafërta. Përmbajtja duhet të shqyrtohet nga logopedi.
(function () {
  const D = window.HPH_DATA;
  const sh = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const take = (a, n) => sh(a).slice(0, n);
  const V = (e, cap) => (cap ? { e, cap } : { e });
  // disa fjalë presin ende foton: pa të, pyetja bëhet vetëm me fjalë
  const kaFoto = (e) => !!e && (!/^[a-z-]+$/.test(e) || !!(window.HPH_FOTO || {})[e]);
  const vf = (e) => (kaFoto(e) ? { e } : null);
  // pick: e sakta është gjithmonë e para te o; gjeneratori i përzien
  const pick = (p, ok, wrong, x = {}) => ({ kind: 'pick', p, o: [ok, ...wrong], ...x });
  const par = (p, hint, x = {}) => ({ kind: 'parent', p, hint, ...x });
  const ord = (p, steps, x = {}) => ({ kind: 'order', p, steps, ...x });
  const P = D.PROG;

  /* ================= VËMENDJA DHE IMITIMI ================= */
  const MOTOR = ['Hap gojën', 'Bëj çake (pesëshe)', 'Duartrokit', 'Preke tavolinën', 'Ngriti duart', 'Hapi krahët', 'Mbuloje fytyrën', 'Lëvize kokën', 'Lëvizi këmbët',
    'Bëj «pa-pa» me dorë', 'Kërce', 'Rrotullohu', 'Fërkoji duart', 'Trokit', 'Preke dyshemenë', 'Çohu', 'Ulu', 'Duart në bel', 'Zgjati duart', 'Rrotulloji duart', 'Përqafo'];
  const MOTOR_OBJ = [['Pi nga gota', 'Gotë'], ['Ha me lugë', 'Lugë'], ['Vozite makinën', 'Makinë lodër'], ['Përzieje me lugë në tas', 'Lugë dhe tas'], ['Godit me çekiç', 'Çekiç lodër'],
    ['Përqafoje kukullën', 'Kukull ose arush'], ['Shkruaj me laps', 'Laps dhe letër'], ['Këndo në mikrofon', 'Mikrofon lodër'], ['Fute gotën në gotë', 'Dy gota'], ['Fute lapsin në gotë', 'Laps dhe gotë'],
    ['Vendose kubin mbi kub', 'Dy kube'], ['Vendose kapelën në kokë', 'Kapelë'], ['Laji dhëmbët', 'Furçë dhëmbësh'], ['Fol në telefon', 'Telefon lodër'], ['Gjuaje topin', 'Top'],
    ['Krehi flokët', 'Krehër'], ['Pastroje hundën', 'Shami letre'], ['Vendose ushqimin në pjatë', 'Pjatë dhe ushqim lodër']];
  const TWO = ['Duartrokit dhe ulu', 'Ngriti duart dhe kërce', 'Preke kokën dhe pastaj barkun', 'Çohu dhe rrotullohu', 'Trokit në tavolinë dhe bëj «pa-pa»', 'Hapi krahët dhe përqafo', 'Preke dyshemenë dhe ngriti duart', 'Lëvize kokën dhe duartrokit'];
  const TWO_OBJ = ['Merre topin dhe vendose në kuti', 'Merre lapsin dhe ma jep mua', 'Fute kubin në gotë dhe duartrokit', 'Merre kapelën dhe vendose në kokë', 'Merre lugën dhe vendose në pjatë', 'Merre librin dhe hape', 'Merre arushin dhe përqafoje', 'Merre gotën dhe vendose mbi tavolinë'];
  const TWO_DIST = ['Shko te dera dhe trokit', 'Shko te dritarja dhe ngriti duart', 'Shko te karrigia dhe ulu', 'Shko te tavolina dhe merre lapsin', 'Shko te dollapi dhe sille topin', 'Shko te shtrati dhe merre jastëkun', 'Shko te babi dhe përqafoje', 'Shko te dera dhe bëj «pa-pa»'];
  const ATT = [['Koncentrimi', 'Uleni fëmijën dhe kërkoni që t\u2019ju shikojë dhe të rrijë ulur gjatë një aktiviteti të shkurtër (p.sh. 1 minutë me kube).'],
    ['Unë prek, ti prek', 'Ju prekni një send (p.sh. tavolinën) dhe thoni «Unë prek». Fëmija pret radhën dhe prek pas jush.'],
    ['Gjeje përforcuesin', 'Fshihni lodrën që i pëlqen nën gotë ose pas jastëkut para syve të tij. «Ku është?» A e gjen?'],
    ['Balanca', 'Fëmija qëndron në një këmbë ose mbi një jastëk disa sekonda, kur ia kërkoni.'],
    ['Prit për pushim', 'Para pushimit thoni «Prit pak» dhe numëroni deri në 5. A pret pa protestuar?'],
    ['Prit për përforcuesin', 'Mbani lodrën që i pëlqen dhe thoni «Prit». A pret 5 sekonda para se ta marrë?'],
    ['Reagimi në emër (në vend)', 'Thirreni me emër kur jeni pranë tij. A kthen kokën dhe ju shikon?'],
    ['Reagimi në emër (në distancë)', 'Thirreni me emër nga 2–3 metra larg ose nga dhoma tjetër. A reagon?'],
    ['Kthe kokën', 'Kur e thërrisni ose bëni zhurmë nga anash, a e kthen kokën nga ju?'],
    ['Fol', 'Kërkoni «Thuaje…» ose «Fol» (p.sh. «Thuaj mama»). A nxjerr zë ose fjalë kur ia kërkoni?']];
  const VOC = { rr: ['ba-ba', 'ma-ma', 'pa-pa', 'da-da', 'ta-ta', 'na-na', 'bu-bu', 'po-po', 'ka-ka', 'mi-mi'],
    tn: ['aaa', 'ooo', 'uuu', 'iii', 'mmm', 'sss (si gjarpri)', 'sh-sh (heshtje)', 'brrr (si makina)', 'pup-pup', 'uuu-uuu (si treni)'],
    fj: ['mama', 'baba', 'top', 'ujë', 'bukë', 'hajde', 'po', 'jo', 'mace', 'qen'] };

  /* ================= PJESËT E TRUPIT DHE DHIMBJA ================= */
  const TY = { 'kokën': ['tënde', 'tuaj'], 'shpinën': ['tënde', 'tuaj'], 'gojën': ['tënde', 'tuaj'], 'hundën': ['tënde', 'tuaj'], 'barkun': ['tënd', 'tuaj'], 'syrin': ['tënd', 'tuaj'], 'fytin': ['tënd', 'tuaj'], 'duart': ['e tua', 'tuaja'], 'këmbët': ['e tua', 'tuaja'], 'gishtat': ['e tu', 'tuaj'], 'veshët': ['e tu', 'tuaj'], 'dhëmbët': ['e tu', 'tuaj'] }; // i yti / juaji sipas gjinisë dhe numrit
  const BODYP = [['koka', 'kokën', '🙂'], ['duart', 'duart', '🙌'], ['këmbët', 'këmbët', '🦵'], ['barku', 'barkun', null], ['shpina', 'shpinën', null], ['gishtat', 'gishtat', '🖐️'],
    ['syri', 'syrin', '👁️'], ['goja', 'gojën', '👄'], ['hunda', 'hundën', '👃'], ['veshët', 'veshët', '👂'], ['dhëmbët', 'dhëmbët', '🦷'], ['fyti', 'fytin', null]];
  const PAIN = [['këmba', 'Më dhemb këmba'], ['barku', 'Më dhemb barku'], ['veshi', 'Më dhemb veshi'], ['syri', 'Më dhemb syri'], ['fyti', 'Më dhemb fyti'], ['koka', 'Më dhemb koka'], ['shpina', 'Më dhemb shpina']];

  /* ================= VEPRIMET (39 folje të librit) ================= */
  const VERBS = [['po ha', '🧒🍽️', 'Vajza po ha mollë'], ['po pi', '🧒🥛', 'Djali po pi ujë'], ['po pret', '🔪🍞', 'Mami po pret bukë'], ['po luan', '🧒🧸', 'Fëmija po luan me arushin'],
    ['po kërcen', '🤸', 'Djali po kërcen lart'], ['po lexon', '🧒📖', 'Vajza po lexon libër'], ['po lahet', '🛀', 'Arushi po lahet në vaskë'], ['po vrapon', '🏃', 'Djali po vrapon shpejt'],
    ['po pastron', '🧹', 'Babi po pastron dhomën'], ['po fshin hundën', '🤧', 'Vajza po fshin hundën'], ['po gropon', '🧒⛏️', 'Djali po gropon në rërë'], ['po përqafon', '🤗', 'Mami po përqafon fëmijën'],
    ['po qan', '😭', 'Bebja po qan fort'], ['po fle', '🛌', 'Djali po fle në shtrat'], ['po këndon', '🧒🎤', 'Vajza po këndon një këngë'], ['po bisedon', '🧒📞', 'Gjyshja po bisedon në telefon'],
    ['po puth', '😘', 'Mami po puth bebin'], ['po noton', '🏊', 'Burri po noton në pishinë'], ['po i lan dhëmbët', '🧒🪥', 'Vajza po i lan dhëmbët'], ['po gjuan topin', '🧒⚽', 'Djali po gjuan topin'],
    ['po qesh', '😂', 'Fëmija po qesh shumë'], ['po vozit biçikletën', '🚴', 'Vajza po vozit biçikletën'], ['po fryn', '🧒🎈', 'Djali po fryn tullumbacen'], ['po mban', '🧒📦', 'Babi po mban kutinë'],
    ['po ngas makinën', '🧑🚗', 'Babi po e nget makinën'], ['po vishet', '🧒👕', 'Djali po vishet'], ['po ngjitet', '🧗', 'Djali po ngjitet lart'], ['po gatuan', '👩🍲', 'Mami po gatuan supë'],
    ['po përshëndet', '👋', 'Vajza po përshëndet me dorë'], ['po rrëshqet', '⛸️', 'Fëmija po rrëshqet në akull'], ['po mbathet', '🧒👟', 'Vajza po mbath këpucët'], ['po shkruan', '✍️', 'Djali po shkruan detyrat'],
    ['po than rrobat', '👕🧺', 'Mami po than rrobat'], ['po vallëzon', '💃', 'Vajza po vallëzon'], ['po ulet', '🧒🪑', 'Djali po ulet në karrige'], ['po lëkundet', '🧒🎠', 'Vajza po lëkundet'],
    ['po pret barin', '🌱✂️', 'Gjyshi po pret barin'], ['po shtyn', '🧒🛒', 'Fëmija po shtyn karrocën'], ['po ndërton', '🧒🧱', 'Djali po ndërton një kullë']];

  /* ================= TË MENDUARIT LOGJIK (me çka…? çka bëjmë me…?) ================= */
  // sende që do të ishin edhe ato përgjigje e pranueshme: nuk dalin bashkë si zgjedhje
  const AFER = [['shtrati', 'jastëku'], ['shtrati', 'karrigia'], ['sholja', 'karrigia'], ['thika', 'gërshërët'], ['lapsi', 'ngjyrat']];
  const LOGIC = [['gota', 'gotën', '🥛', 'Me çka pimë ujë?', 'Pimë ujë'], ['lapsi', 'lapsin', '✏️', 'Me çka shkruajmë?', 'Shkruajmë'], ['makina', 'makinën', '🚗', 'Me çka udhëtojmë?', 'Udhëtojmë'],
    ['luga', 'lugën', '🥄', 'Me çka hamë supë?', 'Hamë supë'], ['mikrofoni', 'mikrofonin', '🎤', 'Me çka këndojmë fort?', 'Këndojmë'], ['thika', 'thikën', '🔪', 'Me çka presim bukën?', 'Presim'],
    ['gërshërët', 'gërshërët', '✂️', 'Me çka presim letrën?', 'Presim letër'], ['topi', 'topin', '⚽', 'Me çka luajmë futboll?', 'Luajmë'], ['pjata', 'pjatën', '🍽️', 'Ku e vendosim ushqimin?', 'Vendosim ushqimin'],
    ['çelësi', 'çelësin', '🔑', 'Me çka e hapim derën?', 'Hapim derën'], ['karrigia', 'karrigen', '🪑', 'Ku ulemi?', 'Ulemi'], ['brusha', 'brushën', '🪥', 'Me çka i lajmë dhëmbët?', 'Lajmë dhëmbët'],
    ['kapela', 'kapelën', '🧢', 'Çka vëmë në kokë kur ka diell?', 'E vëmë në kokë'], ['ngjyrat', 'ngjyrat', '🖍️', 'Me çka ngjyrosim?', 'Ngjyrosim'], ['telefoni', 'telefonin', '📱', 'Me çka flasim me gjyshen?', 'Flasim, telefonojmë'],
    ['libri', 'librin', '📕', 'Çka lexojmë?', 'Lexojmë'], ['shtrati', 'shtratin', '🛏️', 'Ku flemë?', 'Flemë'], ['sholja', 'sholjen', '🚽', 'Ku urinojmë?', 'Urinojmë, shkojmë në tualet'],
    ['sapuni', 'sapunin', '🧼', 'Me çka i lajmë duart?', 'Lajmë duart'], ['ombrella', 'ombrellën', '☂️', 'Me çka mbrohemi nga shiu?', 'Mbrohemi nga shiu'],
    ['krehëri', 'krehërin', 'kreher', 'Me çka i krehim flokët?', 'Krehim flokët'], ['goma', 'gomën', 'goma', 'Me çka e fshijmë atë që kemi shkruar?', 'Fshijmë'], ['jastëku', 'jastëkun', 'jastek', 'Ku e vëmë kokën kur flemë?', 'E vëmë kokën mbi të'], ['shamia e letrës', 'shaminë e letrës', 'shami', 'Me çka e pastrojmë hundën?', 'Pastrojmë hundën']];

  /* ================= SHKOJNË BASHKË ================= */
  const PACC = {'këpuca': 'këpucën', 'çelësi': 'çelësin', 'lapsi': 'lapsin', 'luga': 'lugën', 'topi': 'topin', 'qeni': 'qenin', 'bleta': 'bletën', 'ombrella': 'ombrellën', 'biskota': 'biskotën', 'buka': 'bukën', 'maica': 'maicën', 'peshku': 'peshkun', 'lopa': 'lopën', 'makina': 'makinën', 'letra': 'letrën', 'tigani': 'tiganin', 'furça': 'furçën', 'shtrati': 'shtratin'};
  const PAIRS = [['këpuca', '👟', 'çorapet', '🧦'], ['çelësi', '🔑', 'dera', '🚪'], ['lapsi', '✏️', 'fletorja', '📒'], ['luga', '🥄', 'supa', '🍲'], ['topi', '⚽', 'porta', '🥅'],
    ['qeni', '🐶', 'kocka', '🦴'], ['bleta', '🐝', 'mjalti', '🍯'], ['ombrella', '☂️', 'shiu', '🌧️'], ['biskota', '🍪', 'qumështi', '🥛'], ['buka', '🍞', 'djathi', '🧀'],
    ['maica', '👕', 'pantallonat', '👖'], ['peshku', '🐟', 'uji', '🌊'], ['lopa', '🐄', 'qumështi', '🥛'], ['makina', '🚗', 'benzina', '⛽'], ['letra', '✉️', 'kutia e postës', '📮'],
    ['tigani', '🍳', 'veza', '🥚'], ['furça', '🪥', 'dhëmbët', '🦷'], ['shtrati', '🛏️', 'jastëku', '😴']];

  /* ================= KONCEPTE TË REJA (plotësojnë ato në «Konceptet») ================= */
  const CONC2 = [
    { k: 'lagur', l: 2, R: ['Preke maicën e lagur!', 'Preke maicën e thatë!'], q: 'Si është maica?', a: { e: '👕', o: '💧', pos: 'wet', ph: 'maice-lagur', n: 'E lagur' }, b: { e: '👕', n: 'E thatë' }, g: 'Prek peshqirin pas larjes: i lagur apo i thatë?' },
    { k: 'trashe', l: 3, R: ['Preke vijën e trashë!', 'Preke vijën e hollë!'], q: 'Si është vija?', a: { bar: 22, n: 'E trashë' }, b: { bar: 4, n: 'E hollë' }, g: 'Trego një libër të trashë dhe një të hollë.' },
    { k: 'ndezur', l: 2, R: ['Preke llambën e ndezur!', 'Preke llambën e fikur!'], q: 'Si është llamba?', a: { e: '💡', n: 'E ndezur' }, b: { e: '💡', off: true, ph: 'llambe-fikur', n: 'E fikur' }, g: 'Ndize dritën… tani fike.' },
    { k: 'ngrire', l: 3, R: ['Preke ujin e ngrirë!', 'Preke ujin e shkrirë!'], q: 'Si është uji?', a: { e: '🧊', n: 'I ngrirë' }, b: { e: '💧', n: 'I shkrirë' }, g: 'Çka ndodh me akullin kur e lëmë në diell?' },
    { k: 'forte', l: 3, R: ['Preke atë që është e fortë!', 'Preke atë që është e butë!'], q: 'Si është, e fortë apo e butë?', a: { e: '🪨', n: 'I fortë' }, b: { e: '🧸', n: 'I butë' }, g: 'Trego diçka të butë në shtëpi.' },
    { k: 'semafori', l: 2, R: ['Preke dritën kur ndalemi!', 'Preke dritën kur ecim!'], q: 'Çka bëjmë kur është kjo dritë?', a: { dot: '#D93A32', n: 'Ndalemi' }, b: { dot: '#2E9E48', n: 'Ecim' }, g: 'Kur kalojmë rrugën, në cilën dritë ecim?' },
    { k: 'para', l: 3, R: ['Preke topin para kutisë!', 'Preke topin mbrapa kutisë!'], q: 'Ku është topi?', a: { e: '📦', o: '⚽', pos: 'front', ph: 'top-para', n: 'Para kutisë' }, b: { e: '📦', o: '⚽', pos: 'behind', ph: 'top-mbrapa', n: 'Mbrapa kutisë' }, g: 'Qëndro para meje… tani mbrapa meje.' },
    { k: 'larte', l: 2, R: ['Preke tullumbacen lart!', 'Preke tullumbacen poshtë!'], q: 'Ku është tullumbacja?', a: { e: '🎈', pos2: 'up', ph: 'balon-lart', n: 'Lart' }, b: { e: '🎈', pos2: 'down', ph: 'balon-poshte', n: 'Poshtë' }, g: 'Ngriti duart lart… tani poshtë.' },
    { k: 'majtas', l: 3, from: 'b3', R: ['Preke topin majtas kutisë!', 'Preke topin djathtas kutisë!'], q: 'Ku është topi, majtas apo djathtas kutisë?', a: { e: '📦', o: '⚽', pos: 'left', ph: 'top-majtas', n: 'Majtas' }, b: { e: '📦', o: '⚽', pos: 'right', ph: 'top-djathtas', n: 'Djathtas' }, g: 'Ngrije dorën e djathtë… tani të majtën.' },
    { k: 'ketu', l: 3, R: null, q: null, g: 'Vendose topin këtu (pranë teje)… tani atje (larg).' }
  ];

  /* ================= PO / JO dhe «Nuk e di» ================= */
  const YESNO = [['🍎', 'mollë'], ['🍌', 'banane'], ['🐶', 'qen'], ['🐱', 'mace'], ['🚗', 'makinë'], ['⚽', 'top'], ['🥛', 'qumësht'], ['👟', 'këpucë'], ['📕', 'libër'], ['🍞', 'bukë'], ['🐮', 'lopë'], ['🧢', 'kapelë']];
  const UNKNOWN = [['🪗', 'fizarmonika'], ['🦫', 'kastori'], ['🧯', 'fikësja e zjarrit'], ['🦥', 'përtaci'], ['🦬', 'bizoni'], ['🧮', 'numëratorja']];

  /* ================= KLASIFIKIMI ================= */
  const SORTS = {
    fruta: { n: 'Fruta – perime – ëmbëlsira', bins: [['Fruta', '🍎', ['🍌', '🍐', '🍇', '🍊', '🍓', '🍒', '🍉']], ['Perime', '🥕', ['🥒', '🍅', '🥔', '🧅', '🌽', '🥦', '🫑']], ['Ëmbëlsira', '🍰', ['🍫', '🍪', '🍩', '🍭', '🧁']]] },
    kafshe: { n: 'Kafshët shtëpiake – të egra – në ujë', bins: [['Shtëpiake', '🏠', ['🐶', '🐱', '🐮', '🐔', '🐑', '🐴', '🐷', '🐰']], ['Të egra', '🌳', ['🦁', '🐯', '🐻', '🐺', '🦊', '🐘', '🦒', '🐍']], ['Në ujë', '🌊', ['🐟', '🐬', '🐙', '🦀', '🐳', '🦈']]] },
    madhe: { n: 'Kafshët e vogla – të mëdha', bins: [['Të vogla', '🐭', ['🐜', '🐝', '🐞', '🐛', '🐤', '🐸', '🦋']], ['Të mëdha', '🐘', ['🦒', '🐋', '🦏', '🐫', '🐻', '🐴', '🦛']]] },
    shije: { n: 'Ushqimet e ëmbla – të tharta – të kripura', bins: [['Të ëmbla', '😋', ['🍰', '🍬', '🍫', '🍯', '🍩', '🍪', '🍭', '🍦']], ['Të tharta', '😖', ['🍋', '🍋', '🥒', '🍋']], ['Të kripura', '🧂', ['🥨', '🍟', '🧀', '🥜']]] },
    temp: { n: 'Të nxehta – të ftohta', bins: [['Të nxehta', '🔥', ['☕', '🍲', '🍕', '🫖']], ['Të ftohta', '❄️', ['🍦', '🧊', '🥤', '⛄']]] },
    rroba: { n: 'Rrobat për të ftohtë – për të nxehtë – për shi', bins: [['Kur bën ftohtë', '⛄', ['🧥', '🧣', '🧤', '🥾']], ['Kur bën nxehtë', '☀️', ['🩳', '🩴', '🧢']], ['Kur bie shi', '🌧️', ['☂️', '🌂', '👢']]] },
    kat: { n: 'Kategoritë (2–5 kuti)', bins: [['Ushqime', '🍎', ['🍞', '🧀', '🥕', '🍌']], ['Veshje', '👕', ['👖', '🧦', '👟', '🧥']], ['Kafshë', '🐶', ['🐱', '🐮', '🐑', '🐔']], ['Automjete', '🚗', ['🚌', '🚲', '✈️', '🚂']], ['Sende të shtëpisë', '🏠', ['🛏️', '🪑', '🛋️', '🚪', '🧼']]] },
    ngjyra: { n: 'Me ngjyra', colors: [['E kuqe', '#D93A32'], ['E kaltër', '#2F6FD0'], ['E gjelbër', '#2E9E48'], ['E verdhë', '#F2C21B'], ['E zezë', '#222222']] }
  };
  const sortItems = (key, lvl, n) => {
    const s = SORTS[key];
    if (s.colors) { const bins = s.colors.slice(0, 1 + Math.min(4, lvl + 1)); return Array.from({ length: n }, () => { const b = take(bins, 1)[0]; return { kind: 'pick', p: 'Në cilën kuti shkon kjo ngjyrë?', o: bins.map((x) => ({ sw: x[1], cap: x[0] })), ans: bins.indexOf(b), show: { blob: b[1] }, t: b[0].toLowerCase(), noShuffle: true }; }); }
    const bins = s.bins.slice(0, key === 'kat' ? 1 + Math.min(4, lvl + 1) : 3);
    return Array.from({ length: n }, () => { const b = take(bins, 1)[0]; const e = take(b[2], 1)[0]; return { kind: 'pick', p: 'Ku shkon kjo?', o: bins.map((x) => V(x[1], x[0])), ans: bins.indexOf(b), show: V(e), t: b[0].toLowerCase(), noShuffle: true }; });
  };

  /* ================= CILI NUK SHKON? (çka nuk është) ================= */
  const GROUPS = [['kafshë', ['🐶', '🐱', '🐮', '🐑', '🐔', '🐴', '🐷']], ['fruta', ['🍎', '🍌', '🍐', '🍇', '🍊', '🍓']], ['automjete', ['🚗', '🚌', '🚲', '✈️', '🚂', '🚑']],
    ['veshje', ['👕', '👖', '🧦', '👟', '🧥', '🧢']], ['sende të kuzhinës', ['🥄', '🍽️', '🍳', '🔪', '🥛']], ['lodra', ['⚽', '🧸', '🪀', '🪁', '🧩']]];

  /* ================= THUAJ DIÇKA QË… ================= */
  const ATTR = [['është e verdhë', ['🍌', '🍋', '🧀', '🐤'], ['🍎', '🐸', '🚗', '🍇']], ['është e rrumbullakët', ['⚽', '🍊', '🌕', '🍪'], ['📕', '🔑', '✏️', '🪑']],
    ['është më e vogël se ti', ['🐭', '🐜', '🐞', '🍓'], ['🐘', '🏠', '🚌', '🦒']], ['ka erë të mirë', ['🌸', '🌹', '🧼', '🍓'], ['🗑️', '🪨', '🔑', '🧱']], ['ka erë të keqe', ['🗑️', '💩', '🧦', '🦨'], ['🌸', '🍰', '🧼', '🍓']],
    ['është e butë', ['🧸', '☁️', '🐑', '🛏️'], ['🪨', '🔑', '🧱', '🔨']], ['është e fortë', ['🪨', '🧱', '🔨', '🔑'], ['🧸', '☁️', '🐑', '🧽']], ['është e lehtë', ['🪶', '🎈', '🍃', '✉️'], ['🐘', '🚌', '🚚', '🪨']],
    ['është e rëndë', ['🐘', '🚚', '🚌', '🪨'], ['🪶', '🎈', '🍃', '✉️']], ['të bën të lumtur', ['🎁', '🎂', '🍦', '🎈'], ['🧦', '🔨', '🗑️']], ['është e gjatë', ['🦒', '🐍', '🚂', '🌳'], ['🐭', '🐞', '🍓', '🥚']],
    ['është e madhe', ['🐘', '🏠', '🚌', '🐋'], ['🐜', '🐞', '🍒', '🔑']], ['është e vogël', ['🐜', '🐞', '🍒', '🔑'], ['🐘', '🏠', '🚌', '🐋']], ['është e ftohtë', ['🧊', '🍦', '⛄', '❄️'], ['☕', '🔥', '🌞', '🍲']],
    ['është e nxehtë', ['☕', '🔥', '🌞', '🍲'], ['🧊', '🍦', '⛄', '❄️']], ['është e ëmbël', ['🍰', '🍬', '🍫', '🍯'], ['🍋', '🧂', '🥒', '🧄']], ['është e thartë', ['🍋'], ['🍰', '🍬', '🍫', '🍯']],
    ['e ngasim', ['🚗', '🚲', '🛴', '🚌'], ['🍎', '🛏️', '🐱', '📕']], ['e veshim', ['👕', '🧥', '👖', '👗'], ['🍎', '🚗', '⚽', '🥄']], ['e mbathim', ['👟', '🥾', '👠', '🩴'], ['🧢', '👕', '🧤', '🍎']],
    ['fluturon', ['🐦', '✈️', '🦋', '🐝'], ['🐶', '🚗', '🐟', '🐢']], ['jeton në ujë', ['🐟', '🐙', '🐬', '🦀'], ['🐶', '🐦', '🐱', '🐴']], ['ka dy rrota', ['🚲', '🛵', '🛴'], ['🚗', '🚌', '🚚', '🚑']],
    ['ka katër rrota', ['🚗', '🚌', '🚚', '🚑'], ['🚲', '🛵', '🛴']], ['fillon me shkronjën A', ['🐻 ariu', '🍍 ananasi', '✈️ aeroplani'], ['🐶 qeni', '🍎 molla', '🚗 makina']],
    ['është e shkurtër', ['laps-shkurter'], ['laps-gjate', '🐍'], 'lapsi i vogël, bishti i lepurit'], ['është e pastër', ['👕'], ['maice-ndotur', '🗑️'], 'maica e larë, duart pas larjes'],
    ['të bën të mërzitur', null, null, 'kur prishet lodra'], ['të pëlqen', null, null, 'akullorja, topi, përralla'], ['nuk të pëlqen', null, null, 'zhurma, një ushqim']];

  /* ================= VENDET ================= */
  const PLACES = [['deti', 'detin', '🏖️', 'Notojmë dhe luajmë me rërë', 'në det'], ['marketi', 'marketin', '🛒', 'Blejmë ushqim', 'në market'], ['spitali', 'spitalin', '🏥', 'Na shërojnë kur jemi sëmurë', 'në spital'],
    ['furra e bukës', 'furrën e bukës', '🥖', 'Blejmë bukë', 'në furrën e bukës'], ['shkolla', 'shkollën', '🏫', 'Mësojmë', 'në shkollë'], ['parku', 'parkun', '🏞️', 'Luajmë dhe shëtisim', 'në park'], ['pishina', 'pishinën', '🏊', 'Notojmë', 'në pishinë'],
    ['stacioni i autobusit', 'stacionin e autobusit', '🚏', 'Presim autobusin', 'në stacionin e autobusit'], ['pompa e benzinës', 'pompën e benzinës', '⛽', 'Mbushim makinën me benzinë', 'në pompën e benzinës'], ['restoranti', 'restorantin', '🍽️', 'Hamë', 'në restorant'],
    ['aeroporti', 'aeroportin', '🛫', 'Hipim në aeroplan', 'në aeroport'], ['fusha e futbollit', 'fushën e futbollit', '🏟️', 'Luajmë futboll', 'në fushën e futbollit'], ['kinemaja', 'kinemanë', '🎬', 'Shikojmë filma', 'në kinema'],
    ['kopshti zoologjik', 'kopshtin zoologjik', '🦁', 'Shikojmë kafshët', 'në kopshtin zoologjik'], ['libraria', 'librarinë', '📚', 'Blejmë libra', 'në librari']];
  const DO3 = ['në park', 'në ditëlindje', 'në kuzhinë', 'në det', 'në banjo', 'në shkollë', 'në dhomën e gjumit', 'në dimër', 'në restorant', 'te daja (te të afërmit)', 'në sallon'];

  /* ================= PYETJET KUSH? KU? ÇKA? (pyetje bazike pa karta) ================= */
  const PEOPLE = { Diellza: '👧', Arti: '👦', Gjyshja: '👵', Fëmijët: '👧👦', Rita: '👧', Lisi: '👦', Ari: '👨', Jeta: '👩', Dea: '👧', Vëllai: '👦', Mami: '👩', Elena: '👧', Mali: '👦', 'Era dhe Rejhanja': '👧👧', Miri: '👦' };
  const PLACE_E = { 'në market': '🛒', 'në banjo': '🛁', 'në sallon': '🛋️', 'në pishinë': '🏊', 'në park': '🏞️', 'në mishtore': '🥩', 'në farmaci': '💊', 'në shkollë': '🏫', 'në kuzhinë': '🍳', 'në furrë': '🥖', 'në dhomën e gjumit': '🛏️', 'në kinema': '🎬', 'në librari': '📚' };
  const SCENES = [
    ['Diellza po blen çokollatë në market.', 'Diellza', 'në market', ['Çka po blen Diellza?', '🍫', 'Çokollatë'], 'Kush po blen çokollatë?', 'Ku po blen Diellza çokollatë?'],
    ['Arti po pastrohet në banjo.', 'Arti', 'në banjo', ['Çka po bën Arti?', '🧼', 'Po pastrohet'], 'Kush po pastrohet?', 'Ku po pastrohet Arti?'],
    ['Gjyshja po shikon televizor në sallon.', 'Gjyshja', 'në sallon', ['Çka po shikon gjyshja?', '📺', 'Televizor'], 'Kush po shikon televizor?', 'Ku po shikon gjyshja televizor?'],
    ['Fëmijët po notojnë në pishinë.', 'Fëmijët', 'në pishinë', ['Çka po bëjnë fëmijët?', '🏊', 'Po notojnë'], 'Kush po noton?', 'Ku po notojnë fëmijët?'],
    ['Rita po lan duart në banjo.', 'Rita', 'në banjo', ['Çka po lan Rita?', '🙌', 'Duart'], 'Kush po lan duart?', 'Ku po lan Rita duart?'],
    ['Lisi po luan me top në park.', 'Lisi', 'në park', ['Me çka po luan Lisi?', '⚽', 'Me top'], 'Kush po luan në park?', 'Ku po luan Lisi?'],
    ['Ari ka blerë mish në mishtore.', 'Ari', 'në mishtore', ['Çka ka blerë Ari?', '🥩', 'Mish'], 'Kush ka blerë mish?', 'Ku ka blerë Ari mish?'],
    ['Jeta po blen ilaçe në farmaci.', 'Jeta', 'në farmaci', ['Çka po blen Jeta?', '💊', 'Ilaçe'], 'Kush po blen ilaçe?', 'Ku po blen Jeta ilaçe?'],
    ['Dea po mëson në shkollë.', 'Dea', 'në shkollë', ['Çka po bën Dea?', '📖', 'Po mëson'], 'Kush po mëson?', 'Ku po mëson Dea?'],
    ['Vëllai po përgatit ushqim në kuzhinë.', 'Vëllai', 'në kuzhinë', ['Çka po përgatit vëllai?', '🍳', 'Ushqim'], 'Kush po përgatit ushqim?', 'Ku po përgatit vëllai ushqim?'],
    ['Mami po blen bukë në furrë.', 'Mami', 'në furrë', ['Çka po blen mami?', '🍞', 'Bukë'], 'Kush po blen bukë?', 'Ku po blen mami bukë?'],
    ['Elena po bën detyrat në dhomën e gjumit.', 'Elena', 'në dhomën e gjumit', ['Çka po bën Elena?', '📝', 'Detyrat'], 'Kush po bën detyrat?', 'Ku po bën Elena detyrat?'],
    ['Mali po shkon në tualet në banjo.', 'Mali', 'në banjo', ['Çka po bën Mali?', '🚽', 'Po shkon në tualet'], 'Kush po shkon në tualet?', 'Ku po shkon Mali në tualet?'],
    ['Era dhe Rejhanja po shikojnë film në kinema.', 'Era dhe Rejhanja', 'në kinema', ['Çka po shikojnë Era dhe Rejhanja?', '🎬', 'Film'], 'Kush po shikon film?', 'Ku po shikojnë film?'],
    ['Miri po merr libra në librari.', 'Miri', 'në librari', ['Çka po merr Miri?', '📚', 'Libra'], 'Kush po merr libra?', 'Ku po merr Miri libra?']];
  // PSE? dhe KUR? me figura: [pyetja, përgjigjja e saktë, dy të tjerat]
  const PSE = [['Pse e hapim ombrellën?', ['🌧️', 'Bie shi'], ['🌞', 'Ka diell'], ['🌙', 'Është natë']], ['Pse i veshim dorezat?', ['❄️', 'Bën ftohtë'], ['🌞', 'Bën nxehtë'], ['🎂', 'Është ditëlindje']],
    ['Pse i vëmë syzet e diellit?', ['🌞', 'Ka diell'], ['🌧️', 'Bie shi'], ['🌙', 'Është natë']], ['Pse e ndezim dritën?', ['🌙', 'Është errësirë'], ['🌞', 'Është ditë'], ['🍎', 'Kemi një mollë']],
    ['Pse shkojmë te mjeku?', ['🤕', 'Na dhemb diçka'], ['🎁', 'Kemi një dhuratë'], ['⚽', 'Duam të luajmë']], ['Pse shkojmë në market?', ['🍞', 'Duam të blejmë bukë'], ['😴', 'Duam të flemë'], ['🪥', 'Duam t’i lajmë dhëmbët']],
    ['Pse i lajmë dhëmbët?', ['🦷', 'Që të jenë të pastër'], ['⚽', 'Që të luajmë futboll'], ['🛏️', 'Që të flemë']], ['Pse e lajmë maicën?', ['maice-ndotur', 'Është e ndotur'], ['🌧️', 'Bie shi'], ['🎂', 'Është ditëlindje']],
    ['Pse u gëzua Era?', ['🎁', 'Mori një dhuratë'], ['🤕', 'I dhemb koka'], ['🌧️', 'Bie shi']], ['Pse po fle Arti?', ['😴', 'Është i lodhur'], ['🍎', 'Ka uri'], ['⚽', 'Do të luajë']]];
  const KUR = [['Kur flemë?', ['🌙', 'Natën'], ['🌞', 'Ditën'], ['🍎', 'Kur hamë mollë']], ['Kur zgjohemi?', ['⏰', 'Në mëngjes'], ['🌙', 'Natën'], ['🎂', 'Për ditëlindje']],
    ['Kur e hapim ombrellën?', ['🌧️', 'Kur bie shi'], ['🌞', 'Kur ka diell'], ['🛏️', 'Kur flemë']], ['Kur bëjmë njeri bore?', ['❄️', 'Kur bie borë'], ['🌧️', 'Kur bie shi'], ['🌞', 'Kur bën nxehtë']],
    ['Kur i shohim yjet?', ['🌙', 'Natën'], ['🌞', 'Ditën'], ['🍽️', 'Kur hamë']], ['Kur notojmë në det?', ['🌞', 'Kur bën nxehtë'], ['❄️', 'Kur bie borë'], ['🌙', 'Natën']],
    ['Kur e hamë tortën?', ['🎂', 'Për ditëlindje'], ['🤕', 'Kur na dhemb koka'], ['🪥', 'Kur i lajmë dhëmbët']], ['Kur shkojmë te mjeku?', ['🤕', 'Kur jemi të sëmurë'], ['⚽', 'Kur luajmë'], ['🎁', 'Kur marrim dhuratë']],
    ['Kur i lajmë duart?', ['🍽️', 'Para se të hamë'], ['😴', 'Kur jemi në gjumë'], ['🌧️', 'Kur bie shi']], ['Kur del ylberi?', ['🌧️', 'Pas shiut'], ['🌙', 'Natën'], ['❄️', 'Kur bie borë']]];
  const kartat = (L) => L.map(([q, ok, a, b]) => pick(q, V(ok[0], ok[1]), [V(a[0], a[1]), V(b[0], b[1])], { t: q }));
  const THEMES = { 'Mëngjesi': ['Ku e ha mëngjesin?', 'Pse e hamë mëngjesin?', 'Çka ha për mëngjes?', 'Kush e përgatit mëngjesin?', 'Kur e ha mëngjesin?'],
    'Te logopedi / qendra': ['Kur shkojmë te logopedi?', 'Pse shkojmë atje?', 'Çka bëjmë atje?', 'Me kë vjen?', 'Ku ndodhet?'],
    'Shkolla / kopshti': ['Ku shkon në shkollë?', 'Pse shkon në shkollë?', 'Çka bën në shkollë?', 'Me kë shkon?', 'Kur shkon?'],
    'Te daja': ['Kur shkon te daja?', 'Pse shkon te daja?', 'Çka bën te daja?', 'Me kë shkon?', 'Ku jeton daja?'],
    'Pastrimi': ['Ku pastrohesh?', 'Pse pastrohesh?', 'Kush të pastron?', 'Kur pastrohesh?', 'Çka pastron?'],
    'Dimri': ['Çka veshim në dimër?', 'Pse është ftohtë?', 'Me çka rrëshqasim?', 'Kur bie borë?', 'Çka bie në dimër?'] };
  // fëmija bën pyetjen: [çka thotë prindi, pyetja që pritet nga fëmija]
  const ASKS = [['Unë kam ngrënë shumë ushqim.', 'Çka ke ngrënë?'], ['Kam ngrënë në shtëpi.', 'Ku ke ngrënë? / Kush ta ka përgatitur?'], ['Unë kam shkuar në park.', 'Me kë ke shkuar?'], ['Jemi shkuar sot.', 'Çka keni bërë atje?'],
    ['Unë kam qenë në det.', 'Kur ke qenë?'], ['Në verë.', 'Me kë ke qenë?'], ['Kam marrë një dhuratë.', 'Çfarë dhurate?'], ['Një fustan.', 'Kush ta ka blerë?'], ['Dje kam parë një film.', 'Cilin film e ke parë?'], ['E kam parë me motrën.', 'A të ka pëlqyer?']];

  /* ================= RRETH MEJE (info personale, pyetje të thjeshta, fjali shoqërore) ================= */
  const INFO = ['Si e ke emrin?', 'Si e ke mbiemrin?', 'Sa vjeç je?', 'Si e ka emrin mami?', 'Si e ka emrin babi?', 'Si i kanë emrat motrat?', 'Si i kanë emrat vëllezërit?', 'Si i kanë emrat gjyshërit?', 'Në cilin qytet jeton?', 'Në cilën shkollë / kopsht shkon?', 'Si e ka emrin mësuesja?', 'Kur e ke ditëlindjen?', 'Cili është numri i telefonit të mamit?', 'Në cilin shtet jeton?'];
  const SIMPLE = ['Nga ke ardhur?', 'Çka po bën?', 'Çka e ke… (vëllain)?', 'Çka e ke… (motrën)?', 'Çfarë ngjyre i ke sytë?', 'Cili ushqim të pëlqen?', 'Cila pije të pëlqen?', 'Me kë ke ardhur?', 'Çka bën në mëngjes?', 'Çka ke në çantë?',
    'Çka ke bërë në shkollë?', 'Si e ka emrin shoku?', 'Me çka shkon në shkollë?', 'Me kë jeton?', 'Çka punon babi?', 'Çka punon mami?', 'Me kë po punon?', 'Cila këngë të pëlqen?', 'Cili film të pëlqen?', 'Në cilën klasë je?',
    'Me çka të pëlqen të luash?', 'Çka ke veshur?', 'Çka e ke… mamin?', 'Çka e ke… babin?', 'Cila kafshë të pëlqen?', 'Cila ngjyrë të pëlqen?', 'Si je?'];
  const SOCIAL = ['Unë e kam emrin …', 'Unë e kam mbiemrin …', 'Unë jam … vjeç', 'Unë jetoj në …', 'Mami im e ka emrin …', 'Babi im e ka emrin …', 'Mua më pëlqen ngjyra …', 'Kafsha ime e preferuar është …', 'Unë luaj me …', 'Ushqimi im i preferuar është …',
    'Unë kam veshur …', 'Unë jam i vogël / e vogël', 'Vëllai im quhet …', 'Motra ime quhet …', 'Unë shkoj në … (kopsht, shkollë)', 'Unë jam vajzë / djalë', 'Mësuesja ime quhet …', 'Unë i kam sytë …', 'Babi im është … (p.sh. mjek)', 'Mami im është …'];
  const PAST = ['Ku ke qenë?', 'Çka ke bërë?', 'Kë e ke parë?'];

  /* ================= TREGIMET (3 dhe 4 pjesë) ================= */
  const STORIES3 = [['Veza çelet', [['🥚', 'Veza'], ['🐣', 'Del zogu'], ['🐥', 'Zogu i vogël']]], ['Lulja rritet', [['🌱', 'Mbjellim farën'], ['🌿', 'Del bima'], ['🌻', 'Çel lulja']]],
    ['Bie shi', [['☁️', 'Vijnë retë'], ['🌧️', 'Bie shi'], ['🌈', 'Del ylberi']]], ['Mëngjesi', [['🛌', 'Fle'], ['⏰', 'Zgjohet'], ['🥣', 'Ha mëngjes']]],
    ['Akullorja', [['🍦', 'Blen akullore'], ['☀️', 'Dielli e nxeh'], ['💧', 'Akullorja shkrihet']]], ['Dhurata', [['🎁', 'Merr dhuratë'], ['✂️', 'E hap'], ['🧸', 'Luan me arushin']]],
    ['Kulla', [['blocks', 'Merr kubet'], ['🏗️', 'Ndërton kullën'], ['🧱💥', 'Kulla bie']]], ['Tullumbacja', [['🧒🎈', 'Fryn tullumbacen'], ['🎈', 'Bëhet e madhe'], ['🎈💥', 'Plas']]]];
  const STORIES4 = [['Pula', [['🥚', 'Veza'], ['🐣', 'Çelet'], ['🐥', 'Zogu i vogël'], ['🐔', 'Bëhet pulë']]], ['Molla', [['🌱', 'Mbjellim'], ['🌳', 'Rritet pema'], ['🍎', 'Del molla'], ['😋', 'E hamë']]],
    ['Për në kopsht', [['⏰', 'Zgjohet'], ['🪥', 'Lan dhëmbët'], ['👕', 'Vishet'], ['🏫', 'Shkon në kopsht']]], ['Bora', [['🌨️', 'Bie borë'], ['🧤', 'Vesh dorezat'], ['⛄', 'Bën njeri bore'], ['☀️', 'Bora shkrihet']]],
    ['Byreku', [['🛒', 'Blen në market'], ['🥣', 'Përzien'], ['🔥', 'E pjek'], ['🍽️', 'E hamë']]], ['Gjumi', [['🛁', 'Lahet'], ['🪥', 'Lan dhëmbët'], ['📖', 'Lexon përrallë'], ['😴', 'Fle']]]];
  // tregime të komplikuara: 5 pjesë
  const STORIES5 = [['Shiu në park', [['☁️', 'Vijnë retë'], ['🌧️', 'Bie shi'], ['☂️', 'Hapin ombrellën'], ['🌞', 'Del dielli'], ['⚽', 'Luajnë me top']]], ['Supa', [['🛒', 'Blejnë perime'], ['🥕', 'I lajnë perimet'], ['👩🍲', 'Mami gatuan'], ['🍲', 'Supa është gati'], ['🥄', 'E hanë me lugë']]],
    ['Dita e Erës', [['⏰', 'Zgjohet'], ['🪥', 'Lan dhëmbët'], ['👕', 'Vishet'], ['🏫', 'Shkon në shkollë'], ['🛌', 'Fle në mbrëmje']]], ['Qumështi', [['🐄', 'Lopa ha bar'], ['🥛', 'Jep qumësht'], ['🛒', 'E blejmë në market'], ['🥣', 'E hedhim në tas'], ['😋', 'E hamë me shije']]]];
  // Aktivitetet e përditshme hap pas hapi
  const ACTIVITIES = [['Larja e duarve', [['🚰', 'Hap ujin'], ['🧼', 'Merr sapun'], ['🧼🙌', 'Fërkon duart'], ['💧', 'Shpëlan'], ['towel', 'Thahet']]],
    ['Larja e dhëmbëve', [['🪥', 'Merr furçën'], ['paste', 'Vë pastë'], ['🧒🪥', 'Lan dhëmbët'], ['🚰', 'Shpëlan gojën']]],
    ['Shkuarja në tualet', [['🚽', 'Ulet në tualet'], ['paper', 'Pastrohet me letër'], ['🚿', 'Lëshon ujin'], ['🧼', 'Lan duart']]],
    ['Veshja', [['👕', 'Vesh maicën'], ['👖', 'Vesh pantallonat'], ['🧦', 'Mbath çorapet'], ['👟', 'Mbath këpucët']]],
    ['Sanduiçi', [['🍞', 'Merr bukën'], ['🧈', 'Lyen gjalpë'], ['🧀', 'Vë djathë'], ['🥪', 'E mbyll dhe e ha']]]];

  /* ================= ASOCIACIONET, 3 FJALË, PËRSHKRIMI, NJËJTË/NDRYSHE ================= */
  const ASSOC = [['akullore', '🍦'], ['libri', '📕'], ['maica', '👕'], ['çorapet', '🧦'], ['karrigia', '🪑'], ['topi', '⚽'], ['molla', '🍎'], ['çokollata', '🍫'], ['luga', '🥄'], ['lopa', '🐮'], ['lapsi', '✏️'],
    ['telefoni', '📱'], ['tavolina', '🪑'], ['çanta', '🎒'], ['qeni', '🐶'], ['mjeku', '🧑‍⚕️'], ['ora', '⏰'], ['syzet', '👓'], ['makina', '🚗'], ['aeroplani', '✈️'], ['treni', '🚂']];
  const THREE = [['kafshë që jetojnë në ujë', '🐟 🐬 🐙'], ['insekte', '🐝 🐜 🦋'], ['kafshë të vogla', '🐭 🐰 🐤'], ['emra djemsh', 'Arti, Lisi, Miri'], ['emra vajzash', 'Era, Dea, Rita'], ['ushqime të shëndetshme', '🍎 🥕 🥦'],
    ['ushqime jo të shëndetshme', '🍭 🍟 🍩'], ['rroba të dimrit', '🧥 🧣 🧤'], ['rroba të verës', '🩳 👕 🩴'], ['gjëra që i mbathim', '👟 🧦 🥾'], ['gjëra që i veshin djemtë dhe vajzat', '👕 👖 🧥'], ['gjëra që i pimë', '🥛 💧 🥤'],
    ['gjëra që i hamë', '🍞 🍎 🧀'], ['qytete', 'Prishtina, Prizreni, Peja'], ['shtete', 'Kosova, Shqipëria, Gjermania'], ['gjëra me ngjyrë të kuqe', '🍎 🍓 🍅'], ['gjëra që i kanë njerëzit dhe kafshët', 'sy, veshë, gojë'],
    ['gjëra që të kujtojnë Vitin e Ri', '🎄 🎆 🎁'], ['anëtarë të familjes', 'mami, babi, vëllai'], ['fruta', '🍎 🍌 🍇']];
  const SAME = [['limoni', '🍋', 'bananja', '🍌', 'Janë të verdhë, janë fruta'], ['makina', '🚗', 'biçikleta', '🚲', 'Kanë rrota, i ngasim'], ['zogu', '🐦', 'aeroplani', '✈️', 'Fluturojnë, kanë krahë'],
    ['çorapet', '🧦', 'maica', '👕', 'I veshim, janë rroba'], ['goma', '📝', 'lapsi', '✏️', 'I përdorim për të shkruar, në shkollë']];
  const DIFF = [['qeni', '🐶', 'ujku', '🐺'], ['peshku', '🐟', 'balena', '🐋'], ['bananja', '🍌', 'limoni', '🍋'], ['tavolina', '🪑', 'karrigia', '🪑'], ['maica', '👕', 'jakna', '🧥'],
    ['piruni', '🍴', 'luga', '🥄'], ['ujku', '🐺', 'ariu', '🐻'], ['ngjyra', '🖍️', 'lapsi', '✏️'], ['qershia', '🍒', 'molla', '🍎'], ['thika', '🔪', 'gërshërët', '✂️'],
    ['çorapet', '🧦', 'patikat', '👟'], ['mandarina', '🍊', 'domatja', '🍅'], ['gota', '🥛', 'shishja', '🍼'], ['mami', '👩', 'babi', '👨'], ['biçikleta', '🚲', 'makina', '🚗'],
    ['peshku', '🐟', 'elefanti', '🐘'], ['telefoni', '📱', 'aparati fotografik', '📷'], ['dita', '🌞', 'nata', '🌙'], ['lëngu', '🥤', 'uji', '💧'], ['qumështi', '🥛', 'molla', '🍎'],
    ['dhia', '🐐', 'bleta', '🐝'], ['torta', '🎂', 'akullorja', '🍦'], ['shamia e letrës', 'shami', 'peshqiri', 'towel']];
  const PAMJET = [['kuzhina', 'dhoma-kuzhina', '🍳', 'dollapi, shporeti, lavamani'], ['salloni', 'dhoma-salloni', '🛋️', 'divani, tavolina, dritarja'], ['banjoja', 'dhoma-banjo', '🛁', 'lavamani, pasqyra, peshqiri'], ['parku', 'park', '🏞️', 'pemët, bari, rruga'],
    ['marketi', 'market', '🛒', 'raftet, ushqimet, rruga në mes'], ['plazhi', 'plazh', '🏖️', 'deti, rëra, qielli'], ['stadiumi', 'stadium', '🏟️', 'bari, porta, vendet për njerëz'], ['dita me borë', 'bore', '🌨️', 'pemët, bora, qielli']];
  const DESCRIBE = [['molla', '🍎', 'mollën'], ['topi', '⚽', 'topin'], ['qeni', '🐶', 'qenin'], ['makina', '🚗', 'makinën'], ['luga', '🥄', 'lugën'], ['libri', '📕', 'librin'], ['kapela', '🧢', 'kapelën'], ['bananja', '🍌', 'bananen'], ['macja', '🐱', 'macen'], ['ombrella', '☂️', 'ombrellën'], ['akullorja', '🍦', 'akulloren'], ['shtrati', '🛏️', 'shtratin']];
  const FAMILY = ['mamin', 'babin', 'vëllain ose motrën', 'gjyshen', 'gjyshin', 'shokun ose shoqen'];

  /* ================= PËREMRAT ================= */
  const PRON_ACTS = [['po fle', '😴'], ['po ha', '🍽️'], ['po vrapon', '🏃'], ['po qesh', '😂'], ['po qan', '😢'], ['po lexon', '📖']];
  const POSS = ['Ku është hunda jote?', 'Ku është hunda ime?', 'Trego këpucën tënde.', 'Trego këpucën time.', 'Kujt është ky libër? (i imi / i yti)', 'Trego çantën e tij (të vëllait/babit).', 'Trego dorën e saj (të mamit).', 'Ku janë lodrat tona?', 'Ku është shtëpia jonë?', 'Trego karriget tuaja.', 'Trego çantat e tyre (të fëmijëve të tjerë).'];
  const VETOR = [['Kush po kërcen?', 'Kërcen fëmija. Pritet: «Unë».'], ['Kush po duartroket?', 'Duartrokitni ju. Pritet: «Ti».'], ['Kush po rri ulur?', 'Rrini ulur të dy bashkë. Pritet: «Ne».'], ['Kush po ha?', 'Hani ju dhe dikush tjetër, jo fëmija. Pritet: «Ju».'],
    ['Kush e ka topin?', 'Topin e mban fëmija. Pritet: «Unë».'], ['Kush e ka librin?', 'Librin e mbani ju. Pritet: «Ti».'], ['Kush po luan?', 'Luani të dy bashkë. Pritet: «Ne».'], ['Kush po shkon te dera?', 'Shkoni ju dhe dikush tjetër. Pritet: «Ju».']];

  /* ================= KËRKESAT, MESAZHET, FJALËT FUNKSIONALE ================= */
  const REQ = [['Ma jep', 'Zgjatni dorën pa thënë se çka. A ju jep diçka?'], ['Ma jep topin', 'Me objekt të caktuar, në tavolinë para tij.'], ['Merre', 'Tregoni një send dhe thoni «Merre».'], ['Merre lapsin', 'Me objekt të caktuar.'],
    ['Ma jep topin (në distancë)', 'Topi është 2–3 metra larg.'], ['Merre librin (në distancë)', 'Libri është në anën tjetër të dhomës.']];
  const GOTO = [['Shko te babi', 'Distancë e shkurtër'], ['Shko te dera', 'Distancë e shkurtër'], ['Dërgoja topin mamit', 'Distancë e shkurtër'], ['Merre lugën nga motra', 'Distancë e shkurtër'],
    ['Shko te dritarja në dhomën tjetër', 'Distancë e largët'], ['Dërgoja librin babit në kuzhinë', 'Distancë e largët'], ['Merre gotën nga mami në kuzhinë', 'Distancë e largët']];
  const MSG = [['Thuaji babit: «Hajde të hamë»', 'Mesazh i lehtë, në dhomë'], ['Pyete mamin: «Ku është topi?»', 'Pyetje e lehtë, në dhomë'], ['Thuaji motrës: «Merre librin dhe eja këtu»', 'Mesazh i komplikuar, në dhomë'],
    ['Pyete babin: «Çka po bën dhe kur vjen?»', 'Pyetje e komplikuar, në dhomë'], ['Shko në kuzhinë dhe thuaji mamit: «Kam etje»', 'Mesazh i lehtë, jashtë dhomës'], ['Shko te gjyshi dhe pyete: «A do çaj?»', 'Pyetje e lehtë, jashtë dhomës'],
    ['Shko te babi dhe thuaji: «Mami thotë hajde në tavolinë, se u bë gati darka»', 'Mesazh i komplikuar, jashtë dhomës'], ['Shko te motra dhe pyete: «Cilën lodër do dhe ku e ke?»; pastaj kthehu dhe ma trego përgjigjen', 'Pyetje e komplikuar, jashtë dhomës']];
  const FUNC = [['Hajde', 'Kur do që dikush të vijë: «Hajde!»'], ['Ndihmomë', 'Kur nuk e hap dot kutinë: «Ndihmomë!»'], ['Kapmë / Merrmë në krahë', 'Kur do të ngrihet në krahë'], ['Po dua', 'Kur i ofroni diçka që e do: «Po dua»'],
    ['Hape', 'Para një kutie ose dere të mbyllur: «Hape!»'], ['Prit pak', 'Kur i thoni «prit», a e përsërit ose e pranon?'], ['Mos', 'Kur dikush i merr lodrën: «Mos!»'], ['Jo', 'Kur i ofroni diçka që nuk e do: «Jo»'], ['Edhe', 'Pas një kafshate: «Edhe!»'], ['Mbaroi', 'Kur mbaron loja: «Mbaroi»']];

  /* ================= USHTRIMET FIZIKE (lista e librit) ================= */
  const FINE = ['Zhetoni i madh në kuti', 'Zhetoni i vogël në kuti', 'Boçe e vogël', 'Kapëset e rrobave', 'Perla e madhe në pe', 'Perla e vogël në pe', 'Kulla e Hanoit', 'Ndërto kullën me blloqe', 'Ndërto kullën me gota', 'Loja me peshq (me magnet)',
    'Llastikët në gotë', 'Zhvendosja e objekteve me gota', 'Shkopinjtë në shishe', 'Topat me kapëse', 'Hapja e shishes', 'Hapja e kutisë', 'Klasifiko objekte të vogla', 'Loja me forma (5)', 'Rruazat në pe', 'Prerja me gërshërë', 'Ngjyrosja', 'Bashko pikat', 'Vizatimi', 'Peizazh (imitim)'];
  const GROSS = ['Kape topin', 'Gjuaje topin', 'Kërce', 'Kalo pengesën', 'Kërce në rrathë', 'Kërce me këmbë të hapura', 'Kërce me njërën këmbë', 'Kërce mbi pengesë', 'Hyr nën pengesë', 'Ec zig-zag', 'Zhvendosja e topave', 'Ec në vijë të drejtë',
    'Vrapo te konat', 'Ec mbrapsht', 'Topi në shenjë', 'Rrotullo topin e madh', 'Shtyje topin me këmbë', 'Balanca në top (5 s, 10 s)', 'Shtyp topin e pembë', 'Shtyp topin e verdhë', 'Kap topat nga lart', 'Shtrojat shqisore (me duar)', 'Shtrojat shqisore (me këmbë)', 'Ec në rrathë'];
  const SELF = ['Larja e duarve', 'Pastrimi i dhëmbëve', 'Zbathja e patikave', 'Mbathja e patikave', 'Zhveshja e maicës', 'Veshja e maicës', 'Zhveshja e pantallonave', 'Veshja e pantallonave', 'Veshja e jaknës', 'Zhveshja e jaknës',
    'Zhveshja e çorapeve', 'Veshja e çorapeve', 'Mbyllja e zinxhirit', 'Përdorimi i tualetit', 'Prerja e thonjve (pa protestë)', 'Prerja e flokëve (pa protestë)', 'Deodoranti', 'Lidhja e lidhëseve', 'Zgjidhja e lidhëseve',
    'Ngrënia vetë me lugë', 'Ngrënia vetë me pirun', 'Krehja e flokëve', 'Kapja e flokëve', 'Palosja e maicës', 'Palosja e duksit', 'Palosja e pantallonave', 'Përgatitja e çantës', 'Pastrimi i tavolinës', 'Shtrimi i tavolinës'];
  const VISUAL = ['Foto me foto (të njëjtat)', 'Foto me objektin e vërtetë', 'Bashko objektet e njëjta', 'Puzzle', '5 format', 'Kulla e Hanoit', 'Ndiqe vijën', 'Format në letër', 'Format me velcro', 'Bllokat sipas letrës', 'Bllokat sipas modelit', 'Bashko format'];
  const SHAPES = [['rrethi', '⚪', 'rrethin'], ['katrori', '🟦', 'katrorin'], ['trekëndëshi', '🔺', 'trekëndëshin'], ['ylli', '⭐', 'yllin'], ['zemra', '❤️', 'zemrën']];
  const MATCH_E = ['🍎', '🐶', '🚗', '⚽', '🧸', '🌞', '🐟', '🍌', '👟', '📕', '🎈', '🐱', '🍓', '🚲', '🦋', '🍦'];

  /* ---------- siguria: nën 3 vjeç pa sende të vogla, magnete, llastikë e gërshërë ---------- */
  const W_SMALL = 'Kujdes: sendet e vogla mund ta mbysin fëmijën. Rrini gjithmonë pranë tij dhe ruajini larg fëmijëve nën 3 vjeç.';
  const W_BIG = 'Kujdes: përdorni vetëm sende të mëdha, që nuk hyjnë në rolin e letrës së tualetit. Rrini gjithmonë pranë fëmijës.';
  const W_MAG = 'Kujdes: magneti i gëlltitur rrezikon jetën. Përdorni vetëm lodër të padëmtuar. Nëse dyshoni se fëmija e gëlltiti, shkoni menjëherë në emergjencë.';
  const W_CUT = 'Kujdes: përdorni gërshërë për fëmijë, me majë të rrumbullakët, dhe rrini pranë fëmijës.';
  const SAFE = { 'Zhetoni i madh në kuti': ['b1', W_BIG], 'Hapja e shishes': ['b1', W_BIG], 'Puzzle': ['b1', W_BIG], 'Kulla e Hanoit': ['b2', W_SMALL], 'Zhetoni i vogël në kuti': ['b2', W_SMALL], 'Boçe e vogël': ['b2', W_SMALL], 'Kapëset e rrobave': ['b2', W_SMALL], 'Perla e madhe në pe': ['b2', W_SMALL],
    'Perla e vogël në pe': ['b3', W_SMALL], 'Rruazat në pe': ['b2', W_SMALL], 'Llastikët në gotë': ['b2', W_SMALL], 'Shkopinjtë në shishe': ['b2', W_SMALL], 'Topat me kapëse': ['b2', W_SMALL], 'Klasifiko objekte të vogla': ['b2', W_SMALL], 'Loja me peshq (me magnet)': ['b2', W_MAG], 'Prerja me gërshërë': ['b2', W_CUT] };
  const FROM = { 'Bashko pikat': 'b3', 'Peizazh (imitim)': 'b3', 'Kërce me njërën këmbë': 'b3', 'Kërce mbi pengesë': 'b3', 'Ec zig-zag': 'b2', 'Balanca në top (5 s, 10 s)': 'b2', 'Mbyllja e zinxhirit': 'b2', 'Krehja e flokëve': 'b2', 'Lidhja e lidhëseve': 'b3', 'Kapja e flokëve': 'b3', 'Palosja e maicës': 'b3', 'Palosja e duksit': 'b3', 'Palosja e pantallonave': 'b3', 'Përgatitja e çantës': 'b3', 'Deodoranti': 'b4' };
  const mosh = (a) => (SAFE[a] ? { from: SAFE[a][0], warn: SAFE[a][1] } : FROM[a] ? { from: FROM[a] } : {});
  const ADULT = ['Prerja e thonjve (pa protestë)', 'Prerja e flokëve (pa protestë)'];

  /* ========================= MODULET ========================= */
  const pp = (p, hint, x) => par(p, hint, x);
  const M = [];
  const add = (m) => M.push(m);

  add({ id: 'l-imitimi', n: 'Imitimi motorik', e: '🙌', sec: 'imitimi', dom: 'imitimi', modes: {
    im: { n: 'Imitim', note: 'Ju e bëni lëvizjen dhe thoni «Bëj si unë». Fëmija ju imiton.', band: 'b1', items: MOTOR.map((a) => pp(`Bëj si unë: ${a.toLowerCase()}`, 'Bëjeni ju lëvizjen një herë. A e imitoi brenda 5 sekondave?', { vis: null, t: a })) },
    in: { n: 'Instruksion 1 hap', note: 'Thoni vetëm fjalët, pa e treguar lëvizjen.', band: 'b1', items: MOTOR.map((a) => pp(`${a}!`, 'Thuajeni vetëm me fjalë, pa e bërë ju. A e bëri?', { vis: null, t: a })) } } });
  add({ id: 'l-imitimi-obj', n: 'Imitimi me objekte', e: '🥄', sec: 'imitimi', dom: 'imitimi', modes: {
    im: { n: 'Imitim', note: 'Përgatitni objektin, bëjeni veprimin dhe thoni «Bëj si unë».', band: 'b1', items: MOTOR_OBJ.map(([a, o]) => pp(`Bëj si unë: ${a.toLowerCase()}`, `Duhet: ${o}. A e imitoi veprimin?`, { vis: { e: '🧸' }, t: a })) },
    in: { n: 'Instruksion 1 hap', note: 'Jepni udhëzimin me fjalë, pa e treguar.', band: 'b2', items: MOTOR_OBJ.map(([a, o]) => pp(`${a}!`, `Duhet: ${o}. A e bëri pa e parë ju?`, { vis: null, t: a })) } } });
  add({ id: 'l-instruksionet', n: 'Instruksionet me 2 hapa', e: '2️⃣', sec: 'imitimi', dom: 'kuptimi', modes: {
    v: { n: 'Në vend', note: 'Dy veprime njëra pas tjetrës, pa lëvizur nga vendi.', band: 'b2', items: TWO.map((a) => pp(`${a}!`, 'Thuajeni një herë, pa gjeste. A i bëri të dyja me radhë?', { vis: null, t: a })) },
    o: { n: 'Me objekte', note: 'Objektet janë mbi tavolinë.', band: 'b2', items: TWO_OBJ.map((a) => pp(`${a}!`, 'A i bëri të dyja hapat, me radhën e duhur?', { vis: null, t: a })) },
    d: { n: 'Në distancë', note: 'Fëmija duhet të shkojë diku dhe të bëjë diçka.', band: 'b3', items: TWO_DIST.map((a) => pp(`${a}!`, 'A shkoi dhe e bëri pa ndihmë?', { vis: null, t: a })) } } });
  add({ id: 'l-vemendja', n: 'Vëmendja dhe pritja', e: '👀', sec: 'imitimi', dom: 'vemendja', modes: {
    e: { n: 'Me prindin', note: 'Aftësitë e vëmendjes nga libri: koncentrimi, radha, pritja, reagimi në emër.', band: 'b1', items: ATT.map(([a, h]) => pp(a, h, { vis: null, t: a })) } } });
  add({ id: 'l-imitimi-verbal', n: 'Imitimi i zërave', e: '🗣️', sec: 'imitimi', dom: 'folurit', modes: {
    rr: { n: 'Rrokje', note: 'Thoni rrokjen ngadalë, duke u parë në sy.', band: 'b1', items: VOC.rr.map((a) => pp(`Thuaj: ${a}`, 'A e përsëriti (edhe përafërsisht)?', { vis: { e: '👄' }, t: a })) },
    tn: { n: 'Tinguj', note: 'Tinguj të gjatë dhe zëra lojërash.', band: 'b1', items: VOC.tn.map((a) => pp(`Thuaj: ${a}`, 'A e imitoi tingullin?', { vis: { i: 'mouth' }, t: a })) },
    fj: { n: 'Fjalë', note: 'Fjalë të para të shkurtra.', band: 'b1', items: VOC.fj.map((a) => pp(`Thuaj: ${a}`, 'A e tha fjalën (edhe jo plotësisht saktë)?', { vis: { i: 'mouth' }, t: a })) } } });

  add({ id: 'l-trupi', n: 'Pjesët e trupit', e: '🧍', sec: 'fjalori', dom: 'kuptimi', modes: {
    r: { n: 'Kuptueshmëri', note: 'Prek në ekran pjesën që thoni.', band: 'b1', items: BODYP.filter((b) => b[2]).map(([n, acc, e]) => pick(`Preke ${acc}!`, V(e), take(BODYP.filter((b) => b[2] && b[0] !== n), 2).map((b) => V(b[2])), { t: n })) },
    ins: { n: 'Te trupi i vet', note: 'Fëmija e prek pjesën në trupin e vet.', band: 'b1', items: BODYP.map(([n, acc]) => pp(`${/^(duart|këmbët|gishtat|veshët|dhëmbët)$/.test(acc) ? 'Preki' : 'Preke'} ${acc} ${TY[acc][0]}!`, 'A e preku pjesën e duhur në trupin e vet?', { vis: null, t: n })) },
    e: { n: 'Verbale', note: 'Ju tregoni pjesën te vetja; fëmija e thotë.', band: 'b1', items: BODYP.map(([n, acc, e]) => pp('Çka është kjo?', `Tregoni ${acc} ${TY[acc][1]}. A tha «${n}»?`, { vis: e ? { e } : null, t: n })) },
    dh: { n: 'Dhimbja', note: 'Bëni sikur ju dhemb (dora te pjesa) dhe pyesni «Çka më dhemb?». Pastaj pyeteni: «Po ty, çka të dhemb?»', band: 'b2', items: PAIN.map(([n, s]) => pp('Çka më dhemb mua?', `Mbajeni dorën te ${n}. Pritet: «Të dhemb ${n}». Pastaj ai/ajo e thotë për vete: «${s}».`, { vis: { e: '🤕' }, t: n })) } } });
  add({ id: 'l-funksioni', n: 'Të menduarit logjik', e: '🤔', sec: 'menduarit', dom: 'kategorite', modes: {
    r: { n: 'Me çka…? (me figurë)', note: 'Prek sendin e duhur.', band: 'b2', items: LOGIC.filter((x) => kaFoto(x[2])).map(([n, acc, e, q]) => pick(q, V(e), take(LOGIC.filter((x) => x[0] !== n && kaFoto(x[2]) && !AFER.some((g) => g.includes(n) && g.includes(x[0]))), 2).map((x) => V(x[2])), { t: n })) },
    e: { n: 'Çka bëjmë me…? (me figurë)', note: 'Fëmija thotë përdorimin.', band: 'b2', items: LOGIC.map(([n, acc, e, q, u]) => pp(`Çka bëjmë me ${acc}?`, `A tha p.sh. «${u}»?`, { vis: vf(e), t: n })) },
    g: { n: 'Pa ndihmë vizuale', note: 'Vetëm pyetja, pa figurë.', band: 'b3', items: LOGIC.map(([n, acc, e, q, u]) => pp(`Çka bëjmë me ${acc}?`, `Pa figurë. A tha p.sh. «${u}»?`, { vis: null, t: n })) },
    g2: { n: 'Me çka…? pa figurë', note: 'Fëmija e thotë sendin.', band: 'b3', items: LOGIC.map(([n, acc, e, q]) => pp(q, `Pa figurë. A tha «${n}»?`, { vis: null, t: n })) },
    k: { n: 'Kërkesa', note: 'Fëmija e kërkon sendin me fjalë kur i duhet.', band: 'b2', items: LOGIC.filter(([n]) => !/^(thika|gërshërët|shtrati|sholja)$/.test(n)).map(([n, acc, e, q, u]) => pp(`Krijoni situatën: i ${n === 'ngjyrat' ? 'duhen' : 'duhet'} ${n}.`, `Pritet: «Ma jep ${acc}» ose «Dua ${acc}».`, { vis: vf(e), t: n })) } } });
  add({ id: 'l-bashke', n: 'Çka shkon bashkë?', e: '🧦', sec: 'menduarit', dom: 'kategorite', modes: {
    r: { n: 'Kuptueshmëri', note: 'Prek sendin që shkon bashkë.', band: 'b2', items: PAIRS.map(([a, ae, b, be]) => pick(`Çka shkon bashkë me ${PACC[a] || a}?`, V(be), take(PAIRS.filter((x) => x[1] !== ae && x[3] !== be), 2).map((x) => V(x[3])), { show: V(ae), t: `${a} – ${b}` })) },
    e: { n: 'Verbale', note: 'Fëmija e thotë me fjalë.', band: 'b2', items: PAIRS.map(([a, ae, b]) => pp(`Çka shkon bashkë me ${PACC[a] || a}?`, `A tha «${b}» (ose diçka tjetër që shkon bashkë)?`, { vis: { e: ae }, t: `${a} – ${b}` })) },
    g: { n: 'Pa ndihmë vizuale', note: 'Vetëm pyetja.', band: 'b3', items: PAIRS.map(([a, ae, b]) => pp(`Çka shkon bashkë me ${PACC[a] || a}?`, `Pa figurë. Pritet p.sh. «${b}».`, { vis: null, t: `${a} – ${b}` })) } } });

  add({ id: 'l-konceptet2', n: 'Konceptet dhe orientimi', e: '↕️', sec: 'konceptet', dom: 'konceptet', modes: {
    r: { n: 'Kuptueshmëri', note: 'I lagur/i thatë, i trashë/i hollë, i ndezur/i fikur, semafori, para/mbrapa, lart/poshtë, majtas/djathtas.', band: 'b2', items: CONC2.filter((c) => c.R).flatMap((c) => [0, 1].map((s) => pick(c.R[s], { ...(s ? c.b : c.a), cap: undefined }, [{ ...(s ? c.a : c.b), cap: undefined }, (() => { const o = take(CONC2.filter((x) => x !== c && x.R), 1)[0]; return { ...(Math.random() < 0.5 ? o.a : o.b), cap: undefined }; })()], { t: (s ? c.b : c.a).n.toLowerCase(), l: c.l, from: c.from }))) },
    e: { n: 'Verbale', note: 'Fëmija e thotë konceptin.', band: 'b2', items: CONC2.filter((c) => c.q).flatMap((c) => [c.a, c.b].map((x) => pp(c.q, `A tha «${x.n}»?`, { vis: x, t: x.n.toLowerCase(), l: c.l, from: c.from }))) },
    g: { n: 'Gjeneralizim', note: 'Në situata të shtëpisë.', band: 'b2', items: CONC2.map((c) => pp(c.g, 'A e bëri ose e tha saktë?', { vis: null, t: c.k, l: c.l, from: c.from })) } } });
  add({ id: 'l-pojo', n: 'Po / Jo dhe «Nuk e di»', e: '👍', sec: 'konceptet', dom: 'konceptet', modes: {
    r: { n: 'Po / Jo me objekte', note: 'Fëmija prek 👍 ose 👎.', band: 'b2', items: YESNO.flatMap(([e, n]) => { const o = take(YESNO.filter((x) => x[1] !== n), 1)[0]; return [pick(`A është kjo ${n}?`, V('👍', 'Po'), [V('👎', 'Jo')], { show: V(e), t: `po – ${n}`, noShuffle: true }), pick(`A është kjo ${o[1]}?`, V('👍', 'Po'), [V('👎', 'Jo')], { show: V(e), t: `jo – ${n}`, noShuffle: true, ans: 1 })]; }) },
    e: { n: 'Po / Jo me fjalë', note: 'Pyetje për gjëra të vërteta rreth tij.', band: 'b2', items: ['A do ujë?', 'A je vajzë?', 'A je djalë?', 'A është natë tani?', 'A ke këpucë në këmbë?', 'A fluturon qeni?', 'A ha macja?', 'A je në shtëpi?'].map((q) => pp(q, 'A u përgjigj qartë «Po» ose «Jo» (me fjalë ose me kokë)?', { vis: null, t: q })) },
    nd: { n: '«Nuk e di»', note: 'Tregoni diçka që fëmija nuk e njeh. Mësojeni të thotë «Nuk e di».', band: 'b3', items: UNKNOWN.map(([e, n]) => pp('Si quhet kjo?', `Ka shumë gjasa që ta ketë të panjohur (${n}). Pritet: «Nuk e di». Pastaj ia thoni emrin.`, { vis: { e }, t: n })) } } });
  add({ id: 'l-klasifiko', n: 'Klasifikimi', e: '🧺', sec: 'menduarit', dom: 'kategorite', gen: true, modes: {
    kat: { n: 'Kategori (2–5 kuti)', note: 'Ushqime, veshje, kafshë, automjete, sende të shtëpisë. Niveli shton kuti.', band: 'b2', make: (lvl, n) => sortItems('kat', lvl, n) },
    ngj: { n: 'Me ngjyra', note: 'Ngjyra shkon në kutinë me të njëjtën ngjyrë.', band: 'b2', make: (lvl, n) => sortItems('ngjyra', lvl, n) },
    fp: { n: 'Fruta – perime', note: '', band: 'b2', make: (lvl, n) => sortItems('fruta', lvl, n) },
    se: { n: 'Shtëpiake – të egra', note: '', band: 'b3', make: (lvl, n) => sortItems('kafshe', lvl, n) },
    vm: { n: 'Të vogla – të mëdha', note: '', band: 'b2', make: (lvl, n) => sortItems('madhe', lvl, n) },
    et: { n: 'Të ëmbla – të tharta', note: '', band: 'b3', make: (lvl, n) => sortItems('shije', lvl, n) },
    nf: { n: 'Të nxehta – të ftohta', note: '', band: 'b3', make: (lvl, n) => sortItems('temp', lvl, n) },
    rr: { n: 'Rroba ftohtë – nxehtë', note: '', band: 'b3', make: (lvl, n) => sortItems('rroba', lvl, n) },
    di: { n: 'Me gota dhe në distancë', note: 'Me sende të vërteta: së pari në gota, pastaj në kuti larg fëmijës.', band: 'b2', items: [['Fut lugët në një gotë dhe lapsat në tjetrën!', 'Dy gota mbi tavolinë.'], ['Nda lodrat dhe rrobat në dy kuti!', 'Dy kuti pranë fëmijës.'], ['Nda kubet sipas ngjyrës!', 'Dy ose tri kuti, një për çdo ngjyrë.'],
      ['Merre makinën dhe çoje te kutia e lodrave!', 'Kutia është 2–3 metra larg.'], ['Merre çorapen dhe çoje te kutia e rrobave!', 'Kutia është 2–3 metra larg.'], ['Merre mollën dhe çoje te kutia e ushqimeve!', 'Kutia është në anën tjetër të dhomës.']].map(([a, h]) => pp(a, `${h} A e vendosi ku duhet?`, { vis: null, t: a })) } } });
  // Çka ka gabim? (kartat e librit): foto të përbëra me diçka që s'mund të jetë
  const GABIM = [['gabim-peshk-peme', 'peshku në pemë', 'Peshku jeton në ujë, jo në pemë', '🌳', '🐟'], ['gabim-kepuce-pjate', 'këpucët në pjatë', 'Në pjatë vihet ushqimi, jo këpucët', '🍽️', '👟'], ['gabim-lope-shtrat', 'lopa në shtrat', 'Lopa nuk fle në shtrat', '🛏️', '🐮'],
    ['gabim-molle-kalter', 'molla e kaltër', 'Molla nuk është e kaltër', '🍌', '🍎'], ['gabim-elefant-karrige', 'elefanti mbi karrige', 'Elefanti është shumë i madh për karrigen', '🪑', '🐘'], ['gabim-bicikleta-re', 'biçikleta mbi re', 'Biçikleta ecën në rrugë, jo në qiell', '☁️', '🚲'],
    ['gabim-makine-det', 'makina në det', 'Makina ecën në rrugë, jo në ujë', '🏖️', '🚗'], ['gabim-akullore-cizme', 'akullorja në çizme', 'Në çizme vihet këmba, jo akullorja', '👢', '🍦']];
  add({ id: 'l-gabim', n: 'Çka ka gabim?', e: '🙃', sec: 'menduarit', dom: 'kategorite', modes: {
    r: { n: 'Gjeje foton me gabim', note: 'Njëra foto tregon diçka që s’mund të jetë.', band: 'b2', items: GABIM.map(([f, t, h, a, b]) => pick('Cila foto ka gabim?', { e: f, l: t }, [V(a), V(b)], { t })) },
    e: { n: 'Thuaj çka ka gabim', note: 'Fëmija e shpjegon me fjalë.', band: 'b3', items: GABIM.map(([f, t, h]) => pp('Çka ka gabim në këtë foto?', `Pritet p.sh. «${h}».`, { vis: V(f), t })) } } });
  // Faqja «Lojëra» e librit
  const LOJA = [['Basketboll', 'Hidheni topin në kosh ose në një kuti me radhë, nga 3 herë secili. A e priti radhën?'], ['Rruga me makina', 'Bëni një rrugë me kube ose me shirit në dysheme dhe ngisni makinat. A luajti bashkë me ju?'], ['Pop up', 'Me një lodër që kërcen lart kur e shtyp: thoni «një, dy, tre!» dhe pritni. A e priti çastin?'],
    ['Kartat e kujtesës në tavolinë', 'Ktheni 6 letra përmbys dhe gjeni çiftet me radhë. A e priti radhën?'], ['X dhe O në letër', 'Luajeni në letër. A e vuri shenjën vetëm kur e kishte radhën?']];
  add({ id: 'l-lojerat', n: 'Lojërat me radhë', e: '🎲', sec: 'imitimi', dom: 'vemendja', gen: true, modes: {
    me: { n: 'Kartat e kujtesës', note: 'Hap dy karta. A janë të njëjta?', band: 'b2', make: (lvl) => [0, 1].map((k) => ({ kind: 'pairs', p: 'Gjej dy të njëjta!', o: take(MATCH_E, (lvl >= 3 ? 6 : lvl >= 2 ? 4 : 3) - (k ? 0 : 1)), t: 'kartat e kujtesës' })) },
    xo: { n: 'X dhe O me prindin', note: 'Me radhë: fëmija vë mollë, prindi vë banane. Fiton kush bën tri në rresht.', band: 'b3', make: () => [0, 1].map(() => ({ kind: 'xo', p: 'Bëj tri në rresht!', t: 'X dhe O' })) },
    p: { n: 'Lojëra me prindin', note: 'Lojërat e librit me sende të vërteta.', band: 'b1', items: LOJA.map(([a, h]) => pp(a, h, { vis: null, t: a })) } } });
  add({ id: 'l-nuk-shkon', n: 'Cili nuk shkon?', e: '🧐', sec: 'menduarit', dom: 'kategorite', gen: true, modes: {
    r: { n: 'Gjeje', note: 'Tre janë të njëjtit lloj, një jo.', band: 'b3', make: (lvl, n) => Array.from({ length: n }, () => { const [g, o] = take(GROUPS, 2); const odd = take(o[1], 1)[0]; return pick('Cili nuk shkon me të tjerët?', V(odd), take(g[1], 3).map((e) => V(e)), { t: `${g[0]} / ${o[0]}` }); }) },
    e: { n: 'Pse?', note: 'Fëmija shpjegon pse nuk shkon.', band: 'b3', make: (lvl, n) => Array.from({ length: n }, () => { const [g, o] = take(GROUPS, 2); const odd = take(o[1], 1)[0]; return pp('Cili nuk shkon dhe pse?', `Pritet: «${odd} nuk shkon, sepse të tjerat janë ${g[0]}».`, { vis: { row: sh([...take(g[1], 3), odd]) }, t: `${g[0]} / ${o[0]}` }); }) } } });
  add({ id: 'l-thuaj', n: 'Thuaj diçka që…', e: '💡', sec: 'menduarit', dom: 'kategorite', modes: {
    r: { n: 'Me figura', note: 'Prek atë që e ka këtë veti.', band: 'b2', items: ATTR.filter((x) => x[1]).map(([a, ok, no]) => pick(`Cila ${a}?`, V(take(ok, 1)[0].split(' ')[0]), take(no, 2).map((e) => V(e.split(' ')[0])), { t: a })) },
    e: { n: 'Pa figura', note: 'Fëmija gjen vetë një shembull.', band: 'b3', items: ATTR.map(([a, ok, no, sh]) => pp(`Thuaj diçka që ${a}.`, `P.sh. ${sh || ok.join(' ')}`, { vis: null, t: a })) } } });

  add({ id: 'l-vendet', n: 'Vendet', e: '🏫', sec: 'fjalori', dom: 'fjalori', modes: {
    r: { n: 'Kuptueshmëri', note: 'Prek vendin.', band: 'b2', items: PLACES.map(([n, acc, e]) => pick(`Preke ${acc}!`, V(e, n), take(PLACES.filter((x) => x[0] !== n), 2).map((x) => V(x[2], x[0])), { t: n })) },
    e: { n: 'Verbale', note: 'Cili vend është ky?', band: 'b2', items: PLACES.map(([n, acc, e]) => pp('Cili vend është ky?', `A tha «${n}»?`, { vis: { e }, t: n })) },
    g: { n: 'Çka bëjmë aty?', note: 'Gjeneralizim pa figurë.', band: 'b3', items: PLACES.map(([n, acc, e, u, loc]) => pp(`Çka bëjmë ${loc}?`, `P.sh. «${u}».`, { vis: null, t: n })) },
    k3: { n: '3 gjëra që bëjmë në…', note: '', band: 'b3', items: DO3.map((v) => pp(`Thuaj 3 gjëra që bëjmë ${v}.`, 'A tha 3 veprime të ndryshme? (Me 5 = shumë mirë)', { vis: null, t: v })) } } });
  add({ id: 'l-pyetjet', n: 'Pyetjet KUSH? KU? ÇKA?', e: '❓', sec: 'pyetjet', dom: 'kuptimi', gen: true, modes: {
    r: { n: 'Me figura', note: 'Dëgjo fjalinë dhe prek përgjigjen.', band: 'b2', make: (lvl, n) => take(SCENES, n).map(([s, who, where, what, qWho, qWhere]) => {
      const kind = take(['kush', 'ku', 'cka'], 1)[0];
      if (kind === 'kush') return pick(qWho, V(PEOPLE[who], who), take(Object.keys(PEOPLE).filter((x) => x !== who && PEOPLE[x] !== PEOPLE[who]), 99).filter((x, i, a) => a.findIndex((y) => PEOPLE[y] === PEOPLE[x]) === i).slice(0, 2).map((x) => V(PEOPLE[x], x)), { story: s, say: `${s} ${qWho}`, t: `kush: ${who}` });
      if (kind === 'ku') return pick(qWhere, V(PLACE_E[where], where.replace(/^në /, '')), take(Object.keys(PLACE_E).filter((x) => x !== where), 2).map((x) => V(PLACE_E[x], x.replace(/^në /, ''))), { story: s, say: `${s} ${qWhere}`, t: `ku: ${where}` });
      const others = take(SCENES.filter((x) => x[3][1] !== what[1] && (/^Me /.test(x[3][2]) === /^Me /.test(what[0]) || !/^Me /.test(x[3][2]))), 2).map((x) => V(x[3][1], x[3][2]));
      return pick(what[0], V(what[1], what[2]), others, { story: s, say: `${s} ${what[0]}`, t: `çka: ${what[2]}` }); }) },
    e: { n: 'Me fjalë', note: 'Lexojani fjalinë, pastaj bëni pyetjen. Fëmija përgjigjet me fjalë.', band: 'b2', make: (lvl, n) => take(SCENES, n).flatMap(([s, who, where, what, qWho, qWhere]) => [pp(`${s} ${qWho}`, `Pritet: «${who}».`, { vis: null, t: `kush: ${who}` }), pp(`${s} ${qWhere}`, `Pritet: «${where.charAt(0).toUpperCase() + where.slice(1)}».`, { vis: null, t: `ku: ${where}` }), pp(`${s} ${what[0]}`, `Pritet: «${what[2]}».`, { vis: null, t: `çka: ${what[2]}` })]).slice(0, n) },
    ps: { n: 'PSE? me figura', note: 'Prek përgjigjen e duhur.', band: 'b3', items: kartat(PSE) },
    ku: { n: 'KUR? me figura', note: 'Prek përgjigjen e duhur.', band: 'b3', items: kartat(KUR) },
    pk: { n: 'Pse? Kur? me fjalë', note: 'Pa figurë. Fëmija përgjigjet me fjalë.', band: 'b3', items: [...PSE, ...KUR].map(([q, ok]) => pp(q, `Pritet p.sh. «${ok[1]}».`, { vis: null, t: q })) },
    t: { n: 'Pse? Kur? (tema)', note: 'Bisedë për një temë: mëngjesi, shkolla, dimri…', band: 'b3', make: (lvl, n) => { const [k, qs] = take(Object.entries(THEMES), 1)[0]; return qs.map((q) => pp(`${k}: ${q}`, 'A u përgjigj me kuptim (jo vetëm «po/jo»)?', { vis: null, t: q })); } },
    f: { n: 'Fëmija pyet', note: 'Ju thoni fjalinë; fëmija duhet të bëjë pyetjen.', band: 'b3', items: ASKS.map(([a, q]) => pp(`Thoni: «${a}»`, `Pritet që fëmija të pyesë: «${q}»`, { vis: null, t: q })) } } });
  add({ id: 'l-rreth-meje', n: 'Rreth meje', e: '🙋', sec: 'pyetjet', dom: 'folurit', modes: {
    i: { n: 'Info personale', note: 'Emri, mosha, familja, qyteti…', band: 'b2', items: INFO.map((q) => pp(q, 'A u përgjigj saktë?', { vis: null, t: q })) },
    p: { n: 'Pyetje të thjeshta', note: '27 pyetje të përditshme.', band: 'b2', items: SIMPLE.map((q) => pp(q, 'A u përgjigj me kuptim?', { vis: null, t: q })) },
    s: { n: 'Fjali për veten', note: 'Fëmija e plotëson fjalinë me të dhënat e veta.', band: 'b3', items: SOCIAL.map((q) => pp(`Plotësoje: «${q}»`, 'A e tha fjalinë e plotë dhe saktë?', { vis: null, t: q })) },
    k: { n: 'E kaluara', note: 'Pas një aktiviteti: ku ke qenë, çka ke bërë, kë ke parë.', band: 'b3', items: PAST.map((q) => pp(q, 'Pyeteni pas një aktiviteti të vërtetë. A u përgjigj në kohën e kaluar?', { vis: null, t: q })) } } });
  add({ id: 'l-tregimet', n: 'Tregimet në figura', e: '📖', sec: 'pyetjet', dom: 'tregimi', modes: {
    r3: { n: 'Radhit 3 pjesë', note: 'Prek figurat me radhë.', band: 'b2', items: STORIES3.map(([t, st]) => ord(`${t}: çka ndodh së pari?`, st.map(([e, l]) => ({ vis: V(e), label: l })), { t })) },
    r4: { n: 'Radhit 4 pjesë', note: '', band: 'b3', items: STORIES4.map(([t, st]) => ord(`${t}: çka ndodh së pari?`, st.map(([e, l]) => ({ vis: V(e), label: l })), { t })) },
    r5: { n: 'Tregime të komplikuara', note: 'Pesë pjesë me radhë.', band: 'b4', items: STORIES5.map(([t, st]) => ord(`${t}: çka ndodh së pari?`, st.map(([e, l]) => ({ vis: V(e), label: l })), { t })) },
    e: { n: 'Trego tregimin', note: 'Pas radhitjes, fëmija e tregon me fjalë.', band: 'b3', items: [...STORIES3, ...STORIES4, ...STORIES5].map(([t, st]) => pp('Trego çka ndodhi.', `Pritet: ${st.map((x) => x[1].toLowerCase()).join(', pastaj ')}. A i tha pjesët me radhë?`, { vis: { row: st.map((x) => x[0]) }, t })) } } });
  add({ id: 'l-aktivitetet', n: 'Aktivitetet hap pas hapi', e: '🧼', sec: 'pyetjet', dom: 'tregimi', modes: {
    r: { n: 'Radhit hapat', note: 'Larja e duarve, e dhëmbëve, tualeti, veshja, sanduiçi.', band: 'b2', items: ACTIVITIES.map(([t, st]) => ord(`${t}: çka bëjmë së pari?`, st.map(([e, l]) => ({ vis: V(e), label: l })), { t })) },
    e: { n: 'Pa ndihmë vizuale', note: 'Fëmija i tregon hapat me fjalë.', band: 'b3', items: ACTIVITIES.map(([t, st]) => pp(`Më trego si bëhet: ${t.toLowerCase()}.`, `Hapat: ${st.map((x) => x[1].toLowerCase()).join(' → ')}. A i tha me radhë?`, { vis: null, t })) } } });
  add({ id: 'l-pershkruaj', n: 'Përshkruaj dhe lidh', e: '🗨️', sec: 'pyetjet', dom: 'folurit', modes: {
    q4: { n: '4 pyetje për objektin', note: 'Çka është? Çfarë ngjyre ka? Ku e gjejmë? Çka bëjmë me të?', band: 'b2', items: DESCRIBE.map(([n, e]) => pp(`Çka është? Çfarë ngjyre ka? Ku e gjejmë? Çka bëjmë me të?`, 'Shënoni «Po, vetë» nëse u përgjigj në 3–4 pyetje.', { vis: { e }, t: n })) },
    t3: { n: 'Thuaj 3 gjëra për…', note: '', band: 'b3', items: DESCRIBE.map(([n, e, a]) => pp(`Thuaj 3 gjëra për ${a}.`, 'P.sh. ngjyra, forma, ku e gjejmë, çka bëjmë me të.', { vis: { e }, t: n })) },
    fa: { n: 'Thuaj 3 për familjarët', note: '', band: 'b3', items: FAMILY.map((f) => pp(`Thuaj 3 gjëra për ${f}.`, 'P.sh. si duket, çka punon, çka i pëlqen.', { vis: null, t: f })) },
    as: { n: 'Asociacionet', note: 'Çka të kujtohet kur e dëgjon këtë fjalë? (Kriteri 3, pastaj 2.)', band: 'b3', items: ASSOC.map(([n, e]) => pp(`Çka të kujtohet kur thua «${n}»?`, 'Kriteri: 3 fjalë të lidhura (p.sh. akullore → e ftohtë, e ëmbël, verë).', { vis: { e }, t: n })) },
    w3: { n: 'Loja me 3 fjalë', note: '', band: 'b3', items: THREE.map(([c, ex]) => pp(`Thuaj 3 ${c}.`, `P.sh. ${ex}`, { vis: null, t: c })) },
    nj: { n: 'Çka kanë të njëjtë?', note: '1 ose 2 ngjashmëri.', band: 'b4', items: SAME.map(([a, ae, b, be, h]) => pp(`Çka kanë të njëjtë ${a} dhe ${b}?`, `P.sh. «${h}». 1 = mirë, 2 = shumë mirë.`, { vis: { row: [ae, be] }, t: `${a} – ${b}` })) },
    nd: { n: 'Çka kanë ndryshe?', note: '1 ose 2 dallime.', band: 'b4', items: DIFF.map(([a, ae, b, be]) => pp(`Çka kanë ndryshe ${a} dhe ${b}?`, 'Pranoni çdo dallim të saktë (madhësia, ngjyra, ku jetojnë, çka bëjmë me to).', { vis: kaFoto(ae) ? { row: [ae, be] } : null, t: `${a} – ${b}` })) },
    fm: { n: 'Fotot e mëdha', note: 'Shikojeni foton bashkë. Fëmija tregon çka sheh.', band: 'b2', items: PAMJET.map(([n, f, e, p]) => pp('Çka sheh në foto?', `Pritet të thotë së paku 3 gjëra. P.sh. ${p}.`, { vis: { ph: f, e, big: true }, t: n })) } } });
  add({ id: 'l-peremrat', n: 'Përemrat', e: '👦👧', sec: 'konceptet', dom: 'gramatika', gen: true, modes: {
    r: { n: 'Ai / ajo / ata / ato', note: 'Prek figurën e duhur.', band: 'b3', make: (lvl, n) => Array.from({ length: n }, () => { const [v, e] = take(PRON_ACTS, 1)[0]; const forms = [['Ai', '👦'], ['Ajo', '👧'], ['Ata', '👦👦'], ['Ato', '👧👧']].slice(0, lvl >= 2 ? 4 : 3); const [w, pe] = take(forms, 1)[0]; const vv = /^Ata|^Ato/.test(w) ? v.replace('po fle', 'po flenë').replace('po ha', 'po hanë').replace('po vrapon', 'po vrapojnë').replace('po qesh', 'po qeshin').replace('po qan', 'po qajnë').replace('po lexon', 'po lexojnë') : v; return pick(`Preke: ${w.toLowerCase()} ${vv}!`, { e: pe, badge: e }, forms.filter((f) => f[0] !== w).slice(0, 2).map((f) => ({ e: f[1], badge: e })), { t: w.toLowerCase() }); }) },
    e: { n: 'Kush po…? (ai/ajo)', note: 'Fëmija përgjigjet me përemër.', band: 'b3', make: (lvl, n) => Array.from({ length: n }, () => { const [v, e] = take(PRON_ACTS, 1)[0]; const [w, pe] = take([['Ai', '👦'], ['Ajo', '👧']], 1)[0]; return pp(`Kush ${v}?`, `Pritet: «${w} ${v}».`, { vis: { e: pe, badge: e }, t: w.toLowerCase() }); }) },
    v: { n: 'Unë / ti / ne / ju', note: 'Luajeni me lëvizje të vërteta, pastaj pyeteni.', band: 'b3', items: VETOR.map(([q, h]) => pp(q, h, { vis: null, t: q })) },
    p: { n: 'Imi / yti / i tij / i saj', note: 'Përemrat pronorë me trupin dhe sendet.', band: 'b3', items: POSS.map((q) => pp(q, 'A e dalloi «imi» nga «yti» (dhe «i tij / i saj»)?', { vis: null, t: q })) } } });
  add({ id: 'l-kerkesat', n: 'Kërkesat dhe mesazhet', e: '📨', sec: 'pyetjet', dom: 'kuptimi', modes: {
    k: { n: 'Ma jep / Merre', note: 'Në vend dhe në distancë.', band: 'b1', items: REQ.map(([a, h]) => pp(`${a}!`, h, { vis: null, t: a })) },
    sh: { n: 'Shko te / dërgoja / merre', note: 'Distancë e shkurtër dhe e largët.', band: 'b2', items: GOTO.map(([a, h]) => pp(`${a}!`, `${h}. A e kreu pa u kthyer për ndihmë?`, { vis: null, t: a })) },
    m: { n: 'Dërgo / merr mesazh', note: 'Mesazhe të lehta dhe të komplikuara, brenda dhe jashtë dhomës.', band: 'b3', items: MSG.map(([a, h]) => pp(a, `${h}. A e çoi mesazhin saktë (dhe solli përgjigjen)?`, { vis: null, t: a })) },
    f: { n: 'Fjalët funksionale', note: 'Fjalët që i duhen çdo ditë për të kërkuar.', band: 'b1', items: FUNC.map(([a, h]) => pp(`«${a}»`, `${h} A e përdori vetë në situatën e duhur?`, { vis: null, t: a })) } } });
  add({ id: 'l-vizuale', n: 'Aftësitë vizuale', e: '🔷', sec: 'imitimi', dom: 'kategorite', gen: true, modes: {
    r: { n: 'Gjej të njëjtën', note: 'Foto me foto.', band: 'b1', make: (lvl, n) => take(MATCH_E, n).map((e) => pick('Gjej të njëjtën!', V(e), take(MATCH_E.filter((x) => x !== e), lvl >= 2 ? 3 : 2).map((x) => V(x)), { show: V(e), t: e })) },
    f: { n: 'Bashko format', note: '5 format.', band: 'b1', make: (lvl, n) => Array.from({ length: n }, () => { const s = take(SHAPES, 1)[0]; return pick(`Gjej ${s[2]}!`, V(s[1]), take(SHAPES.filter((x) => x !== s), 2).map((x) => V(x[1])), { show: V(s[1]), t: s[0] }); }) },
    p: { n: 'Me prindin', note: 'Ushtrimet vizuale të librit me materiale të vërteta.', band: 'b1', items: VISUAL.map((a) => pp(a, 'A e kreu vetë?', { vis: null, t: a, ...mosh(a) })) } } });
  add({ id: 'l-motorika-fine', n: 'Motorika fine (seanca)', e: '✂️', sec: 'fizike', dom: 'motorika', modes: {
    e: { n: 'Me prindin', note: 'Ushtrimet e librit me materiale. Shënoni sa ndihmë iu desh.', band: 'b1', items: FINE.map((a) => pp(a, 'Kërkojini fëmijës ta bëjë vetë. Pastaj shënoni si e bëri.', { vis: null, t: a, ...mosh(a) })) } } });
  add({ id: 'l-motorika-globale', n: 'Motorika globale (seanca)', e: '🤸', sec: 'fizike', dom: 'motorika', modes: {
    e: { n: 'Me prindin', note: 'Ushtrimet e librit me top, rrathë, pengesa.', band: 'b1', items: GROSS.map((a) => pp(a, 'Kërkojini fëmijës ta bëjë vetë. Pastaj shënoni si e bëri.', { vis: null, t: a, ...mosh(a) })) } } });
  add({ id: 'l-vetekujdesi', n: 'Vetëkujdesi (seanca)', e: '🪥', sec: 'fizike', dom: 'vetekujdesi', modes: {
    e: { n: 'Me prindin', note: 'Aftësitë e vetëkujdesit nga libri.', band: 'b1', items: SELF.map((a) => pp(a, ADULT.includes(a) ? 'Këtë e bën i rrituri, jo fëmija. Shënoni a e pranoi fëmija qetë.' : 'Kërkojini fëmijës ta bëjë vetë. Pastaj shënoni si e bëri.', { vis: null, t: a, ...mosh(a) })) } } });

  // shtesat për njësitë ekzistuese
  const U = Object.fromEntries(P.UNITS.map((u) => [u.id, u]));
  P.JOBS.push(...[['postieri', '👨✉️', 'postierin', 'Kush na i sjell letrat?'], ['veterinarja', '🐶🩺', 'veterinaren', 'Kush i shëron kafshët?'], ['futbollisti', '⚽🏃', 'futbollistin', 'Kush luan futboll në stadium?'],
    ['shitësja', '🛒🧑', 'shitësen', 'Kush na shet në market?'], ['shoferi', '🚌🧑', 'shoferin', 'Kush e nget autobusin?'], ['kamarieri', '🤵', 'kamarierin', 'Kush na sjell ushqimin në restorant?']]
    .map(([n, e, acc, g]) => ({ k: n, e, n, acc, g })));
  const JOB_DO = { mesuesja: 'Na mëson', mjeku: 'Na shëron', polici: 'Na ruan', kuzhinieri: 'Gatuan', zjarrfikesi: 'Shuan zjarrin', mekaniku: 'Rregullon makinat', frizerja: 'Pret flokët', piloti: 'Drejton aeroplanin',
    postieri: 'Sjell letrat', veterinarja: 'Shëron kafshët', futbollisti: 'Luan futboll', shitësja: 'Shet', shoferi: 'Nget autobusin', kamarieri: 'Sjell ushqimin' };
  U['p-profesionet'].extra = {
    cb: { n: 'Çka bën? (me figurë)', note: '', band: 'b3', items: P.JOBS.map((j) => pp(`Çka bën ${j.n}?`, `P.sh. «${JOB_DO[j.k] || ''}».`, { vis: { e: j.e }, t: j.n })) },
    cbp: { n: 'Çka bën? (pa figurë)', note: '', band: 'b4', items: P.JOBS.map((j) => pp(`Çka bën ${j.n}?`, `Pa figurë. P.sh. «${JOB_DO[j.k] || ''}».`, { vis: null, t: j.n })) },
    kp: { n: 'Kush…? (pa figurë)', note: '', band: 'b4', items: P.JOBS.map((j) => pp(j.g, `Pa figurë. Pritet: «${j.n.charAt(0).toUpperCase() + j.n.slice(1)}».`, { vis: null, t: j.n })) } };
  P.EMO.push({ k: 'menduar', e: '🤔', n: 'i menduar', acc: 'fytyrën e menduar', g: null });
  const EMO_STORIES = [['Era mori një dhuratë për ditëlindje.', 'lumtur'], ['Arbit i ra akullorja në tokë.', 'merzitur'], ['Dikush ia prishi kullën Lisit.', 'nervozuar'], ['Rita pa një elefant në rrugë!', 'habitur'],
    ['Dea gaboi para gjithë klasës dhe u skuq.', 'turperuar'], ['Ishte vonë dhe Miri mezi i mbante sytë hapur.', 'pergjumur'], ['Gzimi po mendon si ta zgjidhë enigmën.', 'menduar']];
  U['p-emocionet'].extra = {
    tr: { n: 'Me tregime', note: 'Dëgjo tregimin dhe prek si ndihet.', band: 'b3', items: EMO_STORIES.map(([s, k]) => { const x = P.EMO.find((y) => y.k === k); return pick('Si ndihet?', V(x.e), take(P.EMO.filter((y) => y.k !== k), 2).map((y) => V(y.e)), { story: s, say: `${s} Si ndihet?`, t: x.n }); }) },
    gt: { n: 'Gjeneralizim te prindi', note: 'Ju bëni fytyrën; fëmija e emërton.', band: 'b2', items: P.EMO.map((x) => pp('Si ndihem unë?', `Bëni fytyrë ${x.n.replace(/^i /, 'të ')}. A tha «${x.n}» ose «e ${x.n.slice(2)}»?`, { vis: null, t: x.n })) },
    gf: { n: 'Gjeneralizim te fëmija', note: 'Fëmija e bën vetë fytyrën.', band: 'b2', items: P.EMO.map((x) => pp(`Bëj fytyrë ${x.n.replace(/^i /, 'të ')}!`, 'A e bëri shprehjen e fytyrës?', { vis: null, t: x.n })) } };
  U['p-veprimet'].extra = { f3: { n: 'Me 3 fjalë', note: 'Fëmija e thotë me fjali: kush + çka bën + çka.', band: 'b2', items: VERBS.map(([v, e, s]) => pp('Thuaje me fjali: kush, çka bën…', `Shembull: «${s}». A tha të paktën 3 fjalë?`, { vis: { e }, t: v })) } };
  U['p-kategorite'].extra = { t5: { n: 'Thuaj 5', note: '', band: 'b4', items: P.CATS.map((c) => pp(`Thuaj 5 ${c.n}!`, `A tha 5? P.sh. ${c.e.join(' ')}`, { vis: null, t: c.n })) } };
  const ROOM_Q2 = [['Ku flemë në gjumë?', 'gjumi'], ['Ku pushojmë?', 'gjumi'], ['Ku i bëjmë detyrat?', 'gjumi'], ['Ku luajmë me lodra?', 'gjumi'], ['Ku i palojmë rrobat?', 'gjumi'],
    ['Ku shikojmë televizor?', 'salloni'], ['Ku rrimë me familjen?', 'salloni'], ['Ku pimë kafe?', 'salloni'], ['Ku relaksohemi?', 'salloni'],
    ['Ku urinojmë?', 'banjo'], ['Ku lahemi?', 'banjo'], ['Ku i lajmë duart?', 'banjo'], ['Ku i lajmë dhëmbët?', 'banjo'], ['Ku thahemi me peshqir?', 'banjo'],
    ['Ku hamë ushqim?', 'kuzhina'], ['Ku e përgatisim ushqimin?', 'kuzhina'], ['Ku i lajmë enët?', 'kuzhina'], ['Ku e hapim frigoriferin?', 'kuzhina'], ['Ku i vendosim enët në makinën e larjes?', 'kuzhina']];
  P.ROOM_Q.length = 0; P.ROOM_Q.push(...ROOM_Q2);
  U['p-dhomat'].extra = { k35: { n: 'Thuaj 3 / 5 gjëra në dhomë', note: '', band: 'b3', items: P.ROOMS.map((r) => pp(`Thuaj 3 gjëra që i gjejmë në ${r.acc}.`, 'Me 5 = shumë mirë.', { vis: { e: r.e, f: 'dhoma-' + r.k }, t: r.n })) } };
  // veprimet e njësisë «Veprimet» zgjerohen me të gjitha foljet e librit
  P.ACTS.length = 0; VERBS.forEach(([v, e], i) => P.ACTS.push({ k: 'v' + i, e, v, l: i < 14 ? 1 : i < 28 ? 2 : 3 }));
  VERBS.forEach(([v], i) => { P.PRETEND['v' + i] = `Bëj sikur ${v}!`; });

  const SECS = [['fjalori', 'Fjalori'], ['konceptet', 'Konceptet'], ['menduarit', 'Të menduarit logjik'], ['pyetjet', 'Pyetjet, tregimi dhe biseda'], ['imitimi', 'Vëmendja dhe imitimi'], ['fizike', 'Motorika dhe vetëkujdesi (me prindin)']];
  D.LIBRI = { M, SECS };
  // grupet e moshës për çdo modul: nga mënyra më e hershme
  const order = ['b1', 'b2', 'b3', 'b4'];
  for (const m of M) { const from = Math.min(...Object.values(m.modes).map((x) => order.indexOf(x.band || 'b2'))); D.GAME_BANDS[m.id] = order.slice(from); }
})();

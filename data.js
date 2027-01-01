// Përmbajtja e app-it: ikonat, sendet, lojërat, sekuencat dhe testi.
(function () {
  const I = {
    calendar: 'M8 10h32v30H8z M8 18h32 M16 6v8 M32 6v8 M15 26h4 M22 26h4 M29 26h4 M15 33h4 M22 33h4',
    steps: 'M6 40h10v-8h10v-8h10v-8h6',
    cards: 'M8 14h22v28H8z M16 8h24v28 M14 26l4 4 7-7',
    star: 'M24 6l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z',
    talkBoard: 'M6 8h16v14H6z M26 8h16v14H26z M6 26h16v14H6z M26 26h16v14H26z',
    lock: 'M12 22h24v18H12z M16 22v-6a8 8 0 0 1 16 0v6',
    back: 'M30 10L16 24l14 14',
    next: 'M18 10l14 14-14 14',
    check: 'M10 25l9 9 19-19',
    mic: 'M18 8a6 6 0 0 1 12 0v14a6 6 0 0 1-12 0z M12 22a12 12 0 0 0 24 0 M24 34v8 M16 42h16',
    camera: 'M6 14h26v20H6z M32 20l10-6v20l-10-6z',
    play: 'M16 10l24 14-24 14z',
    speaker: 'M8 18h8l10-8v28l-10-8H8z M32 18a8 8 0 0 1 0 12 M36 12a16 16 0 0 1 0 24',
    chart: 'M8 40h32 M12 34V22 M20 34V14 M28 34V26 M36 34V10',
    list: 'M16 12h24 M16 24h24 M16 36h24 M8 12h1 M8 24h1 M8 36h1',
    user: 'M16 16a8 8 0 1 0 16 0a8 8 0 1 0 -16 0 M8 42c2-9 8-13 16-13s14 4 16 13',
    test: 'M12 6h24v36H12z M18 16l3 3 6-6 M18 28l3 3 6-6 M30 18h2 M30 30h2',
    plus: 'M24 10v28 M10 24h28',
    // fushat
    mirror: 'M10 8h12v32H10z M26 8h12v32H26z',
    ear: 'M14 20a10 10 0 0 1 20 0c0 6-6 8-6 14a5 5 0 0 1-10 0 M20 20a4 4 0 0 1 8 0',
    shapes: 'M8 40l10-18 10 18z M30 10h12v12H30z M30 34a6 6 0 1 0 12 0a6 6 0 1 0 -12 0',
    groups: 'M8 8h14v14H8z M26 8h14v14H26z M8 26h14v14H8z M26 26h14v14H26z',
    talk: 'M8 10h32v22H20l-8 8v-8H8z',
    mouthSound: 'M8 24c6-8 26-8 32 0c-6 8-26 8-32 0z M14 24h20 M40 14l4-3 M40 34l4 3 M42 24h4',
    face: 'M8 24a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M16 28c4 5 12 5 16 0 M18 20v1 M30 20v1',
    brushing: 'M8 24a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M16 28c4 5 12 5 16 0 M18 20v1 M30 20v1',
    // sendet
    ball: 'M8 24a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M10 18c8 4 20 4 28 0 M10 30c8-4 20-4 28 0',
    cup: 'M12 10h24l-3 30H15z M13 18h22',
    cupFull: 'M12 10h24l-3 30H15z M13 18h22 M14 23h20 M14 28h19 M15 33h18',
    cupHalf: 'M12 10h24l-3 30H15z M14 26h20 M14 30h19 M15 34h18',
    cupEmpty: 'M12 10h24l-3 30H15z',
    boxOn: 'M8 26h32v16H8z M18 17a6 6 0 1 0 12 0a6 6 0 1 0 -12 0',
    snow: 'M24 6v36 M8.4 15l31.2 18 M8.4 33l31.2-18 M20 9l4 4 4-4 M20 39l4-4 4 4',
    shoe: 'M5 30h14l7-7 8 5 9 2v8H5z M5 34h38',
    spoon: 'M24 6c-5 0-8 4-8 9s3 8 8 8 8-3 8-8-3-9-8-9z M24 23v20',
    apple: 'M24 14c-4-3-14-2-14 10 0 10 7 18 14 14 7 4 14-4 14-14 0-12-10-13-14-10z M24 14c0-4 2-7 6-8',
    banana: 'M10 14c2 14 12 24 30 22-2 4-8 6-14 5C14 39 8 28 10 14z M10 14l-2-4',
    orange: 'M8 26a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M24 10v-4 M24 10c3-3 7-3 9-1',
    bread: 'M8 20c0-6 6-10 16-10s16 4 16 10c0 3-2 4-4 4v14H12V24c-2 0-4-1-4-4z',
    shirt: 'M17 6l-9 6 4 7 5-3v26h14V16l5 3 4-7-9-6c-2 3-4 4-7 4s-5-1-7-4z',
    jacket: 'M17 6l-9 6 4 7 5-3v26h14V16l5 3 4-7-9-6c-2 3-4 4-7 4s-5-1-7-4z M24 10v32',
    coat: 'M17 6l-9 6 4 7 5-3v26h14V16l5 3 4-7-9-6c-2 3-4 4-7 4s-5-1-7-4z M24 10v32',
    pants: 'M12 6h24l2 36h-9l-5-22-5 22h-9z M12 12h24',
    sock: 'M18 6h11v19l8 8a5 5 0 0 1-7 7L17 28z M18 12h11',
    cap: 'M8 28a16 14 0 0 1 32 0z M4 28h40 M24 14v-2',
    glasses: 'M4 20h40 M6 20a8 7 0 0 0 16 0 M26 20a8 7 0 0 0 16 0',
    umbrella: 'M4 24a20 20 0 0 1 40 0z M24 24v14a4 4 0 0 1-8 0 M24 4v2',
    icecream: 'M14 20a10 10 0 0 1 20 0z M14 20l10 22 10-22',
    boots: 'M14 6h12v24h12a4 4 0 0 1 4 4v6H14z M14 34h28',
    scarf: 'M12 10h24v8H12z M28 18v22h6V18',
    car: 'M6 30v-8l6-8h20l8 8h2v8z M12 30a4 4 0 1 0 8 0 M28 30a4 4 0 1 0 8 0 M14 22h22',
    blocks: 'M8 26h14v14H8z M26 26h14v14H26z M17 10h14v14H17z',
    book: 'M8 10h14a4 4 0 0 1 4 4v26a4 4 0 0 0-4-4H8z M40 10H26a4 4 0 0 0-4 4 M40 10v26H26',
    bed: 'M6 36V14 M6 26h36v10 M6 30h36 M12 20h10v6H12z',
    chair: 'M14 6v20h20V6 M14 26v16 M34 26v16 M14 34h20',
    box: 'M8 18h32v24H8z M8 18l6-8h20l6 8',
    boxIn: 'M8 18h32v24H8z M8 18l6-8h20l6 8 M18 30a6 6 0 1 0 12 0a6 6 0 1 0 -12 0',
    boxOut: 'M4 22h24v20H4z M4 22l5-7h14l5 7 M33 36a6 6 0 1 0 12 0a6 6 0 1 0 -12 0',
    sun: 'M24 4v4 M24 40v4 M4 24h4 M40 24h4 M10 10l3 3 M35 35l3 3 M38 10l-3 3 M13 35l-3 3 M16 24a8 8 0 1 0 16 0a8 8 0 1 0 -16 0',
    rain: 'M14 30a8 8 0 0 1 1-16 11 11 0 0 1 21 3 7 7 0 0 1-1 13z M18 36l-2 4 M26 36l-2 4 M34 36l-2 4',
    // trupi
    eye: 'M4 24c6-10 14-14 20-14s14 4 20 14c-6 10-14 14-20 14S10 34 4 24z M18 24a6 6 0 1 0 12 0a6 6 0 1 0 -12 0',
    nose: 'M24 6c-2 10-8 20-8 26a5 5 0 0 0 8 4 5 5 0 0 0 8-4',
    mouth: 'M8 22c8 4 24 4 32 0c-4 10-12 14-16 14s-12-4-16-14z M8 22c6-4 12-4 16-1c4-3 10-3 16 1',
    hand: 'M14 34V18a3 3 0 0 1 6 0v8 M20 22v-8a3 3 0 0 1 6 0v10 M26 18a3 3 0 0 1 6 0v12c0 7-4 11-10 11s-10-4-10-8',
    foot: 'M16 6c-4 10-4 20 0 28a6 6 0 0 0 12 2c0-6-4-8-4-16 0-6 4-10 2-14H16z',
    // veprimet dhe vetëkujdesi
    tapOn: 'M6 14h20a4 4 0 0 1 4 4v4 M12 14V8h10v6 M30 28v3 M30 36v3 M26 32v3',
    tapOff: 'M6 14h20a4 4 0 0 1 4 4v4 M12 14V8h10v6 M33 30l8 8 M41 30l-8 8',
    soap: 'M14 20h18v18a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z M20 20v-6h6v6 M26 10h6 M19 30h8',
    hands: 'M10 34V18a3 3 0 0 1 6 0v8 M16 22v-8a3 3 0 0 1 6 0v10 M22 18a3 3 0 0 1 6 0v8 M28 22a3 3 0 0 1 6 0v8c0 7-4 11-11 11h-2c-6 0-11-3-11-7',
    drop: 'M24 6c7 9 11 15 11 21a11 11 0 0 1-22 0c0-6 4-12 11-21z',
    towel: 'M8 8h32 M13 8v30h22V8 M13 30h22',
    brush: 'M6 42L26 22 M24 12h16v8H24z M27 12V7 M31 12V7 M35 12V7',
    paste: 'M8 18h24l8 6-8 6H8z M40 24h4 M14 18v12',
    toilet: 'M14 6h12v12H14z M8 18h30c0 9-6 14-15 14S8 27 8 18z M16 32l-2 10h18l-2-10',
    paper: 'M8 18a8 8 0 1 0 16 0a8 8 0 1 0 -16 0 M16 10h22v16H16 M38 26v14H28v-8',
    clap: 'M10 34V18a3 3 0 0 1 6 0v8 M16 22v-8a3 3 0 0 1 6 0v10 M22 18a3 3 0 0 1 6 0v8 M28 22a3 3 0 0 1 6 0v8c0 7-4 11-11 11h-2c-6 0-11-3-11-7 M38 10l3-3 M40 16h4 M34 6l1-4',
    handUp: 'M24 4l-6 8 M24 4l6 8 M24 4v14 M16 22v-6a3 3 0 0 1 6 0 M22 16v-2a3 3 0 0 1 6 0v2 M28 16a3 3 0 0 1 6 0v12c0 8-5 14-11 14s-9-4-9-10v-8a3 3 0 0 1 6 0',
    wave: 'M14 34V18a3 3 0 0 1 6 0v8 M20 22v-8a3 3 0 0 1 6 0v10 M26 18a3 3 0 0 1 6 0v12c0 7-4 11-10 11s-10-4-10-8 M38 12c2 2 2 6 0 8 M42 8c4 4 4 12 0 16',
    head: 'M12 22a12 12 0 1 1 24 0c0 8-4 14-12 14s-12-6-12-14z M24 36v6 M30 10l6-6',
    run: 'M26 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M20 16l8 2 4 8 6 2 M28 18l-4 10 6 6v8 M24 28l-8 4-4 6',
    beads: 'M5 32a5 5 0 1 0 10 0a5 5 0 1 0 -10 0 M19 24a5 5 0 1 0 10 0a5 5 0 1 0 -10 0 M33 16a5 5 0 1 0 10 0a5 5 0 1 0 -10 0',
    music: 'M18 34V10l20-4v24 M8 34a5 5 0 1 0 10 0a5 5 0 1 0 -10 0 M28 30a5 5 0 1 0 10 0a5 5 0 1 0 -10 0',
    sofa: 'M10 22h28v14H10z M10 36v4 M38 36v4 M14 22v-6h20v6 M6 24v10 M42 24v10',
    home: 'M6 22L24 8l18 14 M12 18v22h24V18 M20 40V28h8v12',
    // emocionet
    happy: 'M8 24a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M16 27c4 6 12 6 16 0 M18 19v2 M30 19v2',
    sad: 'M8 24a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M16 33c4-6 12-6 16 0 M18 19v2 M30 19v2',
    surprised: 'M8 24a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M20 32a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M17 17a2 3 0 1 0 2 0 M29 17a2 3 0 1 0 2 0',
    angry: 'M8 24a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M16 32h16 M15 16l6 3 M33 16l-6 3 M18 22v1 M30 22v1',
    yes: 'M10 25l9 9 19-19',
    no: 'M12 12l24 24 M36 12L12 36',
    want: 'M24 40S8 30 8 18a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 12-16 22-16 22z',
    help: 'M8 24a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M18 19a6 6 0 1 1 8 5c-2 1-2 2-2 4 M24 33v1',
    stop: 'M16 6h16l10 10v16L32 42H16L6 32V16z M16 24h16',
    sleep: 'M34 30A16 16 0 1 1 20 8a12 12 0 0 0 14 22z M30 8h8l-8 8h8',
    eat: 'M14 6v14a4 4 0 0 0 8 0V6 M18 20v22 M32 6c-4 4-4 14 0 16v20'
  };

  // Sendet për lojërat: emri, forma e shquar në kallëzore (për "Më trego …"), ikona, kategoria, moti
  const OBJ = [
    { id: 'top', n: 'Topi', acc: 'topin', i: 'ball', cat: 'lodra' },
    { id: 'kuti', n: 'Kutia', acc: 'kutinë', i: 'box', cat: 'lodra' },
    { id: 'makine', n: 'Makina', acc: 'makinën', i: 'car', cat: 'lodra' },
    { id: 'kube', n: 'Kubet', acc: 'kubet', i: 'blocks', cat: 'lodra' },
    { id: 'liber', n: 'Libri', acc: 'librin', i: 'book', cat: 'lodra' },
    { id: 'gote', n: 'Gota', acc: 'gotën', i: 'cup', cat: 'kuzhina' },
    { id: 'luge', n: 'Luga', acc: 'lugën', i: 'spoon', cat: 'kuzhina' },
    { id: 'molle', n: 'Molla', acc: 'mollën', i: 'apple', cat: 'ushqim' },
    { id: 'banane', n: 'Banania', acc: 'bananen', i: 'banana', cat: 'ushqim' },
    { id: 'portokall', n: 'Portokalli', acc: 'portokallin', i: 'orange', cat: 'ushqim' },
    { id: 'buke', n: 'Buka', acc: 'bukën', i: 'bread', cat: 'ushqim' },
    { id: 'akullore', n: 'Akullorja', acc: 'akulloren', i: 'icecream', cat: 'ushqim', weather: 'sun' },
    { id: 'maice', n: 'Maica', acc: 'maicën', i: 'shirt', cat: 'veshje' },
    { id: 'pantallona', n: 'Pantallonat', acc: 'pantallonat', i: 'pants', cat: 'veshje' },
    { id: 'corape', n: 'Çorapet', acc: 'çorapet', i: 'sock', cat: 'veshje' },
    { id: 'kepuce', n: 'Këpuca', acc: 'këpucën', i: 'shoe', cat: 'veshje' },
    { id: 'kapele', n: 'Kapela', acc: 'kapelën', i: 'cap', cat: 'veshje', weather: 'sun' },
    { id: 'pelerine', n: 'Pelerina', acc: 'pelerinën', i: 'jacket', cat: 'veshje', weather: 'rain' },
    { id: 'syze', n: 'Syzet e diellit', acc: 'syzet', i: 'glasses', cat: 'veshje', weather: 'sun' },
    { id: 'cizme', n: 'Çizmet e shiut', acc: 'çizmet', i: 'boots', cat: 'veshje', weather: 'rain' },
    { id: 'ombrelle', n: 'Ombrella', acc: 'ombrellën', i: 'umbrella', cat: 'shtepia', weather: 'rain' },
    { id: 'shtrat', n: 'Shtrati', acc: 'shtratin', i: 'bed', cat: 'shtepia' },
    { id: 'karrige', n: 'Karrigia', acc: 'karrigen', i: 'chair', cat: 'shtepia' }
  ];
  const BODY = [
    { id: 'sy', n: 'Syri', acc: 'syrin', i: 'eye' },
    { id: 'hunde', n: 'Hunda', acc: 'hundën', i: 'nose' },
    { id: 'goje', n: 'Goja', acc: 'gojën', i: 'mouth' },
    { id: 'vesh', n: 'Veshi', acc: 'veshin', i: 'ear' },
    { id: 'dore', n: 'Dora', acc: 'dorën', i: 'hand' },
    { id: 'kembe', n: 'Këmba', acc: 'këmbën', i: 'foot' }
  ];
  const FEEL = [
    { id: 'lumtur', n: 'I lumtur', q: 'Kush është i lumtur?', i: 'happy' },
    { id: 'merzitur', n: 'I mërzitur', q: 'Kush është i mërzitur?', i: 'sad' },
    { id: 'habitur', n: 'I habitur', q: 'Kush është i habitur?', i: 'surprised' },
    { id: 'zemeruar', n: 'I zemëruar', q: 'Kush është i zemëruar?', i: 'angry' },
    { id: 'pergjumur', n: 'I përgjumur', q: 'Kush është i përgjumur?', i: '😴' },
    { id: 'menduar', n: 'I menduar', q: 'Kush është i menduar?', i: '🤔' }
  ];
  // madhësitë: [figura, pyetja për të madhin, pyetja për të voglin]
  const SIZES = [['ball', 'Cili top është i madh?', 'Cili top është i vogël?'], ['car', 'Cila makinë është e madhe?', 'Cila makinë është e vogël?'], ['apple', 'Cila mollë është e madhe?', 'Cila mollë është e vogël?'],
    ['🧸', 'Cili arush është i madh?', 'Cili arush është i vogël?'], ['🐟', 'Cili peshk është i madh?', 'Cili peshk është i vogël?'], ['cap', 'Cila kapelë është e madhe?', 'Cila kapelë është e vogël?']];
  // pak / shumë: [figura, fjala në shumës]
  const COUNT = [['apple', 'mollë'], ['ball', 'topa'], ['🐟', 'peshq'], ['🍓', 'luleshtrydhe'], ['car', 'makina'], ['banana', 'banane'], ['🧸', 'arushë']];
  const WEATHER = [...OBJ.filter((o) => o.weather && o.cat !== 'ushqim').map((o) => ({ ...o, pl: ['syze', 'cizme'].includes(o.id) })), { id: 'doreza', n: 'Dorezat', i: '🧤', weather: 'snow', pl: true }, { id: 'shall', n: 'Shalli', i: '🧣', weather: 'snow' },
    { id: 'cizmedimri', n: 'Çizmet e dimrit', i: '🥾', weather: 'snow', pl: true }, { id: 'xhakete', n: 'Xhaketa e ngrohtë', i: '🧥', weather: 'snow' }, { id: 'shkurta', n: 'Pantallonat e shkurta', i: '🩳', weather: 'sun', pl: true }];
  const ACTIONS = [
    { t: 'Duartrokit!', i: 'clap' },
    { t: 'Ngri dorën lart!', i: 'handUp' },
    { t: 'Përshëndet me dorë!', i: 'wave' },
    { t: 'Prek kokën!', i: 'head' },
    { t: 'Prek hundën!', i: 'nose' }
  ];
  const OBJ_ACTIONS = [
    { t: 'Pi ujë nga gota', i: 'cup' },
    { t: 'Ha me lugë', i: 'spoon' },
    { t: 'Shtyje makinën', i: 'car' },
    { t: 'Vendos kubin mbi kub', i: 'blocks' },
    { t: 'Hape librin', i: 'book' }
  ];
  const ANIMALS = [
    { t: 'Macja bën: mjau', i: '🐱' },
    { t: 'Qeni bën: ham ham', i: '🐶' },
    { t: 'Lopa bën: muuu', i: '🐮' },
    { t: 'Delja bën: beee', i: '🐑' }
  ];
  const STEMS = [
    { t: 'Ne flemë në…', a: 'shtrat', i: 'bed' },
    { t: 'Ne pimë ujë me…', a: 'gotë', i: 'cup' },
    { t: 'Në këmbë vishemi…', a: 'këpucë / çorape', i: 'shoe' },
    { t: 'Kur bie shi, marrim…', a: 'ombrellën', i: 'umbrella' },
    { t: 'Molla është e kuqe; banania është…', a: 'e verdhë', i: 'banana' }
  ];
  const PAIRS = [
    { t: 'dhi – thi', note: 'DH dhe TH' },
    { t: 'gur – kur', note: 'G dhe K' },
    { t: 'mal – mall', note: 'L dhe LL' }
  ];

  const SEQS = {
    duart: { title: 'Larja e duarve', i: 'hands', steps: [['Hap ujin', 'tapOn'], ['Merr sapun', 'soap'], ['Fërko duart', 'hands'], ['Shpëlaj duart', 'drop'], ['Mbyll ujin', 'tapOff'], ['Thaj duart', 'towel']] },
    dhembet: { title: 'Larja e dhëmbëve', i: 'brush', steps: [['Merr furçën', 'brush'], ['Vendos pastën', 'paste'], ['Lag furçën', 'drop'], ['Laj dhëmbët', 'brushing'], ['Shpëlaj gojën', 'cup'], ['Laj furçën', 'drop']] },
    tualeti: { title: 'Në tualet', i: 'toilet', steps: [['Ul pantallonat', 'pants'], ['Ulu', 'toilet'], ['Merr letër', 'paper'], ['Ngre pantallonat', 'pants'], ['Lësho ujin', 'drop'], ['Laj duart', 'hands']] },
    veshja: { title: 'Veshja', i: 'shirt', steps: [['Vish maicën', 'shirt'], ['Vish çorapet', 'sock'], ['Vish pantallonat', 'pants'], ['Mbath këpucët', 'shoe'], ['Vish xhaketën', 'coat']] }
  };

  // Tabela e komunikimit: fjalët bazë janë gjithmonë në të njëjtin vend (që fëmija t'i gjejë pa kërkuar),
  // pastaj grupet sipas temës. Ngjyrat ndjekin rregullën e zakonshme: veprime jeshile, njerëz të verdhë, ndjenja vjollcë.
  const AAC = [
    { t: 'Dua', i: 'want', k: 'v' }, { t: 'Më shumë', i: 'plus', k: 'v' }, { t: 'Mbaro', i: 'stop', k: 'v' },
    { t: 'Ndihmë', i: 'help', k: 'v' }, { t: 'Po', i: 'yes', k: 's' }, { t: 'Jo', i: 'no', k: 's' }
  ];
  const AAC_CATS = [
    // f: fjali e gatshme, thuhet e plotë me një prekje
    { n: 'Fjali', i: 'talk', items: [{ t: 'Dua ujë', i: 'cup', f: 1 }, { t: 'Kam uri', i: 'eat', k: 'v', f: 1 }, { t: 'Dua të shkoj në tualet', i: 'toilet', f: 1 }, { t: 'Më dhemb këtu', i: 'hand', k: 'f', f: 1 }, { t: 'Më ndihmo, të lutem', i: 'help', k: 'v', f: 1 }, { t: 'Nuk dua', i: 'no', k: 's', f: 1 }, { t: 'Ndal, të lutem', i: 'stop', k: 's', f: 1 }, { t: 'Dua të pushoj', i: 'bed', f: 1 }, { t: 'Dua të luaj', i: 'ball', f: 1 }] },
    { n: 'Ushqimi', i: 'eat', items: [{ t: 'Ha', i: 'eat', k: 'v' }, { t: 'Pi', i: 'cupFull', k: 'v' }, { t: 'Ujë', i: 'cup' }, { t: 'Bukë', i: 'bread' }, { t: 'Mollë', i: 'apple' }, { t: 'Banane', i: 'banana' }, { t: 'Portokall', i: 'orange' }, { t: 'Akullore', i: 'icecream' }, { t: 'Lugë', i: 'spoon' }] },
    { n: 'Loja', i: 'ball', items: [{ t: 'Luaj', i: 'blocks', k: 'v' }, { t: 'Top', i: 'ball' }, { t: 'Kube', i: 'blocks' }, { t: 'Libër', i: 'book' }, { t: 'Makinë', i: 'car' }, { t: 'Muzikë', i: 'music' }, { t: 'Rruaza', i: 'beads' }, { t: 'Vizato', i: 'trace', k: 'v' }, { t: 'Përsëri', i: 'next', k: 'v' }] },
    { n: 'Ndjenjat', i: 'happy', items: [{ t: 'I gëzuar', i: 'happy', k: 'f' }, { t: 'I mërzitur', i: 'sad', k: 'f' }, { t: 'I zemëruar', i: 'angry', k: 'f' }, { t: 'I habitur', i: 'surprised', k: 'f' }, { t: 'I lodhur', i: 'sleep', k: 'f' }, { t: 'Më dhemb', i: 'hand', k: 'f' }] },
    { n: 'Njerëzit', i: 'user', items: [{ t: 'Unë', i: 'point', k: 'p' }, { t: 'Ti', i: 'handUp', k: 'p' }, { t: 'Mami', i: 'user', k: 'p' }, { t: 'Babi', i: 'user', k: 'p' }, { t: 'Përqafim', i: 'hands', k: 'v' }, { t: 'Përshëndetje', i: 'wave', k: 's' }] },
    { n: 'Vendet', i: 'home', items: [{ t: 'Shtëpi', i: 'home' }, { t: 'Jashtë', i: 'sun' }, { t: 'Tualet', i: 'toilet' }, { t: 'Gjumë', i: 'bed', k: 'v' }, { t: 'Banjë', i: 'drop' }, { t: 'Shko', i: 'run', k: 'v' }] }
  ];

  // Këshilla të shkurtra për prindin: mënyra të përditshme për ta nxitur të folurit (një në ditë)
  const COACH = [
    { i: 'eye', t: 'Shiko, prit, dëgjo', d: 'Uluni në lartësinë e fëmijës, shikojeni çka i intereson dhe prisni 5 sekonda para se të flisni ju.' },
    { i: 'talk', t: 'Thuaje fjalën ju', d: 'Mos kërkoni «thuaj top». Thuajeni ju «top» qartë, 2–3 herë, kur fëmija e mban topin.' },
    { i: 'plus', t: 'Shto një fjalë', d: 'Kur fëmija thotë «top», ju thoni «top i madh» ose «hedh topin». Një fjalë më shumë se ai.' },
    { i: 'groups', t: 'Jepni dy zgjedhje', d: '«Ujë apo qumësht?» Tregoni të dyja. Fëmija ka arsye të flasë ose të tregojë me gisht.' },
    { i: 'story', t: 'Tregoni çka bëni', d: 'Gjatë larjes, ngrënies ose veshjes, thoni me fjalë të shkurtra çka po bëni ju dhe çka po bën fëmija.' },
    { i: 'ball', t: 'Ndiqeni lojën e tij', d: 'Luani me atë që zgjedh fëmija. Fjalët mësohen më lehtë kur fëmija është vetë i interesuar.' },
    { i: 'help', t: 'Më pak pyetje', d: 'Në vend të «Çka është kjo?», thoni «Oh, një mace!». Komentet e lehtësojnë, pyetjet shpesh e ndalin.' },
    { i: 'star', t: 'Lavdëroni përpjekjen', d: 'Edhe një tingull ose një gjest është hap. Përgjigjuni menjëherë dhe me gëzim, pa e korrigjuar.' },
    { i: 'mirror', t: 'Fytyrë me fytyrë', d: 'Kur flisni, mbajeni fytyrën pranë fytyrës së fëmijës. Ai e sheh gojën dhe e imiton më lehtë.' },
    { i: 'memory', t: 'Përsëritja ndihmon', d: 'Të njëjtat lojëra, libra dhe këngë çdo ditë. Fëmija e di çka vjen dhe provon ta thotë vetë.' }
  ];

  const DEFAULT_SCHEDULE = [
    ['Mëngjesi', 'sun'], ['Larja e dhëmbëve', 'brush'], ['Loja me topa', 'ball'],
    ['Rruazat', 'beads'], ['Ushtrime', 'run'], ['Koha e lirë', 'blocks']
  ];

  const DOMAIN_STYLE = {
    imitimi: { i: 'mirror', c: '#1F7A80', t: '#E3F1F1' },
    kuptimi: { i: 'ear', c: '#3D6FB6', t: '#E5EDF8' },
    konceptet: { i: 'shapes', c: '#1F7A80', t: '#E3F1F1' },
    kategorite: { i: 'groups', c: '#9A5B00', t: '#FDF1D6' },
    folurit: { i: 'talk', c: '#9C3D6B', t: '#F6E7EF' },
    artikulimi: { i: 'mouthSound', c: '#3D6FB6', t: '#E5EDF8' },
    emocionet: { i: 'face', c: '#9A5B00', t: '#FDF1D6' },
    aac: { i: 'talkBoard', c: '#9C3D6B', t: '#F6E7EF' }
  };

  const PRACTICE_TIP = {
    imitimi: '"Bëj si unë" për 2 minuta para ngrënies.',
    kuptimi: 'Luani "Më trego…" me sendet e shtëpisë.',
    konceptet: 'I madh / i vogël, brenda / jashtë me lodrat e fëmijës.',
    kategorite: 'Renditni bashkë rrobat, ushqimet dhe lodrat.',
    folurit: 'Emërtoni 5 sende çdo ditë, pa e detyruar fëmijën.',
    artikulimi: 'Përsërisni çiftet e fjalëve ngadalë, para pasqyrës.',
    emocionet: 'Emërtoni si ndiheni ju dhe fëmija gjatë ditës.',
    aac: 'Lëreni tabelën me figura gjithmonë pranë fëmijës.'
  };

  const CONSENT = 'Pranoj që të dhënat e fëmijës (emri, data e lindjes, profili dhe rezultatet e lojërave) të ruhen në databazën e Hap pas Hapi, në një server në Bashkimin Evropian (Frankfurt). Të dhënat i shohin vetëm unë dhe personat që i ftoj vetë. Administratori i Hap pas Hapi sheh vetëm statistika pa emra; të dhënat e fëmijës i sheh vetëm nëse unë i jap «Qasje për ndihmë» nga Profili, dhe vetëm për 7 ditë. Mund t\u2019i shkarkoj ose t\u2019i fshij në çdo kohë nga Profili. Rezultatet e lojërave nuk janë diagnozë.';

  // Lojërat e reja (versioni i parë; fjalët i shqyrton logopedi më vonë)
  I.moon = 'M34 30A16 16 0 1 1 20 8a12 12 0 0 0 14 22z';
  I.memory = 'M8 24a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M24 14v10l7 5';
  I.trace = 'M6 38c8-20 14-20 18-8s10 12 18-8 M6 38h1 M42 22h1';
  I.story = 'M6 10h10v12H6z M19 10h10v12H19z M32 10h10v12H32z M8 32h32 M8 38h22';
  I.point = 'M10 24h22 M24 14l10 10-10 10';
  I.flex = 'M8 14h14v14H8z M26 20a7 7 0 1 0 14 0a7 7 0 1 0 -14 0 M14 36l6 6 14-10';
  I.syll = 'M10 34V18a3 3 0 0 1 6 0v8 M16 22v-8a3 3 0 0 1 6 0v10 M22 18a3 3 0 0 1 6 0v8 M28 22a3 3 0 0 1 6 0v8c0 7-4 11-11 11h-2 M38 8v4 M42 12h-4';
  Object.assign(DOMAIN_STYLE, {
    ekzekutive: { i: 'flex', c: '#1F7A80', t: '#E3F1F1' },
    fonologjia: { i: 'syll', c: '#3D6FB6', t: '#E5EDF8' },
    vemendja: { i: 'point', c: '#9A5B00', t: '#FDF1D6' },
    kujtesa: { i: 'memory', c: '#9C3D6B', t: '#F6E7EF' },
    motorika: { i: 'trace', c: '#1F7A80', t: '#E3F1F1' },
    tregimi: { i: 'story', c: '#3D6FB6', t: '#E5EDF8' }
  });
  Object.assign(PRACTICE_TIP, {
    ekzekutive: 'Luani "Bëj të kundërtën" dhe "Stop / Nisu" me muzikë.',
    fonologjia: 'Duartrokitni rrokjet e emrave të familjes dhe kërkoni fjalë që rimojnë.',
    vemendja: 'Tregoni me gisht sende interesante dhe prisni që fëmija t\u2019ju shikojë.',
    kujtesa: 'Fshihni një lodër nën peshqir dhe pyesni: çfarë mungon?',
    motorika: 'Vizatoni vija me gisht në rërë, miell ose në xhamin e avulluar.',
    tregimi: 'Në mbrëmje, tregoni bashkë tri gjëra që ndodhën gjatë ditës.'
  });
  // Rrokjet: fjala, numri i rrokjeve, ikona
  const SYLL = [['top', 1, 'ball'], ['sy', 1, 'eye'], ['dorë', 2, 'hand'], ['libër', 2, 'book'], ['gotë', 2, 'cup'], ['lugë', 2, 'spoon'],
    ['banane', 3, 'banana'], ['këpucë', 3, 'shoe'], ['makinë', 3, 'car'], ['ombrellë', 3, 'umbrella'], ['portokall', 3, 'orange'], ['akullore', 4, 'icecream']];
  // Rimat: fjala, rima, fjalë që nuk rimojnë
  const RHYMES = [['sy', 'dy', ['top', 'lugë']], ['mollë', 'kollë', ['gotë', 'shtrat']], ['gotë', 'botë', ['libër', 'sy']], ['lugë', 'rrugë', ['makinë', 'dorë']], ['dorë', 'borë', ['banane', 'top']]];
  // Tingulli i parë i sendeve (sipas ID-së në OBJ)
  const FIRST = { top: 't', kuti: 'k', makine: 'm', kube: 'k', liber: 'l', gote: 'g', luge: 'l', molle: 'm', banane: 'b', portokall: 'p', buke: 'b', maice: 'm', pantallona: 'p', corape: 'ç', kepuce: 'k', kapele: 'k', pelerine: 'p', shtrat: 'sh', karrige: 'k' };
  const WORD_LISTS = [['top', 'gotë'], ['lugë', 'shtrat'], ['mollë', 'makinë', 'sy'], ['dorë', 'libër', 'top'], ['banane', 'gotë', 'kapelë', 'shtrat']];
  const OPPOSITE = [['Kur them «Prek kokën», ti prek këmbët!', 'head'], ['Kur them «Prek këmbët», ti prek kokën!', 'foot'], ['Kur them «Ngri duart», ti ul duart!', 'handUp'], ['Kur them «Duartrokit», ti rri i qetë!', 'clap']];

  // komunat e Kosovës sipas rajoneve dhe vendet më të shpeshta jashtë Kosovës (për statistika sipas rajoneve, opsionale)
  const RAJONET = [
    ['Prishtinë', ['Prishtinë', 'Fushë Kosovë', 'Obiliq', 'Lipjan', 'Podujevë', 'Graçanicë', 'Novobërdë', 'Drenas']],
    ['Mitrovicë', ['Mitrovicë e Jugut', 'Mitrovicë e Veriut', 'Vushtrri', 'Skënderaj', 'Zveçan', 'Zubin Potok', 'Leposaviq']],
    ['Pejë', ['Pejë', 'Istog', 'Klinë', 'Deçan']],
    ['Gjakovë', ['Gjakovë', 'Rahovec', 'Junik']],
    ['Prizren', ['Prizren', 'Suharekë', 'Malishevë', 'Dragash', 'Mamushë']],
    ['Ferizaj', ['Ferizaj', 'Shtime', 'Kaçanik', 'Hani i Elezit', 'Shtërpcë']],
    ['Gjilan', ['Gjilan', 'Kamenicë', 'Viti', 'Kllokot', 'Partesh', 'Ranillug']]
  ];
  const VENDET = ['Shqipëri', 'Maqedoni e Veriut', 'Luginë e Preshevës', 'Mal i Zi', 'Gjermani', 'Zvicër', 'Austri', 'Itali', 'Francë', 'Suedi', 'Belgjikë', 'Mbretëri e Bashkuar', 'SHBA', 'Vend tjetër'];
  // qendrat e komunave (afërsisht), për ta gjetur komunën në pajisje: ruhet vetëm emri i komunës, kurrë koordinatat
  const SEATS = [
    ['Prishtinë', 42.663, 21.166], ['Fushë Kosovë', 42.637, 21.096], ['Obiliq', 42.687, 21.070], ['Lipjan', 42.522, 21.125], ['Podujevë', 42.911, 21.193],
    ['Graçanicë', 42.600, 21.194], ['Novobërdë', 42.616, 21.431], ['Drenas', 42.625, 20.893],
    ['Mitrovicë e Jugut', 42.881, 20.866], ['Mitrovicë e Veriut', 42.896, 20.865], ['Vushtrri', 42.823, 20.968], ['Skënderaj', 42.747, 20.789],
    ['Zveçan', 42.908, 20.840], ['Zubin Potok', 42.915, 20.690], ['Leposaviq', 43.104, 20.803],
    ['Pejë', 42.659, 20.288], ['Istog', 42.781, 20.488], ['Klinë', 42.622, 20.578], ['Deçan', 42.540, 20.288],
    ['Gjakovë', 42.380, 20.431], ['Rahovec', 42.399, 20.655], ['Junik', 42.476, 20.278],
    ['Prizren', 42.214, 20.740], ['Suharekë', 42.359, 20.825], ['Malishevë', 42.483, 20.746], ['Dragash', 42.062, 20.653], ['Mamushë', 42.325, 20.725],
    ['Ferizaj', 42.370, 21.155], ['Shtime', 42.433, 21.040], ['Kaçanik', 42.232, 21.259], ['Hani i Elezit', 42.150, 21.297], ['Shtërpcë', 42.239, 21.027],
    ['Gjilan', 42.464, 21.469], ['Kamenicë', 42.578, 21.580], ['Viti', 42.321, 21.358], ['Kllokot', 42.367, 21.376], ['Partesh', 42.402, 21.434], ['Ranillug', 42.492, 21.599],
    ['Luginë e Preshevës', 42.309, 21.650], ['Luginë e Preshevës', 42.460, 21.767], ['Luginë e Preshevës', 42.843, 21.585]
  ];
  // zona kohore e pajisjes → shteti (pa leje, pa vendndodhje)
  const TZ = {
    'Europe/Belgrade': 'Kosovë', 'Europe/Tirane': 'Shqipëri', 'Europe/Skopje': 'Maqedoni e Veriut', 'Europe/Podgorica': 'Mal i Zi',
    'Europe/Berlin': 'Gjermani', 'Europe/Busingen': 'Gjermani', 'Europe/Zurich': 'Zvicër', 'Europe/Vienna': 'Austri', 'Europe/Rome': 'Itali', 'Europe/Paris': 'Francë',
    'Europe/Stockholm': 'Suedi', 'Europe/Brussels': 'Belgjikë', 'Europe/London': 'Mbretëri e Bashkuar', 'Europe/Oslo': 'Norvegji', 'Europe/Copenhagen': 'Danimarkë',
    'Europe/Helsinki': 'Finlandë', 'Europe/Amsterdam': 'Holandë', 'Europe/Luxembourg': 'Luksemburg', 'Europe/Dublin': 'Irlandë', 'Europe/Madrid': 'Spanjë',
    'Europe/Athens': 'Greqi', 'Europe/Istanbul': 'Turqi', 'Europe/Zagreb': 'Kroaci', 'Europe/Ljubljana': 'Slloveni', 'Europe/Sarajevo': 'Bosnjë e Hercegovinë',
    'Europe/Sofia': 'Bullgari', 'Europe/Bucharest': 'Rumani', 'Europe/Budapest': 'Hungari', 'Europe/Prague': 'Çeki', 'Europe/Bratislava': 'Sllovaki',
    'Europe/Warsaw': 'Poloni', 'Europe/Monaco': 'Monako', 'Europe/Malta': 'Maltë', 'Europe/Lisbon': 'Portugali', 'Europe/Vaduz': 'Lihtenshtajn',
    'America/Toronto': 'Kanada', 'America/Vancouver': 'Kanada', 'America/Montreal': 'Kanada', 'America/Edmonton': 'Kanada', 'America/Winnipeg': 'Kanada', 'America/Halifax': 'Kanada',
    'Australia/Sydney': 'Australi', 'Australia/Melbourne': 'Australi', 'Australia/Perth': 'Australi', 'Australia/Brisbane': 'Australi', 'Asia/Dubai': 'Emiratet e Bashkuara Arabe', 'Asia/Qatar': 'Katar'
  };
  // «Dëgjo dhe ngjyros»: figura (ngjyros.js) në kallëzore dhe ngjyrat
  const ART_ASK = [['topi', 'topin'], ['molla', 'mollën'], ['shtepia', 'shtëpinë'], ['makina', 'makinën'], ['peshku', 'peshkun'], ['flutura', 'fluturën'], ['lulja', 'lulen'], ['varka', 'varkën']];
  const ART_COL = [['#D93A32', 'të kuqe'], ['#2F6FD0', 'të kaltër'], ['#F2C21B', 'të verdhë'], ['#2E9E48', 'të gjelbër'], ['#F08A24', 'të portokalltë'], ['#8E44AD', 'vjollcë']];
  // «Fjalët e para»: grupi i parë janë fjalët më të shpeshta te fëmijët shqipfolës 1–3 vjeç (studimi CDI: ldr.lps.library.cmu.edu/article/id/703); dy grupet tjera i zgjodhëm ne
  const FIRST_W = [[['👨', 'Babi'], ['👩', 'Mami'], ['📱', 'Alo'], ['👎', 'Jo'], ['🍞', 'Buka'], ['🐱', 'Macja'], ['⚽', 'Topi'], ['🐶', 'Qeni']], [['👵', 'Gjyshja'], ['cup', 'Ujë'], ['🍎', 'Mollë'], ['🍌', 'Banane'], ['🚗', 'Makina'], ['👟', 'Këpuca'], ['🥛', 'Qumësht'], ['👍', 'Po']], [['🖐️', 'Dora'], ['👃', 'Hunda'], ['👁️', 'Syri'], ['👄', 'Goja'], ['📕', 'Libri'], ['🐦', 'Zogu'], ['🐮', 'Lopa'], ['☀️', 'Dielli']]];
  // «Tregimi im»: kush → çka po bën → ku. Veprimet i përshtaten personit në foto, vendet veprimit.
  const TALE_PL = { shtepi: ['🏠', 'në shtëpi'], kuzhine: ['dhoma-kuzhina', 'në kuzhinë'], dhome: ['dhoma-salloni', 'në dhomë'], park: ['🏞️', 'në park'], plazh: ['🏖️', 'në plazh'], shkolle: ['🏫', 'në shkollë'], dyqan: ['🛒', 'në dyqan'], mal: ['🏔️', 'në mal'] };
  const TALE = [
    ['👦', 'Djali', [['🛌', 'po fle', 'dhome shtepi plazh'], ['🏃', 'po vrapon', 'park plazh shkolle'], ['🤸', 'po kërcen', 'park dhome plazh'], ['🧒🥛', 'po pi ujë', 'kuzhine shkolle park'], ['🧒🧸', 'po luan', 'dhome park shkolle'], ['✍️', 'po shkruan', 'shkolle dhome kuzhine'], ['🧒🧱', 'po ndërton', 'dhome shkolle shtepi'], ['😂', 'po qesh', 'shkolle park shtepi']]],
    ['👧', 'Vajza', [['🧒🍽️', 'po ha mollë', 'kuzhine shkolle park'], ['🧒📖', 'po lexon', 'shkolle dhome park'], ['🧒🎤', 'po këndon', 'shkolle dhome mal'], ['💃', 'po vallëzon', 'dhome shkolle park'], ['🚴', 'po vozit biçikletën', 'park plazh mal'], ['🙋', 'po përshëndet', 'shkolle park dyqan']]],
    ['👩', 'Mami', [['👩🍲', 'po gatuan', 'kuzhine shtepi mal'], ['🔪🍞', 'po pret bukën', 'kuzhine shtepi park'], ['🤗', 'po përqafon vajzën', 'shtepi park shkolle']]],
    ['👨', 'Babi', [['🧹', 'po pastron', 'kuzhine dhome shtepi'], ['🧒📦', 'po mban kutinë', 'shtepi dyqan shkolle'], ['🧑🚗', 'po ngas makinën', 'mal plazh park']]]
  ];
  // «Dyqani»: sendet në rafte (foto dhe fjala)
  const SHOP = [['🍎', 'Mollë'], ['🍞', 'Bukë'], ['🥛', 'Qumësht'], ['🍌', 'Banane'], ['🥚', 'Vezë'], ['🧀', 'Djathë'], ['🍅', 'Domate'], ['🥕', 'Karotë'], ['🍋', 'Limon'], ['🍇', 'Rrush'], ['🍓', 'Luleshtrydhe'], ['🥩', 'Mish'], ['🍊', 'Portokall'], ['🥔', 'Patate'], ['🍦', 'Akullore'], ['🧼', 'Sapun'], ['🍪', 'Biskotë'], ['🥒', 'Kastravec']];
  window.HPH_DATA = { FIRST_W, TALE, TALE_PL, SHOP, ART_ASK, ART_COL, SIZES, COUNT, WEATHER, SEATS, TZ, RAJONET, VENDET, I, OBJ, BODY, FEEL, ACTIONS, OBJ_ACTIONS, ANIMALS, STEMS, PAIRS, SEQS, AAC, AAC_CATS, COACH, DEFAULT_SCHEDULE, DOMAIN_STYLE, PRACTICE_TIP, CONSENT, SYLL, RHYMES, FIRST, WORD_LISTS, OPPOSITE };
})();

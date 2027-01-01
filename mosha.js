// Grupet e moshës dhe lojërat për secilin grup. Fjalët dhe shprehjet duhet t'i shqyrtojë logopedi.
(function () {
  const D = window.HPH_DATA;
  const BANDS = [
    { id: 'b1', n: '1½–3 vjeç', short: '1½–3', min: 0, max: 35, note: 'Imitimi, vëmendja e përbashkët, fjalët e para. Lojërat i drejton prindi, pa kohë dhe me pak zgjedhje.' },
    { id: 'b2', n: '3–5 vjeç', short: '3–5', min: 36, max: 59, note: 'Fjalori, konceptet, udhëzimet, rrokjet dhe rimat, emocionet, fjalitë.' },
    { id: 'b3', n: '5–7 vjeç', short: '5–7', min: 60, max: 83, note: 'Tingujt e fjalëve, shkronjat, gramatika, kujtesa dhe ritregimi.' },
    { id: 'b4', n: '7+ vjeç', short: '7+', min: 84, max: 999, note: 'Kuptimi i tregimit, kuptimi i fjalëve, shprehjet e figurshme, tingujt.' }
  ];
  // Cilat lojëra i takojnë cilit grup (një lojë mund të jetë në disa grupe)
  const GAME_BANDS = {
    'prek-e-shiko': ['b1'],
    'bej-si-une': ['b1', 'b2'], 'imitim-objekte': ['b1', 'b2'], 'zerat-kafsheve': ['b1', 'b2'],
    'me-trego': ['b1', 'b2'], 'pjeset-trupit': ['b1', 'b2'], 'emerto': ['b1', 'b2'], 'fjalet-para': ['b1', 'b2'],
    'kerko-me-figure': ['b1', 'b2', 'b3', 'b4'], 'tregoja-mamit': ['b1', 'b2'], 'ku-po-shikon': ['b1', 'b2'],
    'madh-vogel': ['b1', 'b2'], 'pak-shume': ['b2'], 'loja-motit': ['b2'], 'cka-nuk-shkon': ['b2', 'b3'], 'radhit-hapat': ['b2', 'b3'],
    'si-ndihet': ['b2', 'b3'], 'ploteso-fjaline': ['b2', 'b3'], 'ciftet-fjaleve': ['b2', 'b3', 'b4'],
    'rrokjet': ['b2', 'b3'], 'rimat': ['b2', 'b3', 'b4'], 'cfare-u-zhduk': ['b2', 'b3'], 'perserit': ['b2', 'b3', 'b4'],
    'prit-sinjalin': ['b2', 'b3'], 'ndiq-vijen': ['b2', 'b3'], 'vendose-ne-kuti': ['b1', 'b2', 'b3'], 'flluskat': ['b1', 'b2', 'b3'], 'ngjyros': ['b1', 'b2', 'b3', 'b4'], 'degjo-ngjyros': ['b2', 'b3'], 'dyqani': ['b2', 'b3', 'b4'], 'tregimi-im': ['b2', 'b3', 'b4'], 'trego-historine': ['b2', 'b3', 'b4'],
    'rendit-dy-here': ['b3', 'b4'], 'bej-te-kunderten': ['b3', 'b4'],
    'nje-shume': ['b2', 'b3'], 'tingulli-pare': ['b3', 'b4'], 'tingulli-fundit': ['b3', 'b4'], 'bashko-tingujt': ['b3', 'b4'],
    'shkronja-e-pare': ['b3', 'b4'], 'cfare-eshte': ['b4'], 'kupto-tregimin': ['b4'], 'shprehjet': ['b4']
  };

  // ikona shtesë
  Object.assign(D.I, {
    gift: 'M8 18h32v8H8z M10 26h28v16H10z M24 18v24 M24 18c-4-8-12-8-12-2s8 2 12 2c4 0 12 4 12-2s-8-6-12 2',
    abc: 'M6 38l7-26 7 26 M8 30h10 M24 12h7a6 6 0 0 1 0 12h-7z M24 24h8a7 7 0 0 1 0 14h-8z',
    grammar: 'M8 10h32 M8 18h22 M8 26h32 M8 34h16 M30 34l4 4 8-8',
    dog: 'M10 22c0-6 4-10 10-10h8c6 0 10 4 10 10v8c0 6-6 10-14 10s-14-4-14-10z M12 12l-4 10 M36 12l4 10 M19 24v1 M29 24v1 M22 31h4',
    cat: 'M10 40V18l6-10 6 8h4l6-8 6 10v22z M18 26v1 M30 26v1 M22 32h4 M6 30h10 M32 30h10',
    star2: 'M24 6l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z'
  });
  Object.assign(D.DOMAIN_STYLE, {
    gramatika: { i: 'grammar', c: '#9C3D6B', t: '#F6E7EF' },
    leximi: { i: 'abc', c: '#3D6FB6', t: '#E5EDF8' },
    fjalori: { i: 'talk', c: '#2E7D4F', t: '#E4F2E8' },
    vetekujdesi: { i: 'hands', c: '#8A5A00', t: '#FBEFD9' }
  });
  Object.assign(D.PRACTICE_TIP, {
    gramatika: 'Gjatë ditës përdorni bashkë njëjësin dhe shumësin: «një mollë – dy mollë», «molla – mollët».',
    leximi: 'Kërkoni bashkë shkronjën e parë të emrave në shtëpi dhe në rrugë.',
    vetekujdesi: 'Lëreni fëmijën ta bëjë vetë hapin e fundit (p.sh. ta tërheqë çorapen deri në fund) dhe ndihmën pakësojeni dalëngadalë.',
    fjalori: 'Emërtoni gjatë ditës sendet, ushqimet dhe veprimet: «Kjo është molla. Po pi ujë.» Pastaj pyesni: «Çka është kjo?»'
  });

  // «Prek dhe shiko» (1½–3): shkak–pasojë, prek kutinë dhe del një send
  const REVEAL = ['top', 'makine', 'molle', 'banane', 'kepuce', 'liber', 'gote', 'kapele'];
  // Një – shumë: njëjësi dhe shumësi i shquar
  const PLURAL = [
    ['molle', 'Ku është molla?', 'Ku janë mollët?'], ['top', 'Ku është topi?', 'Ku janë topat?'],
    ['gote', 'Ku është gota?', 'Ku janë gotat?'], ['luge', 'Ku është luga?', 'Ku janë lugët?'],
    ['liber', 'Ku është libri?', 'Ku janë librat?'], ['kepuce', 'Ku është këpuca?', 'Ku janë këpucët?'],
    ['makine', 'Ku është makina?', 'Ku janë makinat?'], ['banane', 'Ku është banania?', 'Ku janë bananet?'],
    ['kuti', 'Ku është kutia?', 'Ku janë kutitë?']
  ];
  // Tingulli i fundit: fjala, ikona, tingulli
  const LAST = [['top', 'ball', 'p'], ['shtrat', 'bed', 't'], ['libër', 'book', 'r'], ['vesh', 'ear', 'sh'], ['portokall', 'orange', 'll'],
    ['kuti', 'box', 'i'], ['sy', 'eye', 'y'], ['gotë', 'cup', 'ë'], ['dorë', 'hand', 'ë'], ['kube', 'blocks', 'e']];
  // Bashkimi i tingujve: tingujt (shkronjat dyshe janë një tingull), ikona
  const BLEND = [[['t', 'o', 'p'], 'ball'], [['s', 'y'], 'eye'], [['k', 'u', 't', 'i'], 'box'], [['l', 'u', 'g', 'ë'], 'spoon'], [['g', 'o', 't', 'ë'], 'cup'],
    [['d', 'o', 'r', 'ë'], 'hand'], [['m', 'o', 'll', 'ë'], 'apple'], [['v', 'e', 'sh'], 'ear'], [['sh', 't', 'r', 'a', 't'], 'bed'], [['h', 'u', 'n', 'd', 'ë'], 'nose'],
    [['b', 'u', 'k', 'ë'], 'bread'], [['l', 'i', 'b', 'ë', 'r'], 'book']];
  // Shkronja e parë: fjala, ikona, shkronja (shkronjat dyshe të shqipes llogariten si një)
  const LETTER = [['top', 'ball', 'T'], ['makinë', 'car', 'M'], ['libër', 'book', 'L'], ['gotë', 'cup', 'G'], ['banane', 'banana', 'B'], ['portokall', 'orange', 'P'],
    ['çorape', 'sock', 'Ç'], ['shtrat', 'bed', 'Sh'], ['kapelë', 'cap', 'K'], ['sy', 'eye', 'S'], ['hundë', 'nose', 'H'], ['dorë', 'hand', 'D'], ['vesh', 'ear', 'V'], ['ombrellë', 'umbrella', 'O']];
  const ALPHA = ['A', 'B', 'C', 'Ç', 'D', 'Dh', 'E', 'Ë', 'F', 'G', 'Gj', 'H', 'I', 'J', 'K', 'L', 'Ll', 'M', 'N', 'Nj', 'O', 'P', 'Q', 'R', 'Rr', 'S', 'Sh', 'T', 'Th', 'U', 'V', 'X', 'Xh', 'Y', 'Z', 'Zh'];
  // Çfarë është? (7+): fjala, ikona, përkufizimi i saktë, dy të pasakta
  const DEFS = [
    ['ombrella', 'umbrella', 'Na mbron nga shiu', ['E veshim në këmbë', 'Me të hamë supë']],
    ['luga', 'spoon', 'Me të hamë supë', ['Me të lajmë dhëmbët', 'Na mbron nga dielli']],
    ['shtrati', 'bed', 'Aty flemë', ['Aty gatuajmë', 'E hapim kur bie shi']],
    ['libri', 'book', 'E lexojmë', ['E pimë kur kemi etje', 'E veshim kur bën ftohtë']],
    ['furça e dhëmbëve', 'brush', 'Me të lajmë dhëmbët', ['Me të krehim flokët', 'Me të shkruajmë']],
    ['kapela', 'cap', 'E vëmë në kokë', ['E vëmë në këmbë', 'E hamë në mëngjes']],
    ['gota', 'cup', 'Me të pimë ujë', ['Me të presim bukë', 'Me të luajmë futboll']],
    ['karrigia', 'chair', 'Ulemi mbi të', ['E veshim në dorë', 'Na ndriçon natën']]
  ];
  // Kupto tregimin (7+): tregimi, pyetja, opsionet [çelësi, ikona, emri], përgjigjja
  const STORIES = [
    { t: 'Era doli në oborr. Filloi të binte shi. Ajo u kthye në shtëpi dhe mori ombrellën.', q: 'Çfarë mori Era?', o: [['ombrelle', 'umbrella', 'Ombrellën'], ['top', 'ball', 'Topin'], ['kapele', 'cap', 'Kapelën']], a: 'ombrelle' },
    { t: 'Arbi ishte i uritur. Mami i dha një banane. Arbi e hëngri dhe u gëzua.', q: 'Çfarë hëngri Arbi?', o: [['banane', 'banana', 'Bananen'], ['molle', 'apple', 'Mollën'], ['buke', 'bread', 'Bukën']], a: 'banane' },
    { t: 'Lira humbi topin. E kërkoi në kuzhinë, pastaj nën shtrat. Topi ishte nën shtrat.', q: 'Ku ishte topi?', o: [['shtrat', 'bed', 'Nën shtrat'], ['karrige', 'chair', 'Nën karrige'], ['kuti', 'box', 'Në kuti']], a: 'shtrat' },
    { t: 'Sot dielli ishte shumë i fortë. Bleri vuri syzet e diellit dhe kapelën.', q: 'Si ishte moti sot?', o: [['sun', 'sun', 'Me diell'], ['rain', 'rain', 'Me shi'], ['snow', 'snow', 'Me borë']], a: 'sun' },
    { t: 'Dea po vraponte në park. Ajo ra dhe e vrau gjurin. Dea filloi të qante.', q: 'Si u ndie Dea?', o: [['sad', 'sad', 'E mërzitur'], ['happy', 'happy', 'E lumtur'], ['surprised', 'surprised', 'E habitur']], a: 'sad' },
    { t: 'Gzimi vuri çorapet, pastaj këpucët. Në fund vuri kapelën dhe doli jashtë.', q: 'Çfarë vuri Gzimi në fund?', o: [['kapele', 'cap', 'Kapelën'], ['corape', 'sock', 'Çorapet'], ['kepuce', 'shoe', 'Këpucët']], a: 'kapele' }
  ];
  // Shprehjet e figurshme (7+) – t'i kontrollojë logopedi
  const IDIOMS = [
    ['«Më ra në sy» do të thotë…', 'E vura re', ['Më lëndoi syri', 'M\u2019u mbyllën sytë']],
    ['«Ka duar të arta» do të thotë…', 'Është shumë i zoti në punë dore', ['I ka duart prej ari', 'I ka duart të ftohta']],
    ['«Bie shi me gjyma» do të thotë…', 'Bie shumë shi', ['Bie pak shi', 'Shiu bie në gjyma']],
    ['«Ka zemër të madhe» do të thotë…', 'Është shumë i mirë me të tjerët', ['Zemra i rreh shumë fort', 'Është i sëmurë nga zemra']],
    ['«Ia hodhi» do të thotë…', 'E mashtroi', ['Ia hodhi topin', 'Ia hodhi rrobat']]
  ];

  D.MANY_PH = ['blocks', 'boots', 'sock', 'shoe', 'beads', 'glasses']; // fotot që vetë tregojnë disa copa: nuk hyjnë te «një apo shumë»
  Object.assign(D, { BANDS, GAME_BANDS, REVEAL, PLURAL, LAST, BLEND, LETTER, ALPHA, DEFS, STORIES, IDIOMS });
})();

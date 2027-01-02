# Faqet publike (pa kyçje): rreth*.html (çka është app-i, veçoritë, çmimi sipas shtetit) dhe kthimi*.html (kthimi i parave).
# Përdorimi: python3 tools/faqet/ndertoj.py   — tekstet ndryshohen këtu, jo në HTML. Çmimet dhe shtetet vijnë nga config.js.
import os, re, json, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SHT = json.loads(subprocess.check_output(['node', '-e', "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.HPH_CONFIG.shtetet))", os.path.join(ROOT, 'config.js')], text=True))
NAMES = {}  # emrat e shteteve merren nga fjalori i app-it
for f in sorted(os.listdir(os.path.join(ROOT, 'tools/i18n'))):
    if re.fullmatch(r'p\d+\.py', f):
        t = open(os.path.join(ROOT, 'tools/i18n', f), encoding='utf-8').read()
        for n, _, _ in SHT:
            m = re.search(r"'" + re.escape(n) + r"': \('([^']+)', '([^']+)'\)", t)
            if m: NAMES[n] = m.groups()
def vendi(n, L): return n if L == 'sq' else NAMES[n][0 if L == 'en' else 1]

CSS = open(os.path.join(ROOT, 'kushtet.html'), encoding='utf-8').read().split('<style>')[1].split('</style>')[0] + '''
.logo{display:flex;align-items:center;gap:12px;font-size:24px;font-weight:900;margin-top:14px}.logo img{width:48px;height:48px;border-radius:14px}
h1{line-height:1.2}
.lead{font-size:18px}
.btn{display:block;text-align:center;text-decoration:none;background:var(--teal);color:#fff;border:2.5px solid var(--ink);border-radius:12px;padding:15px 18px;font-weight:800;margin:14px 0}
.pam{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}.pam figure{margin:0}.pam img{width:100%;height:auto;display:block;border-radius:14px;border:2.5px solid var(--ink)}.pam figcaption{font-size:15px;color:var(--muted);margin-top:6px}
.sh{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.sh button{min-height:52px;border:2.5px solid var(--line);background:#fff;border-radius:14px;font:inherit;font-weight:700;padding:8px 10px;text-align:left;color:inherit;cursor:pointer}.sh button[aria-pressed=true]{border-color:var(--teal);background:var(--teal-l)}
label{display:block;font-weight:700;font-size:15px}select{display:block;width:100%;min-height:52px;margin-top:4px;border:2px solid var(--line);border-radius:14px;background:#fff;font:inherit;padding:8px 10px;color:inherit}
#cm{margin-top:12px}#cm b{font-size:30px;color:var(--teal)}
.lg{float:right;font-size:15px}.lg a{margin-left:10px}
button:focus-visible,select:focus-visible,a:focus-visible{outline:3px solid #E0A100;outline-offset:2px}
'''
SUF = {'sq': '', 'en': '-en', 'de': '-de'}
W = {
 'sq': dict(back='← Hap app-in', rreth='Çka është Hap pas Hapi', kth='Kthimi i parave', kush='Kushtet e përdorimit', pol='Politika e privatësisë', foto='Burimet e fotove',
  title='Lojëra për gjuhën e fëmijës, çdo ditë nga pak',
  lead='Hap pas Hapi është app për prindër dhe fëmijë. Fëmija luan lojëra të shkurtra që ushtrojnë të folurit dhe të kuptuarit, ndërsa ju shihni si po ecën.',
  desc='App për prindër dhe fëmijë: lojëra për gjuhën, orar i ditës, ecuria dhe raporti për logopedin. 14 ditë provë falas.',
  try_='Provo pa llogari', cap=['Fëmija dëgjon fjalën dhe prek foton.', 'Orari i ditës me figura: tani dhe pastaj.'],
  gh='Çka përfshin', g=['Lojëra për katër grupmosha: 1½–3, 3–5, 5–7 dhe mbi 7 vjeç', 'Kontroll i shkurtër dhe raport që mund t’ia jepni logopedit', 'Synimet dhe ecuria javë pas jave', 'Orari i ditës dhe detyrat', 'Klipe të shkurtra me lëvizje që fëmija i imiton, dhe zëri juaj në lojëra', 'App-i në shqip, anglisht dhe gjermanisht. Shumica e lojërave janë në të tria gjuhët; lojërat me tingujt e gjuhës janë në shqip.'],
  hh='Si fillohet', h=['Hapni llogari me email. 14 ditë janë falas, pa kartelë.', 'Shtoni fëmijën dhe datën e lindjes. Lojërat zgjidhen sipas moshës.', 'Luani së bashku disa minuta në ditë dhe shihni ecurinë.'],
  ch='Çmimi', cp='Prekni shtetin ku jetoni dhe shihni çmimin.', other='Shtet tjetër', pick='Zgjidhni nga lista', per='në muaj',
  cn='Abonim mujor, me TVSH të përfshirë. Vlen për familjen, me 14 ditë provë falas përpara. E anuloni kur të doni.', soon='Çmimi për këtë shtet do të shpallet së shpejti.',
  ph='Pagesa', p='Pagesat i përpunon Paddle.com, shitësi zyrtar (Merchant of Record) i abonimit. Terapistët dhe logopedët që i fton familja hyjnë falas.', open_='Pagesat nuk janë hapur ende. Deri atëherë provohet falas.',
  nh='E rëndësishme', n='App-i ndihmon ushtrimin në shtëpi. Nuk është diagnozë dhe nuk zëvendëson logopedin.',
  rt='Kthimi i parave', rd='25 dhjetor 2026', rk=['14 ditë kohë pas çdo pagese.', 'Nuk duhet të jepni arsye.', 'Vlen kudo që jetoni.'], rkh='Shkurt',
  r=[('Kur kthehen paratë', 'Nëse ndërroni mendje, mund t’i kërkoni paratë mbrapsht brenda 14 ditëve nga dita e pagesës. Kthehet shuma e plotë e asaj pagese. Kjo vlen edhe për pagesat e rinovimit.'),
     ('Si bëhet kërkesa', 'Hapni <a href="https://paddle.net" rel="noopener">paddle.net</a>, shkruani emailin me të cilin keni paguar dhe zgjidhni pagesën. Lidhjen e gjeni edhe në emailin e faturës. Paddle është shitësi zyrtar i abonimit dhe i kthen paratë te mënyra e pagesës që keni përdorur.'),
     ('Çka ndodh me abonimin', 'Kur paratë kthehen, abonimi mbyllet. Të dhënat, raportet dhe ecuria e fëmijës mbeten në llogari dhe mund t’i shihni, t’i shkarkoni ose t’i fshini.'),
     ('Anulimi pa kthim parash', 'Abonimin mund ta anuloni kur të doni. Ai vlen deri në fund të muajit të paguar dhe nuk rinovohet më.'),
     ('Të drejtat sipas ligjit', 'Kjo politikë nuk i zvogëlon të drejtat që ju jep ligji i vendit ku jetoni. Vlen edhe <a href="https://www.paddle.com/legal/refund-policy" rel="noopener">politika e kthimit e Paddle</a>.')]),
 'en': dict(back='← Open the app', rreth='What Hap pas Hapi is', kth='Refund policy', kush='Terms of use', pol='Privacy policy', foto='Photo credits',
  title='Language games for your child, a little every day',
  lead='Hap pas Hapi (“step by step” in Albanian) is an app for parents and children. Your child plays short games that practise speaking and understanding, and you see how it is going.',
  desc='An app for parents and children: language games, a daily schedule, progress and a report for the speech therapist. 14-day free trial.',
  try_='Try without an account', cap=['The child hears the word and taps the photo.', 'The daily schedule in pictures: now and next.'],
  gh='What you get', g=['Games for four age groups: 1½–3, 3–5, 5–7 and over 7', 'A short check and a report you can hand to a speech therapist', 'Goals and progress week by week', 'A daily schedule and tasks', 'Short movement clips for the child to imitate, and your own voice in the games', 'The app in Albanian, English and German. Most games are in all three; games about speech sounds are in Albanian.'],
  hh='How to start', h=['Sign up with your email. 14 days are free, no card needed.', 'Add your child and date of birth. Games are chosen by age.', 'Play together for a few minutes a day and watch the progress.'],
  ch='Price', cp='Tap the country you live in to see the price.', other='Another country', pick='Choose from the list', per='per month',
  cn='Monthly subscription, VAT included. It covers the family and starts after a 14-day free trial. Cancel any time.', soon='The price for this country will be announced soon.',
  ph='Payment', p='Payments are processed by Paddle.com, the Merchant of Record for the subscription. Therapists and speech therapists invited by the family use the app for free.', open_='Payments are not open yet. Until then you can try it for free.',
  nh='Please note', n='The app supports practice at home. It is not a diagnosis and does not replace a speech therapist.',
  rt='Refund policy', rd='25 December 2026', rk=['14 days after every payment.', 'You do not have to give a reason.', 'It applies wherever you live.'], rkh='In short',
  r=[('When you get your money back', 'If you change your mind, you can ask for a refund within 14 days of the payment date. You get back the full amount of that payment. This also applies to renewal payments.'),
     ('How to ask', 'Go to <a href="https://paddle.net" rel="noopener">paddle.net</a>, enter the email you paid with and choose the payment. The link is also in your invoice email. Paddle is the Merchant of Record for the subscription and returns the money to the payment method you used.'),
     ('What happens to the subscription', 'When the money is returned, the subscription ends. Your child’s data, reports and progress stay in the account, and you can view, download or delete them.'),
     ('Cancelling without a refund', 'You can cancel the subscription at any time. It stays active until the end of the month you paid for and does not renew.'),
     ('Your legal rights', 'This policy does not reduce the rights you have under the law of the country you live in. <a href="https://www.paddle.com/legal/refund-policy" rel="noopener">Paddle’s refund policy</a> also applies.')]),
 'de': dict(back='← App öffnen', rreth='Was Hap pas Hapi ist', kth='Rückerstattung', kush='Nutzungsbedingungen', pol='Datenschutzerklärung', foto='Bildnachweise',
  title='Sprachspiele für Ihr Kind, jeden Tag ein wenig',
  lead='Hap pas Hapi (albanisch für „Schritt für Schritt“) ist eine App für Eltern und Kinder. Ihr Kind spielt kurze Spiele, die Sprechen und Verstehen üben, und Sie sehen, wie es vorankommt.',
  desc='Eine App für Eltern und Kinder: Sprachspiele, Tagesplan, Fortschritt und ein Bericht für die Logopädie. 14 Tage kostenlos testen.',
  try_='Ohne Konto ausprobieren', cap=['Das Kind hört das Wort und tippt auf das Foto.', 'Der Tagesplan in Bildern: jetzt und danach.'],
  gh='Was enthalten ist', g=['Spiele für vier Altersgruppen: 1½–3, 3–5, 5–7 und über 7 Jahre', 'Eine kurze Prüfung und ein Bericht für die Logopädin oder den Logopäden', 'Ziele und Fortschritt Woche für Woche', 'Tagesplan und Aufgaben', 'Kurze Bewegungsclips zum Nachmachen und Ihre eigene Stimme in den Spielen', 'Die App auf Albanisch, Englisch und Deutsch. Die meisten Spiele gibt es in allen drei Sprachen; Spiele zu Sprachlauten sind auf Albanisch.'],
  hh='So fangen Sie an', h=['Konto mit E-Mail anlegen. 14 Tage sind kostenlos, ohne Karte.', 'Kind und Geburtsdatum eintragen. Die Spiele richten sich nach dem Alter.', 'Jeden Tag ein paar Minuten zusammen spielen und den Fortschritt sehen.'],
  ch='Preis', cp='Tippen Sie auf das Land, in dem Sie leben, um den Preis zu sehen.', other='Anderes Land', pick='Aus der Liste wählen', per='pro Monat',
  cn='Monatsabo inklusive Mehrwertsteuer. Es gilt für die Familie und beginnt nach 14 kostenlosen Testtagen. Jederzeit kündbar.', soon='Der Preis für dieses Land wird bald bekannt gegeben.',
  ph='Zahlung', p='Die Zahlungen wickelt Paddle.com ab, der offizielle Verkäufer (Merchant of Record) des Abos. Von der Familie eingeladene Therapeutinnen und Logopädinnen nutzen die App kostenlos.', open_='Zahlungen sind noch nicht möglich. Bis dahin können Sie die App kostenlos testen.',
  nh='Bitte beachten', n='Die App unterstützt das Üben zu Hause. Sie ist keine Diagnose und ersetzt keine Logopädie.',
  rt='Rückerstattung', rd='25. Dezember 2026', rk=['14 Tage Zeit nach jeder Zahlung.', 'Sie müssen keinen Grund angeben.', 'Das gilt, egal wo Sie leben.'], rkh='Kurz gesagt',
  r=[('Wann Sie Ihr Geld zurückbekommen', 'Wenn Sie es sich anders überlegen, können Sie Ihr Geld innerhalb von 14 Tagen ab dem Zahlungstag zurückverlangen. Sie erhalten den vollen Betrag dieser Zahlung. Das gilt auch für Verlängerungen.'),
     ('So stellen Sie den Antrag', 'Öffnen Sie <a href="https://paddle.net" rel="noopener">paddle.net</a>, geben Sie die E-Mail-Adresse ein, mit der Sie bezahlt haben, und wählen Sie die Zahlung aus. Den Link finden Sie auch in der Rechnungs-E-Mail. Paddle ist der offizielle Verkäufer (Merchant of Record) des Abos und zahlt das Geld auf die verwendete Zahlungsart zurück.'),
     ('Was mit dem Abo passiert', 'Mit der Rückerstattung endet das Abo. Daten, Berichte und Fortschritt Ihres Kindes bleiben im Konto; Sie können sie ansehen, herunterladen oder löschen.'),
     ('Kündigen ohne Rückerstattung', 'Sie können das Abo jederzeit kündigen. Es läuft bis zum Ende des bezahlten Monats und verlängert sich nicht mehr.'),
     ('Ihre gesetzlichen Rechte', 'Diese Regelung schränkt Ihre Rechte nach dem Recht Ihres Wohnlandes nicht ein. Außerdem gilt die <a href="https://www.paddle.com/legal/refund-policy" rel="noopener">Rückerstattungsrichtlinie von Paddle</a>.')]),
}
# Burimet: vetëm pohime të kontrolluara në faqen e burimit (1 janar 2027)
BL = [('Roberts, Kaiser, 2011', 'https://doi.org/10.1044/1058-0360(2011/10-0055)'), ('IES, What Works Clearinghouse, 2022', 'https://ies.ed.gov/ncee/wwc/PracticeGuide/30'),
      ('IES, What Works Clearinghouse, 2016', 'https://ies.ed.gov/ncee/wwc/PracticeGuide/21'), ('Millar, Light, Schlosser, 2006', 'https://pubmed.ncbi.nlm.nih.gov/16671842/')]
BT = {
 'sq': ('Ku mbështeten ushtrimet', [["Ushtrimi me prindin", "Një përmbledhje e 18 studimeve gjeti se ushtrimet e gjuhës që i bën prindi i ndihmojnë fëmijët 1½–5 vjeç të kuptojnë dhe të flasin më mirë."], ["Fjalori dhe vëmendja", "Udhëzuesi amerikan për parashkollorët i rekomandon ushtrimet e fjalorit dhe lojërat për vëmendjen."], ["Tingujt e fjalëve", "Udhëzuesi amerikan për klasat e para i rekomandon ushtrimet me tingujt e fjalëve dhe shkronjat."], ["Komunikimi me figura", "Në 27 raste të studiuara, figurat dhe shenjat nuk e pakësuan të folurit te askush. Te shumica u shtua pak."]],
  'Këto burime flasin për llojin e ushtrimeve, jo për app-in tonë. Autorët e tyre nuk e kanë kontrolluar app-in, dhe ndikimi i tij ende nuk është matur.'),
 'en': ('What the exercises are based on', [["Practice with a parent", "A review of 18 studies found that language practice led by parents helps children aged 1½ to 5 understand and speak better."], ["Vocabulary and attention", "The US guide for preschool recommends vocabulary activities and games that train attention."], ["Sounds in words", "The US guide for the first school years recommends practising the sounds in words and their letters."], ["Communicating with pictures", "Across 27 cases studied, pictures and signs did not reduce anyone’s speech. Most spoke a little more."]],
  'These sources are about the type of exercise, not about our app. Their authors have not reviewed the app, and its effect has not been measured yet.'),
 'de': ('Worauf die Übungen beruhen', [["Üben mit den Eltern", "Eine Auswertung von 18 Studien ergab: Sprachübungen mit den Eltern helfen Kindern von 1½ bis 5 Jahren, besser zu verstehen und zu sprechen."], ["Wortschatz und Aufmerksamkeit", "Der US-Leitfaden für das Vorschulalter empfiehlt Wortschatzübungen und Spiele für die Aufmerksamkeit."], ["Laute in Wörtern", "Der US-Leitfaden für die ersten Schuljahre empfiehlt Übungen zu den Lauten in Wörtern und den Buchstaben."], ["Kommunikation mit Bildern", "In 27 untersuchten Fällen haben Bilder und Gebärden bei niemandem das Sprechen verringert. Die meisten sprachen etwas mehr."]],
  'Diese Quellen betreffen die Art der Übungen, nicht unsere App. Ihre Autoren haben die App nicht geprüft, und ihre Wirkung wurde noch nicht gemessen.'),
}
def faqja(L, name, title, desc, body):
    w = W[L]; s = SUF[L]
    lg = ' '.join(f'<a href="{name}{SUF[k]}.html" lang="{k}">{n}</a>' for k, n in (('sq', 'Shqip'), ('en', 'English'), ('de', 'Deutsch')) if k != L)
    nav = ' · '.join(f'<a href="{p}{s}.html">{w[t]}</a>' for p, t in (('rreth', 'rreth'), ('kushtet', 'kush'), ('kthimi', 'kth'), ('politika', 'pol')) if p != name)
    html = f'''<!doctype html>
<!-- Krijuar nga tools/faqet/ndertoj.py; ndryshimet bëhen atje. -->
<html lang="{L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Hap pas Hapi</title>
<meta name="description" content="{desc}">
<link rel="icon" href="icon.svg">
<style>{CSS}</style>
</head>
<body>
<main>
  <span class="lg">{lg}</span><a href="./?gj={L}">{w['back']}</a>
{body}
  <p class="muted">{nav} · <a href="foto-burimet.html">{w['foto']}</a></p>
</main>
</body>
</html>
'''
    open(os.path.join(ROOT, f'{name}{s}.html'), 'w', encoding='utf-8').write(html)
for L, w in W.items():
    li = lambda xs: ''.join(f'<li>{x}</li>' for x in xs)
    btn = ''.join(f'<button type="button" aria-pressed="false" data-c="{n}"><span aria-hidden="true">{f}</span> {vendi(n, L)}</button>' for n, f, _ in SHT[:6])
    rest = SHT[6:-1]; rest.sort(key=lambda x: vendi(x[0], L).replace('Ö', 'O').replace('Ç', 'C')); rest.append(SHT[-1])
    opt = ''.join(f'<option value="{n}">{vendi(n, L)}</option>' for n, f, _ in rest)
    faqja(L, 'rreth', w['rreth'], w['desc'], f'''  <div class="logo"><img src="icon.svg" alt="">Hap pas Hapi</div>
  <h1>{w['title']}</h1>
  <p class="lead">{w['lead']}</p>
  <a class="btn" href="./?gj={L}#prove">{w['try_']}</a>
  <div class="pam"><figure><img src="faqet/loja-{L}.webp" width="585" height="1050" alt="{w['cap'][0]}"><figcaption>{w['cap'][0]}</figcaption></figure><figure><img src="faqet/orari-{L}.webp" width="585" height="1050" alt="{w['cap'][1]}"><figcaption>{w['cap'][1]}</figcaption></figure></div>
  <div class="card"><h2>{w['gh']}</h2><ul>{li(w['g'])}</ul></div>
  <div class="card"><h2>{w['hh']}</h2><ol style="margin:6px 0 0;padding-left:22px">{li(w['h'])}</ol></div>
  <div class="card" id="cmimi"><h2>{w['ch']}</h2><p style="margin:0">{w['cp']}</p>
    <div class="sh">{btn}</div>
    <label>{w['other']}<select id="sel"><option value="">{w['pick']}</option>{opt}</select></label>
    <div id="cm" aria-live="polite"></div></div>
  <div class="card"><h2>{w['ph']}</h2><p style="margin:0">{w['p']} <a href="kthimi{SUF[L]}.html">{w['kth']}</a></p><p id="hapur" style="margin:8px 0 0" hidden><b>{w['open_']}</b></p></div>
  <div class="card" id="burimet"><h2>{BT[L][0]}</h2><ul>{li(f'<b>{t}.</b> {x} <a href="{u}" rel="noopener">{b}</a>' for (t, x), (b, u) in zip(BT[L][1], BL))}</ul><p class="muted" style="margin:10px 0 0">{BT[L][2]}</p></div>
  <div class="key"><h2>{w['nh']}</h2><p style="margin:0">{w['n']}</p></div>
  <script src="config.js"></script>
  <script>
    (function () {{
      var B = window.HPH_CONFIG.billing, T = B.tiers, sel = document.getElementById('sel'), cm = document.getElementById('cm'), bs = [].slice.call(document.querySelectorAll('.sh button'));
      if (!B.paddleToken) document.getElementById('hapur').hidden = false;
      function cmimi(c) {{ for (var k in T) if (T[k].countries.indexOf(c) >= 0) return T[k].month; return T.B.month; }}
      function zgjidh(c) {{
        bs.forEach(function (b) {{ b.setAttribute('aria-pressed', String(b.dataset.c === c)); }});
        if (bs.some(function (b) {{ return b.dataset.c === c; }})) sel.value = '';
        var p = c ? cmimi(c) : ''; cm.innerHTML = !c ? '' : p ? '<b></b> {w['per']}<br><span class="muted">{w['cn']}</span>' : '{w['soon']}';
        if (p) cm.querySelector('b').textContent = p;
      }}
      bs.forEach(function (b) {{ b.onclick = function () {{ zgjidh(b.dataset.c); }}; }}); sel.onchange = function () {{ zgjidh(sel.value); }};
    }})();
  </script>''')
    faqja(L, 'kthimi', w['rt'], w['r'][0][1], f'''  <h1>{w['rt']}</h1>
  <p class="muted">Hap pas Hapi · {w['rd']}</p>
  <div class="key"><h2>{w['rkh']}</h2><ul>{li(w['rk'])}</ul></div>
''' + '\n'.join(f'  <div class="card"><h2>{a}</h2><p style="margin:0">{b}</p></div>' for a, b in w['r']))
print('faqet: 6')

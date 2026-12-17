# Hap pas Hapi

App për prindërit dhe fëmijët: lojëra gjuhësore, orari i ditës, hapat e vetëkujdesit, shpërblimet, komunikimi me figura, loja e kontrollit me raport dhe ndjekja e ecurisë. Prindi hyn me email dhe fjalëkalim. Të dhënat ruhen në databazën e projektit `hap-pas-hapi` në Supabase (Frankfurt, BE).

## Skedarët

| Skedari | Çfarë bën |
| --- | --- |
| `index.html` | Faqja hyrëse |
| `app.js` | Logjika: hyrja, prindi, fëmija, lojërat, raporti |
| `data.js` | Përmbajtja: ikonat, sendet, lojërat, sekuencat, teksti i pëlqimit |
| `app.css` | Pamja |
| `config.js` | Adresa e databazës dhe çelësi publik |
| `sw.js`, `manifest.webmanifest`, `icon*` | Instalimi në telefon si app (PWA) |

## Publikimi në GitHub Pages

1. Krijoni një depo të re në GitHub, p.sh. `hap-pas-hapi` (mund të jetë private nëse keni plan që e lejon, ose publike).
2. Ngarkoni të gjithë skedarët e kësaj dosjeje në rrënjën e depos.
3. Te depoja: **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**.
4. Pas 1–2 minutash app-i hapet te `https://<emri-juaj>.github.io/hap-pas-hapi/`.

## Cilësimet në Supabase (një herë)

Te projekti `hap-pas-hapi`: **Authentication → URL Configuration**

- **Site URL:** adresa e app-it, p.sh. `https://<emri-juaj>.github.io/hap-pas-hapi/`
- **Redirect URLs:** e njëjta adresë

Pa këtë, lidhja në email-in e konfirmimit të çon te `localhost`. Llogaria konfirmohet njësoj, por faqja nuk hapet.

Sipas dëshirës, te **Authentication → Email Templates** mund t'i përktheni email-et në shqip.

## Siguria

- Çelësi në `config.js` është çelësi publik i Supabase dhe është menduar të jetë në faqe. Mbrojtjen e bëjnë rregullat e qasjes (RLS) në databazë.
- Prindi sheh vetëm fëmijët e vet. Terapisti sheh vetëm fëmijët ku e ka ftuar prindi. Pa llogari nuk lexohet asgjë.
- Prindi mund t'i shkarkojë të gjitha të dhënat (JSON dhe CSV) ose t'i fshijë nga **Profili**.
- Në planin falas të Supabase, projekti ndalet pas një jave pa përdorim. Për përdorim me fëmijë të vërtetë duhet plani me pagesë dhe një tekst pëlqimi i shqyrtuar sipas ligjit të Kosovës për mbrojtjen e të dhënave personale.

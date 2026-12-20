// Lidhja me databazën (Supabase). Çelësi "publishable" është menduar të jetë publik:
// mbrojtjen e të dhënave e bëjnë rregullat e qasjes (RLS) në vetë databazën.
window.HPH_CONFIG = {
  url: 'https://ofitizubjwbffoszyslz.supabase.co',
  key: 'sb_publishable__uQNKEx9YNPQMgbh9GhzFQ_HPpRcPkr',
  consentVersion: 'v2-2026-12',
  // Pagesat (Paddle). Sa kohë që paddleToken është bosh, ekrani i abonimit tregon çmimet dhe «Pagesat hapen së shpejti».
  billing: {
    paddleToken: '',          // «client-side token» nga Paddle → Developer tools → Authentication
    paddleEnv: 'production',  // 'sandbox' për prova
    trialDays: 14,
    prices: { month: '', year: '' },  // ID-të e çmimeve në Paddle (pri_…); çmimet sipas vendit vendosen te Paddle
    // çmimet që shfaqen para se të lidhet Paddle (dhe si rezervë)
    tiers: {
      A: { countries: ['Kosovë', 'Shqipëri', 'Maqedoni e Veriut', 'Mal i Zi', 'Luginë e Preshevës', 'Bosnjë e Hercegovinë'], month: '3,99 €', year: '34,99 €' },
      B: { countries: [], month: '7,99 €', year: '59,99 €' },
      C: { countries: ['Zvicër', 'Norvegji', 'Lihtenshtajn', 'Luksemburg', 'SHBA', 'Kanada', 'Australi', 'Emiratet e Bashkuara Arabe', 'Katar'], month: '9,99 €', year: '79,99 €' }
    }
  }
};

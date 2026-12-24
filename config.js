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
    // çmimet që shfaqen para se të lidhet Paddle (dhe si rezervë). Pronari caktoi 20 / 30 / 40 € në muaj (24.12.2026).
    // month bosh = për ato shtete del «Çmimi do të shpallet së shpejti»; B vlen për të gjitha shtetet që nuk përmenden.
    // year bosh = plani vjetor nuk shfaqet derisa pronari ta caktojë çmimin
    tiers: {
      A: { countries: ['Kosovë', 'Shqipëri', 'Maqedoni e Veriut', 'Mal i Zi', 'Serbi', 'Luginë e Preshevës', 'Bosnjë e Hercegovinë'], month: '20 €', year: '' },
      B: { countries: [], month: '30 €', year: '' },
      C: { countries: ['Zvicër', 'Norvegji', 'Lihtenshtajn', 'Luksemburg', 'SHBA', 'Kanada', 'Australi', 'Emiratet e Bashkuara Arabe', 'Katar'], month: '40 €', year: '' }
    }
  }
};

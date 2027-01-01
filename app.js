/* Hap pas Hapi — app-i për prindërit dhe fëmijët */
{
const D = window.HPH_DATA;
const C = window.HPH_CONFIG;
const I = D.I;
const $app = document.getElementById('app');
let sb = null;

/* ---------- ndihmës ---------- */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 48 48" aria-hidden="true"><path d="${I[n] || I.star}"/></svg>`;
const smile = (cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#F2B33D"/><circle cx="8.5" cy="10" r="1.4" fill="#1E2B3A"/><circle cx="15.5" cy="10" r="1.4" fill="#1E2B3A"/><path d="M7.5 14c2.5 3 6.5 3 9 0" stroke="#1E2B3A" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;
const pad = (n) => (n < 10 ? '0' : '') + n;
const ymd = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dmy = (s) => { if (!s) return ''; const d = new Date(s); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`; };
const weekStart = (d = new Date()) => { const x = new Date(d); const k = (x.getDay() + 6) % 7; x.setDate(x.getDate() - k); return ymd(x); };
const addDays = (s, n) => { const [y, m, dd] = s.split('-').map(Number); const d = new Date(y, m - 1, dd + n); return ymd(d); };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickN = (a, n, not = []) => shuffle(a.filter((x) => !not.includes(x))).slice(0, n);
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
const ageText = (b) => { if (!b) return ''; const d = new Date(b), n = new Date(); let m = (n.getFullYear() - d.getFullYear()) * 12 + n.getMonth() - d.getMonth(); if (n.getDate() < d.getDate()) m--; return m < 0 ? '' : `${Math.floor(m / 12)} vjeç e ${m % 12} muaj`; };
const store = { get(k, f) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : f; } catch (e) { return f; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* pa hapësirë */ } } };

const TR = (m) => window.HPH_I18N.t(m);
function toast(m) { m = TR(m); const t = document.getElementById('toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 3200); }

const ERR = [
  [/invalid login credentials/i, 'Email-i ose fjalëkalimi nuk është i saktë.'],
  [/email not confirmed/i, 'Konfirmoni email-in para se të hyni: hapni lidhjen që ju dërguam.'],
  [/already registered|already been registered/i, 'Ky email ka tashmë llogari. Hyni me fjalëkalimin tuaj.'],
  [/password should be at least|at least 6/i, 'Fjalëkalimi duhet të ketë të paktën 8 shenja.'],
  [/should be different from the old/i, 'Fjalëkalimi i ri duhet të jetë i ndryshëm nga i vjetri.'],
  [/session missing|session_not_found/i, 'Kjo lidhje ka skaduar ose është përdorur një herë. Kërkoni një lidhje të re te «Kam harruar fjalëkalimin».'],
  [/rate limit|too many/i, 'Shumë përpjekje. Provoni pas pak minutash.'],
  [/fetch|network/i, 'Nuk ka lidhje me internetin. Provoni përsëri.']
];
const errText = (e) => { const m = (e && (e.message || e.error_description)) || String(e); for (const [r, t] of ERR) if (r.test(m)) return t; return m; };

const VOICE = window.HPH_VOICE;
/* ---------- gjuha e lojërave (veç nga gjuha e app-it) ---------- */
// lojërat që nuk varen nga tingujt e shqipes: gati në anglisht dhe gjermanisht
const GL_GAMES = ['me-trego', 'pjeset-trupit', 'madh-vogel', 'pak-shume', 'loja-motit', 'cka-nuk-shkon', 'radhit-hapat', 'si-ndihet', 'bej-si-une', 'imitim-objekte',
  'zerat-kafsheve', 'emerto', 'kerko-me-figure', 'rendit-dy-here', 'bej-te-kunderten', 'prit-sinjalin', 'ku-po-shikon', 'tregoja-mamit', 'cfare-u-zhduk', 'ndiq-vijen', 'prek-e-shiko', 'trego-historine', 'ngjyros', 'degjo-ngjyros', 'dyqani', 'tregimi-im', 'fjalet-para'];
const gameLang = () => (S.child && S.child.game_lang) || 'sq';
const gameOk = (id) => gameLang() === 'sq' || GL_GAMES.includes(id) || (window.HPH_GL_MODULES || []).includes(id);
const GT = (t) => (gameLang() === 'sq' ? t : window.HPH_I18N.t(t, 'g-' + gameLang()));
function speak(t) {
  t = GT(t);
  if (S.child && S.child.sound_on === false) return false;
  if (!VOICE.hasVoice()) return false;
  VOICE.say(t); return true;
}
const fx = (k) => { if (!S.child || S.child.sound_on !== false) VOICE.fx[k](); };

/* ---------- gjendja ---------- */
const S = {
  view: 'loading', authTab: 'login', authMsg: '', authErr: '', busy: false,
  user: null, profile: null, children: [], roles: {}, childId: null, child: null,
  tab: 'sot', domains: [], games: [], dp: [], sp: [], reports: [], tokens: 0,
  sched: [], schedDone: [], week: weekStart(), tasks: [], marks: [], members: [], hasConsent: true,
  kid: { screen: 'home' }, game: null, report: null, invite: null, aac: []
};
const role = () => S.roles[S.childId] || 'parent';
const isParent = () => role() === 'parent';
const ageMonths = (b) => { if (!b) return null; const d = new Date(b), n = new Date(); let m = (n.getFullYear() - d.getFullYear()) * 12 + n.getMonth() - d.getMonth(); if (n.getDate() < d.getDate()) m--; return m; };
const bandByAge = (c) => { const m = ageMonths(c && c.birth_date); if (m == null) return null; return (D.BANDS.find((b) => m >= b.min && m <= b.max) || D.BANDS[1]).id; };
const bandOf = (c = S.child) => (c && c.track) || bandByAge(c) || 'b2';
const bandInfo = (id = bandOf()) => D.BANDS.find((b) => b.id === id);
const bandGames = (band = bandOf()) => S.games.filter((g) => GEN[g.id] && gameOk(g.id) && (D.GAME_BANDS[g.id] || []).includes(band));

/* ---------- kutia e daljes: provat ruhen edhe pa internet ---------- */
let outbox = store.get('hph-outbox', []);
let flushing = false;
function endSession(g) { if (!g || !g.sessionId || S.demo || g.ended) return; g.ended = true; outbox.push({ t: 'sessions', row: { id: g.sessionId }, upd: { ended_at: new Date().toISOString() } }); store.set('hph-outbox', outbox); flush(); }
function enqueue(t, row) { if (S.demo) return; outbox.push({ t, row }); store.set('hph-outbox', outbox); flush(); }
async function flush() {
  if (flushing || !sb || !S.user) return; flushing = true;
  try {
    while (outbox.length) {
      const { t, row, upd } = outbox[0];
      const { error } = upd ? await sb.from(t).update(upd).eq('id', row.id) : await sb.from(t).insert(row);
      if (error && (/fetch|network/i.test(error.message) || !navigator.onLine)) break;
      if (error && !/duplicate key/i.test(error.message)) console.warn('U hodh një rresht që databaza nuk e pranoi:', t, error.message);
      outbox.shift(); store.set('hph-outbox', outbox);
    }
  } finally { flushing = false; }
}
addEventListener('online', flush);

/* ---------- nisja ---------- */
async function boot() {
  if (!window.supabase || !window.supabase.createClient) { $app.innerHTML = `<div class="boot"><p>Nuk u ngarkua lidhja me databazën. Kontrolloni internetin dhe rifreskoni faqen.</p></div>`; return; }
  // Lidhja nga email-i: lexohet para krijimit të klientit, sepse ai e pastron adresën.
  const link = new URLSearchParams(location.hash.replace(/^#/, ''));
  S.recover = link.get('type') === 'recovery' && !!link.get('access_token');
  const linkErr = link.get('error_code') || link.get('error');
  if (linkErr) history.replaceState(null, '', location.pathname + location.search);
  sb = window.supabase.createClient(C.url, C.key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  watchErrors();
  const q = new URLSearchParams(location.search);
  // nga faqet publike: gjuha e zgjedhur atje (?gj=en); prova pa llogari hapet me #prove
  if (window.HPH_I18N.LANGS.some(([k]) => k === q.get('gj'))) { window.HPH_I18N.setLang(q.get('gj')); q.delete('gj'); const rest = q.toString(); history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash); }
  if (q.get('ftesa')) { sessionStorage.setItem('hph-ftesa', q.get('ftesa')); history.replaceState(null, '', location.pathname + location.hash); }
  sb.auth.onAuthStateChange((ev, session) => {
    if (ev === 'PASSWORD_RECOVERY') { S.recover = true; S.view = 'newpass'; render(); }
    if (ev === 'SIGNED_OUT') { try { sessionStorage.removeItem('hph-siprind'); } catch (e) {} Object.assign(S, { asParent: false, adminUser: null, admin: null, user: null, children: [], child: null, childId: null }); S.view = 'auth'; render(); }
  });
  const { data } = await sb.auth.getSession();
  if (data.session && S.recover) { S.user = data.session.user; S.view = 'newpass'; render(); return; }
  if (data.session) { await afterLogin(data.session); return; }
  if (location.hash === '#prove') { history.replaceState(null, '', location.pathname + location.search); A.demo(); return; }
  if (linkErr || S.recover) { S.recover = false; S.authTab = 'login'; S.authMsg = 'Kjo lidhje ka skaduar ose është përdorur një herë. Kërkoni një lidhje të re te «Kam harruar fjalëkalimin».'; }
  S.view = 'auth'; render();
}

async function afterLogin(session) {
  S.user = session.user;
  const tok = sessionStorage.getItem('hph-ftesa');
  if (tok) {
    const { error } = await sb.rpc('accept_invitation', { p_token: tok });
    sessionStorage.removeItem('hph-ftesa');
    toast(error ? errText(error) : 'Ftesa u pranua. Tani e shihni fëmijën.');
  }
  const [{ data: prof }, { data: doms }, { data: games }] = await Promise.all([
    sb.from('profiles').select('*').eq('id', S.user.id).maybeSingle(),
    sb.from('domains').select('*').order('sort'),
    sb.from('games').select('*').eq('active', true)
  ]);
  if (prof?.ui_lang && prof.ui_lang !== window.HPH_I18N.lang) { let mine = null; try { mine = localStorage.getItem('hph-lang-set'); } catch (e) {} if (!mine) window.HPH_I18N.setLang(prof.ui_lang); }
  S.profile = prof; S.domains = doms || []; S.games = games || [];
  if (prof?.role === 'admin') { let ap = null; try { ap = sessionStorage.getItem('hph-siprind'); } catch (e) {}
    if (ap) { await enterParent(); flush(); return; }
    S.view = 'admin'; render(); await loadAdmin(); flush(); return; }
  await loadAccess();
  await loadChildren();
  setTimeout(() => detectRegion().catch(() => {}), 2500);
  flush();
}

/* Administratori e shikon app-in si prind, me një fëmijë prove që nuk hyn në statistika. */
async function enterParent() {
  S.asParent = true; S.admin = null; S.adminChild = null; S.tab = 'sot'; S.view = 'loading'; try { sessionStorage.setItem('hph-siprind', '1'); } catch (e) {}
  render(); await loadAccess();
  const { data: mem, error } = await sb.from('child_members').select('child_id,role').eq('user_id', S.user.id);
  if (!error && !(mem || []).length) {
    const id = uuid(), y = new Date().getFullYear() - 4;
    const { error: e1 } = await sb.from('children').insert({ id, name: 'Provë', birth_date: `${y}-06-01`, track: 'b2', communication: [], likes: [], motivators: [] });
    if (e1) { toast(errText(e1)); leaveParent(); return; }
    await sb.from('consents').insert({ child_id: id, version: window.HPH_CONFIG.consentVersion });
    await sb.from('schedule_items').insert(D.DEFAULT_SCHEDULE.map(([label, ic], n) => ({ child_id: id, label, icon: ic, sort: n })));
  }
  await loadChildren();
}
async function leaveParent() {
  S.asParent = false; try { sessionStorage.removeItem('hph-siprind'); } catch (e) {}
  Object.assign(S, { game: null, child: null, childId: null, children: [], roles: {}, view: 'admin', admin: null }); document.body.classList.remove('no-anim');
  render(); await flush(); await loadAdmin();
}
const asParentBar = () => `<div class="siprind noprint"><div class="row"><span class="spacer"><b>Pamja e prindit</b><br><span class="small">Provë, jashtë statistikave</span></span><button class="btn btn-s" style="min-height:42px" data-a="leaveParent">Kthehu te Admin</button></div>
  ${S.view === 'parent' && isParent() ? `<div class="admf"><span class="small">Mosha:</span>${D.BANDS.map((b) => `<button class="${bandOf() === b.id ? 'on' : ''}" data-a="proveMosha" data-v="${b.id}">${esc(b.short)}</button>`).join('')}<button data-a="abonimi">Faqja e abonimit</button></div>` : ''}</div>`;
async function loadChildren(selectId) {
  const [{ data: kids, error }, { data: mem }] = await Promise.all([
    sb.from('children').select('*').order('created_at'),
    sb.from('child_members').select('child_id,role').eq('user_id', S.user.id)
  ]);
  if (error) { toast(errText(error)); }
  S.roles = Object.fromEntries((mem || []).map((m) => [m.child_id, m.role]));
  // administratori si prind: vetëm fëmijët e vet të provës, kurrë ata me «Qasje për ndihmë»
  S.children = S.asParent ? (kids || []).filter((c) => S.roles[c.id]) : kids || [];
  if (!S.children.length) { S.view = S.profile?.role === 'therapist' ? 'waiting' : 'newchild'; render(); return; }
  const last = selectId || store.get('hph-child', null);
  S.childId = S.children.some((c) => c.id === last) ? last : S.children[0].id;
  await loadChild();
}

async function loadChild() {
  store.set('hph-child', S.childId);
  S.child = S.children.find((c) => c.id === S.childId);
  document.body.classList.toggle('no-anim', S.child.animations_on === false);
  sb.rpc('child_access', { p_child: S.childId }).then(({ data }) => { const was = S.childOk; S.childOk = data !== false; if (was !== S.childOk && S.view === 'parent') render(); });
  VOICE.setLang(gameLang());
  VOICE.setChild(sb, S.childId, S.child.sound_on).then(() => { if (S.view === 'zeri' || (S.view === 'parent' && S.tab === 'profili')) render(); }).catch(() => {});
  const id = S.childId, today = ymd();
  const [dp, sp, rep, tok, sched, log, tasks, cons, rew, qs, gr, gl] = await Promise.all([
    sb.from('domain_progress').select('*').eq('child_id', id),
    sb.from('skill_progress').select('*').eq('child_id', id),
    sb.from('reports').select('id,created_at,period_end,summary').eq('child_id', id).order('created_at', { ascending: false }).limit(12),
    sb.from('tokens').select('id', { count: 'exact', head: true }).eq('child_id', id).is('redeemed_at', null),
    sb.from('schedule_items').select('*').eq('child_id', id).eq('active', true).order('sort'),
    sb.from('schedule_log').select('item_id').eq('child_id', id).eq('day', today),
    sb.from('tasks').select('*').eq('child_id', id).eq('week_start', S.week).order('created_at'),
    sb.from('consents').select('id', { count: 'exact', head: true }).eq('child_id', id).eq('version', window.HPH_CONFIG.consentVersion),
    sb.from('tokens').select('source').eq('child_id', id).like('source', `orari:%:${today}`),
    sb.from('questionnaires').select('*').eq('child_id', id).order('created_at', { ascending: false }).limit(10),
    sb.from('support_grants').select('expires_at').eq('child_id', id).gt('expires_at', new Date().toISOString()).maybeSingle(),
    sb.from('goals').select('*').eq('child_id', id).order('created_at')
  ]);
  S.dp = dp.data || []; S.sp = sp.data || []; S.reports = rep.data || [];
  S.tokens = tok.count || 0; S.sched = sched.data || []; S.schedDone = (log.data || []).map((x) => x.item_id);
  S.quests = qs.data || []; S.grant = gr.data ? gr.data.expires_at : null;
  S.goals = gl.data || []; await loadGoalTrials();
  S.schedRewarded = new Set((rew.data || []).map((x) => x.source.split(':')[1]));
  S.tasks = tasks.data || [];
  S.hasConsent = role() !== 'parent' || (cons.count || 0) > 0;
  const ids = S.tasks.map((t) => t.id);
  S.marks = ids.length ? ((await sb.from('task_marks').select('*').in('task_id', ids)).data || []) : [];
  if (S.view !== 'kid') S.view = S.hasConsent ? 'parent' : 'consent';
  render();
}

/* ---------- vizatimi ---------- */
let lastView = '';
function afterRender() {
  const g = S.game; if (!g || g.done || S.view !== 'kid') return;
  if (g.items[g.idx] && g.items[g.idx].type === 'paint' && g.items[g.idx].art) mountPaint(g, g.items[g.idx]);
  const it = g.items[g.idx]; if (!it || g.lock) return;
  if (it.type === 'gonogo' && !g.tmo) g.tmo = setTimeout(() => onGoNoGo(false), it.ms);
  if (it.type === 'memory' && it.phase === 'show' && !g.tmo) g.tmo = setTimeout(() => { g.tmo = null; it.phase = 'ask'; render(); speak(it.ask); }, it.ms);
  if (it.type === 'trace') setupTrace(it);
  if (it.type === 'drag') setupDrag(it);
  if (it.type === 'parent' && hasVid(it) && !g.vrec) mountVid(it, false);
}
function render() {
  const v = S.view;
  if (v !== lastView) { lastView = v; window.scrollTo(0, 0); }
  const html = v === 'auth' ? vAuth() : v === 'demo' ? vDemo() : v === 'katalogu' ? vKatalogu() : v === 'admin' ? vAdmin() : v === 'abonimi' ? vAbonimi() : v === 'goalForm' ? vGoalForm() : v === 'adminChild' ? vAdminChild() : v === 'newpass' ? vNewPass() : v === 'newchild' ? vChildForm(null) : v === 'consent' ? vConsent()
    : v === 'parent' ? vParent() : v === 'zeri' ? vZeri() : v === 'orariEdit' ? vOrariEdit() : v === 'pyetesori' ? vPyetesori() : v === 'pyetesoriR' ? vPyetesoriR() : v === 'logoform' ? vLogoForm() : v === 'kid' ? vKid() : v === 'report' ? vReport()
    : v === 'waiting' ? `<div class="auth stack"><div class="logo"><img src="icon.svg" alt="">Hap pas Hapi</div><div class="card stack"><h2>Ende asnjë fëmijë</h2><p class="muted">Si terapist, i shihni fëmijët kur prindi ju fton. Hapni lidhjen e ftesës që ju dërgoi prindi, pastaj hyni me këtë llogari.</p></div><button class="btn btn-g" data-a="signOut">Dil nga llogaria</button></div>`
    : `<div class="boot"><p>Po hapet…</p></div>`;
  $app.innerHTML = (S.asParent && ['parent', 'newchild', 'consent'].includes(v) ? asParentBar() : v === 'kid' && S.demo && S.demo.admin ? katBar() : '') + html;
  $app.className = v === 'kid' ? 'kid' : '';
  if (v !== 'kid') window.HPH_I18N.apply($app);
  else if (gameLang() !== 'sq') window.HPH_I18N.apply($app, 'g-' + gameLang());
  const f = $app.querySelector('[autofocus]'); if (f) f.focus();
  afterRender();
}

/* hyrja */
const pageHref = (p) => (window.HPH_I18N.lang === 'sq' ? `${p}.html` : `${p}-${window.HPH_I18N.lang}.html`);
const polHref = () => (window.HPH_I18N.lang === 'sq' ? 'politika.html' : `politika-${window.HPH_I18N.lang}.html`);
function langChips() {
  return `<div class="langchips" role="group" aria-label="Gjuha" data-notr>${window.HPH_I18N.LANGS.map(([k, n]) => `<button class="${window.HPH_I18N.lang === k ? 'on' : ''}" data-a="lang" data-v="${k}" lang="${k}">${n}</button>`).join('')}</div>`;
}
// Fusha e fjalëkalimit me butonin «Shfaq / Fshih»; ndryshohet drejt në faqe, që të mos humbet ajo që është shkruar.
const EYE = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="off" d="M4 20L20 4"/></svg>';
const pwInput = (ac, focus) => `<span class="pw"><input type="password" name="password" autocomplete="${ac}" minlength="8" autocapitalize="none" spellcheck="false" required ${focus ? 'autofocus' : ''}><button type="button" class="pw-eye" data-pw aria-label="${TR('Shfaq fjalëkalimin')}" aria-pressed="false">${EYE}</button></span>`;
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('[data-pw]'); if (!b) return;
  e.preventDefault();
  const i = b.parentElement.querySelector('input'), show = i.type === 'password';
  i.type = show ? 'text' : 'password';
  b.setAttribute('aria-pressed', String(show)); b.setAttribute('aria-label', TR(show ? 'Fshih fjalëkalimin' : 'Shfaq fjalëkalimin'));
});
function vAuth() {
  const login = S.authTab === 'login', reset = S.authTab === 'reset';
  return `<div class="auth stack">
    ${langChips()}
    <div class="logo"><img src="icon.svg" alt="">Hap pas Hapi</div>
    <p class="muted">Lojëra, orari i ditës dhe ecuria e fëmijës, në një vend.</p>
    ${reset ? '' : `<div class="tabs2" role="tablist"><button role="tab" class="${login ? 'on' : ''}" data-a="authTab" data-v="login">Hyr</button><button role="tab" class="${!login ? 'on' : ''}" data-a="authTab" data-v="signup">Hap llogari</button></div>`}
    <form class="card stack" data-f="${reset ? 'reset' : login ? 'login' : 'signup'}" novalidate>
      ${reset ? '<h2>Rivendos fjalëkalimin</h2><p class="muted small">Shkruani email-in. Do t\u2019ju dërgojmë një lidhje për fjalëkalim të ri.</p>' : ''}
      ${!login && !reset ? `<label class="f">Emri juaj<input type="text" name="name" autocomplete="name" required></label>
        <label class="f">Jam<select name="role"><option value="parent">Prind</option><option value="therapist">Terapist / logoped</option></select></label>` : ''}
      <label class="f">Email<input type="email" name="email" autocomplete="email" required autofocus></label>
      ${reset ? '' : `<label class="f">Fjalëkalimi${pwInput(login ? 'current-password' : 'new-password')}</label>`}
      ${S.authErr ? `<p class="err">${esc(S.authErr)}</p>` : ''}
      ${S.authMsg ? `<p class="muted" id="authmsg" style="font-weight:800">${esc(S.authMsg)}</p>` : ''}
      <button class="btn btn-p" ${S.busy ? 'disabled' : ''}>${reset ? 'Dërgo lidhjen' : login ? 'Hyr' : 'Hap llogarinë'}</button>
      ${login ? '<button type="button" class="btn btn-g" data-a="authTab" data-v="reset">Kam harruar fjalëkalimin</button>' : ''}
      ${reset ? '<button type="button" class="btn btn-g" data-a="authTab" data-v="login">Kthehu te hyrja</button>' : ''}
    </form>
    ${reset ? '' : `<div class="card stack demo-cta"><h2>Provo pa llogari</h2><p class="muted small">Luani disa lojëra dhe një kontroll të shkurtër me fëmijën, për të parë si funksionon app-i. Asgjë nuk ruhet.</p>
      <button type="button" class="btn btn-s" data-a="demo">Provo tani</button></div>`}
    <a class="btn btn-g" style="text-decoration:none" href="${pageHref('rreth')}">Çka është Hap pas Hapi dhe sa kushton</a>
    <p class="muted small" style="text-align:center"><a href="${polHref()}">Politika e privatësisë</a> · <a href="${termsHref()}">Kushtet e përdorimit</a> · <a href="${pageHref('kthimi')}">Kthimi i parave</a> · <a href="foto-burimet.html">Burimet e fotove</a></p>
  </div>`;
}
/* ---------- paneli i administratorit: numra të përgjithshëm, pa të dhëna të fëmijëve ---------- */
async function loadAdmin() {
  const [o, u, k, st, ins, rg, sbs, ers, pp2] = await Promise.all([sb.rpc('admin_overview'), sb.rpc('admin_users'), sb.rpc('admin_children'), sb.rpc('admin_stats'), sb.rpc('admin_insights'), sb.rpc('admin_regions'), sb.rpc('admin_subs'), sb.rpc('admin_errors'), sb.rpc('admin_people')]);
  const e = o.error || u.error || k.error || st.error || ins.error || rg.error;
  if (e) { S.admin = { error: errText(e) }; render(); return; }
  S.admin = { o: o.data, users: (pp2 && Array.isArray(pp2.data) && pp2.data) || u.data || [], kids: k.data || [], st: st.data || {}, ins: ins.data || {}, rg: rg.data || {}, subs: (sbs && sbs.data) || {}, errs: (ers && ers.data) || {} }; render();
}
function vAdmin() {
  const go = `<div class="noprint stack" style="flex:none;padding:4px 0 8px;gap:8px"><button class="btn btn-p btn-big" style="width:100%" data-a="katalogu">${icon('cards')} Shiko të gjitha lojërat</button><button class="btn btn-s" style="width:100%" data-a="enterParent">${icon('face')} Hyr si prind</button></div>`;
  const top = `<div class="top"><div class="logo spacer"><img src="icon.svg" alt="">Admin</div><button class="btn btn-g" style="min-height:44px" data-a="adminReload">Rifresko</button><button class="btn btn-g" style="min-height:44px" data-a="signOut">Dil</button></div>`;
  const A = S.admin;
  if (!A) return top + '<div class="content"><p class="muted">Po hapet…</p></div>';
  if (A.error) return top + `<div class="content"><p class="err">${esc(A.error)}</p></div>`;
  const o = A.o; const k = (n, l, go2, v2) => go2 ? `<button data-a="${go2}" data-v="${v2}"><b>${n ?? 0}</b><span>${l} ›</span></button>` : `<div><b>${n ?? 0}</b><span>${l}</span></div>`;
  const wk = o.weekly || []; const mx = Math.max(1, ...wk.map((x) => x.sessions));
  const chart = wk.map((x) => `<div class="wbar"><i style="height:${Math.round(100 * x.sessions / mx)}%"></i><span>${x.w.slice(8, 10)}.${x.w.slice(5, 7)}</span><em>${x.sessions}</em></div>`).join('');
  const games = (o.top_games_30d || []).map((g) => `<tr><td>${esc(g.name)}</td><td>${g.n}</td><td>${g.solo}%</td></tr>`).join('');
  const roleL = { parent: 'Prind', therapist: 'Terapist', admin: 'Admin' };
  const ageM = (m) => m == null ? 'mosha e panjohur' : m < 24 ? `${m} muaj` : `${Math.floor(m / 12)} vjeç${m % 12 ? ' e ' + (m % 12) + ' muaj' : ''}`;
  const kidsF = S.adminKidF === 'aktive' ? A.kids.filter((c) => c.last_activity && Date.now() - new Date(c.last_activity) < 7 * 864e5) : A.kids;
  const kids = kidsF.map((c) => `<div class="kidrow"><div class="row"><b class="spacer">${esc(c.code)}</b>${c.grant_until ? `<span class="badge b-ok">qasje deri ${dmy(c.grant_until)}</span>` : ''}</div>
    <div class="muted small">${ageM(c.age_months)}${c.has_therapist ? ' · me terapist' : ''} · prindi: ${esc(c.parent_emails || '—')}</div>
    <div class="muted small">${c.trials} përgjigje · ${c.sessions} seanca${c.solo_pct != null ? ` · ${c.solo_pct}% pa ndihmë` : ''}${c.last_activity ? ' · aktiv ' + dmy(c.last_activity) : ''}</div>
    <div class="row" style="gap:14px;margin-top:6px">${c.grant_until ? `<button class="btn btn-s" style="min-height:40px" data-a="adminOpen" data-v="${c.id}">Hap</button>` : ''}<button class="linkbtn danger" data-a="adminDelChild" data-v="${c.id}">Fshi fëmijën</button></div></div>`).join('');
  const B = { ...adminStats(A), ...adminInsights(A), ...adminRegions(A) };
  const ER = A.errs || {};
  B.errs = `<div class="card stack"><h2>Gabimet në pajisjet e përdoruesve (7 ditë)</h2>${ER.n7 ? `<p class="muted small">${ER.n7} gabime te ${ER.users7 || 0} përdorues.</p>${(ER.top || []).map((x) => `<div class="gamerow"><span class="spacer small"><b>${esc(x.msg)}</b><br><span class="muted">${x.n}× · ${x.users} përdorues · ${esc(x.view || '')} · ${esc(x.ver || '')} · ${dmy(x.last)}</span></span></div>`).join('')}` : '<p class="muted small">Asnjë gabim. ✓</p>'}</div>`;
  const SB = A.subs || {};
  B.subs = `<div class="card stack"><h2>Abonimet</h2><div class="kpis">${k(SB.active, 'aktive', 'adminList', 'abonuar')}${k(SB.trial, 'në provë', 'adminList', 'prove')}${k(SB.ending_7d, 'prova mbaron (7 ditë)', 'adminList', 'provembaron')}${k(SB.trial_ended, 'prova mbaroi pa abonim', 'adminList', 'provembaroi')}</div>
    <p class="muted small">${SB.month || 0} mujore · ${SB.year || 0} vjetore · ${SB.past_due || 0} me pagesë të dështuar · ${SB.canceled || 0} të anuluara${Object.keys(SB.by_country || {}).length ? ' · ' + Object.entries(SB.by_country).map(([c, n]) => `${esc(c)} ${n}`).join(', ') : ''}</p>
    <p class="muted small">${BILL.paddleToken ? 'Pagesat janë të lidhura me Paddle.' : 'Pagesat ende nuk janë lidhur: prindërit shohin çmimet dhe «Pagesat hapen së shpejti».'}</p></div>`;
  B.users = `<div class="card stack"><h2>Përdoruesit</h2><div class="kpis">${k(o.users, 'gjithsej', 'adminList', 'te')}${k(o.parents, 'prindër', 'adminList', 'prind')}${k(o.therapists, 'terapistë', 'adminList', 'terapist')}${k(o.new_users_7d, 'të rinj (7 ditë)', 'adminList', 'rinj')}</div>
      <p class="muted small">${o.new_users_30d} të rinj në 30 ditë · ${o.unconfirmed} pa e konfirmuar emailin · ${o.admins} admin</p></div>`;
  B.usage = `<div class="card stack"><h2>Përdorimi</h2><div class="kpis">${k(o.children, 'fëmijë', 'adminKids', 'te')}${k(o.active_children_7d, 'aktivë (7 ditë)', 'adminKids', 'aktive')}${k(o.sessions_7d, 'seanca (7 ditë)', 'adminTab', 'perdorimi')}${k(o.trials_30d, 'përgjigje (30 ditë)', 'adminTab', 'lojerat')}</div>
      <p class="muted small">${o.active_children_30d} fëmijë aktivë në 30 ditë · ${o.children_with_therapist} me terapist · ${o.tests_total} kontrolle · ${o.reports_total} raporte · ${o.questionnaires_total} pyetësorë · ${o.voice_clips} regjistrime zanore</p></div>`;
  B.sessions = `<div class="card stack"><h2>Seancat javë pas jave</h2><div class="wchart">${chart}</div></div>`;
  B.topGames = `<div class="card stack"><h2>Lojërat më të luajtura (30 ditë)</h2>${games ? `<table class="lt"><thead><tr><th>Loja</th><th>Përgj.</th><th>Pa ndihmë</th></tr></thead><tbody>${games}</tbody></table>` : '<p class="muted small">Ende asnjë lojë.</p>'}</div>`;
  B.kids = `<div class="card stack noprint"><h2>Fëmijët</h2><div class="admf">${[['te', 'Të gjithë'], ['aktive', 'Aktivë (7 ditë)']].map(([f, l]) => `<button class="${(S.adminKidF || 'te') === f ? 'on' : ''}" data-a="adminKids" data-v="${f}">${l}</button>`).join('')}</div>${kids || '<p class="muted small">Asnjë fëmijë këtu.</p>'}
      <p class="muted small">Fëmijët shfaqen me kod, pa emër. «Hap» shfaqet vetëm kur prindi ka dhënë «Qasje për ndihmë» nga Profili.</p></div>`;
  B.accounts = adminAccounts(A, ageM);
  const T = S.adminTab || 'permbledhja';
  const groups = { permbledhja: ['subs', 'errs', 'users', 'usage', 'funnel', 'progress', 'sessions'], perdorimi: ['activeWeekly', 'retention', 'when', 'features'],
    lojerat: ['topGames', 'hard', 'domains', 'modes', 'help', 'bands'], rajonet: ['vendet', 'rajonet', 'komunat'], raporte: ['monthly', 'space'], femijet: ['kids'], llogarite: ['accounts'] };
  const tabs = [['permbledhja', 'Përmbledhja'], ['perdorimi', 'Përdorimi'], ['lojerat', 'Lojërat'], ['rajonet', 'Rajonet'], ['raporte', 'Raportet'], ['femijet', 'Fëmijët'], ['llogarite', 'Përdoruesit']];
  return top + go + `<div class="admtabs noprint" role="tablist">${tabs.map(([k2, l]) => `<button role="tab" class="${T === k2 ? 'on' : ''}" data-a="adminTab" data-v="${k2}">${l}</button>`).join('')}</div>
    <div class="content stack admin">${groups[T].map((g) => B[g] || '').join('')}</div>`;
}

/* Përdoruesit: lista me filtra dhe kartela e secilit. Fëmijët shihen vetëm me kod. */
const U_FILT = [['te', 'Të gjithë', () => true], ['prind', 'Prindër', (u) => u.role === 'parent'], ['terapist', 'Terapistë', (u) => u.role === 'therapist'], ['rinj', 'Të rinj (7 ditë)', (u) => Date.now() - new Date(u.created_at) < 7 * 864e5],
  ['pakonf', 'Pa konfirmuar', (u) => !u.confirmed], ['prove', 'Në provë', (u) => u.sub_status === 'trialing' && new Date(u.trial_ends_at) > Date.now()], ['provembaron', 'Prova mbaron (7 ditë)', (u) => u.sub_status === 'trialing' && new Date(u.trial_ends_at) > Date.now() && new Date(u.trial_ends_at) - Date.now() < 7 * 864e5],
  ['provembaroi', 'Prova mbaroi', (u) => u.sub_status === 'trialing' && new Date(u.trial_ends_at) <= Date.now()], ['abonuar', 'Me abonim', (u) => u.sub_status === 'active']];
const ROLE_L = { parent: 'Prind', therapist: 'Terapist', admin: 'Admin' };
const dmyh = (t) => `${dmy(t)}, ${new Date(t).toLocaleTimeString('sq', { hour: '2-digit', minute: '2-digit', hour12: false })}`;
function subText(u) {
  if (u.role === 'therapist') return 'Falas (terapist)'; if (u.role === 'admin') return 'Falas (admin)'; if (!u.sub_status) return 'Pa abonim';
  if (u.sub_status === 'trialing') return new Date(u.trial_ends_at) > Date.now() ? `Prova falas deri më ${dmy(u.trial_ends_at)}` : `Prova mbaroi më ${dmy(u.trial_ends_at)}`;
  const p = u.sub_plan === 'year' ? 'vjetor' : u.sub_plan === 'month' ? 'mujor' : ''; const e = u.current_period_end ? ` · deri më ${dmy(u.current_period_end)}` : '';
  return ({ active: 'Aktiv', past_due: 'Pagesa dështoi', canceled: 'I anuluar' }[u.sub_status] || u.sub_status) + (p ? ' · ' + p : '') + e;
}
function adminAccounts(A, ageM) {
  const u = S.adminUser && A.users.find((x) => x.id === S.adminUser);
  if (u) {
    const line = (l, v) => `<div class="gamerow"><span class="muted small" style="width:42%">${l}</span><b class="spacer small" style="word-break:break-word">${v}</b></div>`;
    const n = (v) => Number(v) || 0; const lang = { sq: 'Shqip', en: 'Anglisht', de: 'Gjermanisht' };
    const kids = (u.kids || []).map((m) => { const c = A.kids.find((x) => x.id === m.id);
      return `<div class="kidrow"><div class="row"><b class="spacer">${esc(m.code)}</b><span class="badge b-none">${m.role === 'therapist' ? 'si terapist' : 'si prind'}</span></div><div class="muted small">${c ? `${ageM(c.age_months)} · ${c.trials} përgjigje · ${c.sessions} seanca${c.solo_pct != null ? ` · ${c.solo_pct}% pa ndihmë` : ''}${c.has_therapist ? ' · me terapist' : ''}${c.last_activity ? ' · aktiv ' + dmy(c.last_activity) : ''}` : 'Fëmijë prove, nuk hyn në statistika'}</div>${c && c.grant_until ? `<button class="btn btn-s" style="min-height:40px;margin-top:6px" data-a="adminOpen" data-v="${c.id}">Hap (qasje për ndihmë)</button>` : ''}</div>`; }).join('');
    return `<button class="btn btn-g noprint" data-a="adminUser" data-v="">${icon('back')} Te lista</button>
      <div class="card stack"><h2>${esc(u.full_name || 'Pa emër')}</h2><p class="muted" style="word-break:break-all">${esc(u.email)}</p><div><span class="badge b-ok">${ROLE_L[u.role] || '—'}</span> ${u.confirmed ? '' : '<span class="badge b-low">email-i pa konfirmuar</span>'}</div>
        ${line('U regjistrua', dmyh(u.created_at))}${line('Hyrja e fundit', u.last_sign_in_at ? dmyh(u.last_sign_in_at) : 'Ende asnjë')}${line('Loja e fundit', u.last_activity ? dmyh(u.last_activity) : 'Ende asnjë')}
        ${line('Vendi', esc([u.region, u.country].filter(Boolean).join(', ') || 'I panjohur'))}${line('Gjuha e app-it', lang[u.ui_lang] || 'Shqip')}${line('Abonimi', esc(subText(u)))}</div>
      <div class="card stack"><h2>Përdorimi</h2><div class="kpis"><div><b>${n(u.sessions)}</b><span>seanca</span></div><div><b>${n(u.sessions_30d)}</b><span>seanca (30 ditë)</span></div><div><b>${n(u.days)}</b><span>ditë me lojë</span></div><div><b>${n(u.trials)}</b><span>përgjigje</span></div></div>
        <p class="muted small">${n(u.tests)} kontrolle · ${n(u.reports)} raporte · ${n(u.invites)} ftesa të dërguara, ${n(u.invites_ok)} të pranuara · ${n(u.errors_7d)} gabime në pajisje (7 ditë)</p></div>
      <div class="card stack"><h2>${u.role === 'therapist' ? 'Fëmijët me të cilët punon' : 'Fëmijët'}</h2>${kids || `<p class="muted small">${u.role === 'therapist' ? 'Ende asnjë. Terapisti i sheh fëmijët vetëm kur e fton prindi.' : 'Ende asnjë fëmijë.'}</p>`}<p class="muted small">Emrat e fëmijëve nuk shfaqen. Të dhënat e një fëmije hapen vetëm kur prindi jep «Qasje për ndihmë».</p></div>
      ${u.role === 'admin' ? '' : `<div class="card stack noprint"><h2>Veprime</h2><label class="f">Roli<select data-ch="adminRole" data-id="${u.id}"><option value="parent" ${u.role === 'parent' ? 'selected' : ''}>Prind</option><option value="therapist" ${u.role === 'therapist' ? 'selected' : ''}>Terapist</option></select></label>
        <button class="linkbtn danger" data-a="adminDelUser" data-v="${u.id}">Fshi llogarinë</button><p class="muted small">Fshirja e llogarisë fshin edhe fëmijët ku ajo është i vetmi prind.</p></div>`}`;
  }
  const f = U_FILT.find((x) => x[0] === (S.adminF || 'te')) || U_FILT[0]; const list = A.users.filter(f[2]);
  return `<div class="card stack noprint"><h2>Përdoruesit: ${f[1].toLowerCase()} (${list.length})</h2>
    <div class="admf">${U_FILT.map(([k, l, fn]) => `<button class="${k === f[0] ? 'on' : ''}" data-a="adminList" data-v="${k}">${l} · ${A.users.filter(fn).length}</button>`).join('')}</div>
    ${list.length > 5 ? '<input type="search" data-usearch placeholder="Kërko emrin ose email-in" aria-label="Kërko përdoruesin">' : ''}
    ${list.map((u) => `<button class="urow" data-a="adminUser" data-v="${u.id}" data-q="${esc(((u.full_name || '') + ' ' + u.email).toLowerCase())}"><span class="spacer"><b>${esc(u.full_name || 'Pa emër')}</b><br><span class="muted small">${esc(u.email)}</span><br><span class="muted small">${ROLE_L[u.role] || '—'} · ${u.children} fëmijë · ${u.last_sign_in_at ? 'hyri ' + dmy(u.last_sign_in_at) : 'ende nuk ka hyrë'}${u.country ? ' · ' + esc(u.country) : ''}</span>${u.confirmed ? '' : '<br><span class="badge b-low">pa konfirmuar</span>'}</span>${icon('next')}</button>`).join('') || '<p class="muted small">Asnjë përdorues në këtë grup.</p>'}</div>`;
}
document.addEventListener('input', (e) => { if (!e.target.matches('[data-usearch]')) return; const q = e.target.value.trim().toLowerCase(); document.querySelectorAll('.urow').forEach((x) => { x.style.display = x.dataset.q.includes(q) ? '' : 'none'; }); });

function vAdminChild() {
  const k = (S.admin?.kids || []).find((x) => x.id === S.adminChild);
  return `<div class="top"><button class="iconbtn" aria-label="Kthehu" data-a="adminBack">${icon('back')}</button><b class="spacer" style="font-size:19px">${esc(k ? k.code : 'Fëmija')}</b><span class="badge b-ok">qasje për ndihmë</span></div>
    <div class="content stack adminro">${tEcuria()}<p class="muted small">Vetëm për lexim. Qasja mbaron më ${k ? dmy(k.grant_until) : ''} ose kur prindi e mbyll.</p></div>`;
}
/* ---------- synimet (vendosen nga logopedi ose prindi) ---------- */
async function loadGoalTrials() {
  const gs = (S.goals || []).filter((g) => g.game_id); S.goalTrials = [];
  if (!gs.length) return;
  const from = gs.reduce((m, g) => (g.created_at < m ? g.created_at : m), gs[0].created_at);
  const { data } = await sb.from('trials').select('game_id,mode,correct,prompt_level,created_at').eq('child_id', S.childId)
    .in('game_id', [...new Set(gs.map((g) => g.game_id))]).gte('created_at', from).order('created_at').limit(5000);
  S.goalTrials = data || [];
}
const solo = (l) => (l.length ? Math.round(100 * l.filter((t) => t.correct && t.prompt_level === 0).length / l.length) : null);
function goalStat(g, trials = S.goalTrials || []) {
  const l = g.game_id ? trials.filter((t) => t.game_id === g.game_id && (!g.mode || t.mode === g.mode) && t.created_at >= g.created_at) : [];
  const start = solo(l.slice(0, 10)), now = solo(l.slice(-20));
  return { n: l.length, start, now, ready: l.length >= 10 && now >= g.target_pct };
}
function goalTarget(g) { if (!g.game_id) return ''; const nm = S.games.find((x) => x.id === g.game_id)?.name || g.game_id; return g.mode ? `${nm} · ${modeName(g.game_id, g.mode)}` : nm; }
function goalsCard() {
  const gs = S.goals || []; const canEdit = !S.adminChild;
  const st = { aktiv: ['Aktiv', 'b-mid'], arritur: ['Arritur', 'b-ok'], pezulluar: ['Pezulluar', 'b-low'] };
  const rows = gs.map((g) => { const x = goalStat(g); const [l, c] = st[g.status] || st.aktiv;
    const late = g.status === 'aktiv' && g.due_date && g.due_date < ymd();
    return `<div class="goal"><div class="row"><b class="spacer">${esc(g.title)}</b><span class="badge ${c}">${l}</span></div>
      ${g.game_id ? `<div class="muted small">${esc(goalTarget(g))}</div>
      <div class="gbar"><i style="width:${Math.min(100, Math.max(3, x.now ?? 0))}%"></i><em style="left:${g.target_pct}%"></em></div>
      <div class="muted small">${x.n ? `Tani <b>${x.now}%</b> pa ndihmë${x.n >= 20 && x.start != null ? ` · në fillim ${x.start}%` : ''} · ${x.n} përgjigje` : 'Ende pa lojëra që nga vendosja e synimit'} · kriteri ${g.target_pct}%</div>` : ''}
      <div class="muted small">${g.due_date ? `${late ? '<b style="color:#B4233C">Afati kaloi:</b>' : 'Afati:'} ${dmy(g.due_date)} · ` : ''}vendosur ${dmy(g.created_at)}</div>
      ${canEdit && g.status === 'aktiv' && x.ready ? `<div class="hint">E ka arritur kriterin në 20 përgjigjet e fundit.</div>` : ''}
      ${canEdit ? `<div class="row" style="gap:14px;margin-top:4px">${g.status === 'aktiv' ? `<button class="linkbtn" data-a="goalSet" data-v="${g.id}:arritur">Shëno si të arritur</button><button class="linkbtn" data-a="goalSet" data-v="${g.id}:pezulluar">Pezullo</button>` : `<button class="linkbtn" data-a="goalSet" data-v="${g.id}:aktiv">Rihape</button>`}<button class="linkbtn danger" data-a="goalDel" data-v="${g.id}">Fshi</button></div>` : ''}</div>`; }).join('');
  return `<div class="card stack"><h2>Synimet</h2>${rows || '<p class="muted small">Synimet i vendos zakonisht logopedi: çfarë duhet të arrijë fëmija dhe deri kur. App-i e mat vetë ecurinë drejt tyre.</p>'}
    ${canEdit ? '<button class="btn btn-g" data-a="goalNew">+ Shto synim</button>' : ''}</div>`;
}
function goalOptions() {
  const prog = [...P.UNITS, ...L.M].filter((u) => S.games.some((g) => g.id === u.id))
    .map((u) => `<optgroup label="${esc(u.n)}">${modesOf(u.id).map(([mk, md]) => `<option value="${u.id}|${mk}">${esc(u.n)} · ${esc(md.n)}</option>`).join('')}</optgroup>`).join('');
  const other = S.games.filter((g) => GEN[g.id] && !g.id.startsWith('p-') && !g.id.startsWith('l-')).map((g) => `<option value="${g.id}|">${esc(g.name)}</option>`).join('');
  return `<option value="">Pa lidhje me lojë (synim i lirë)</option><optgroup label="Lojërat">${other}</optgroup>${prog}`;
}
function vGoalForm() {
  return `<div class="top"><button class="iconbtn" aria-label="Kthehu" data-a="goalCancel">${icon('back')}</button><b class="spacer" style="font-size:19px">Synim i ri</b></div>
  <form class="content stack" id="goalForm" data-f="goal">
    <label class="f">Çfarë duhet të arrijë fëmija?<input type="text" name="title" required minlength="3" maxlength="200" placeholder="p.sh. Tregon 10 sende të shtëpisë kur i kërkohet"></label>
    <label class="f">Loja me të cilën matet<select name="game">${goalOptions()}</select></label>
    <label class="f">Kriteri: sa për qind pa ndihmë<input name="target" type="number" min="50" max="100" step="5" value="80"></label>
    <label class="f">Afati<input name="due" type="date" value="${addDays(ymd(), 42)}"></label>
    <p class="muted small">Ecuria matet në 20 përgjigjet e fundit të asaj loje, që nga dita e vendosjes së synimit. Kur kriteri arrihet, app-i e njofton.</p>
    <button class="btn btn-p btn-big" ${S.busy ? 'disabled' : ''}>Ruaj synimin</button></form>`;
}

/* ---------- vendi për statistikat: shteti nga zona kohore, komuna (me lejen e pajisjes) nga qendra më e afërt;
   koordinatat mbeten në pajisje, në databazë shkon vetëm emri i komunës ose i shtetit ---------- */
function tzCountry() {
  let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  if (D.TZ[tz]) return D.TZ[tz];
  if (/^America\//.test(tz)) return 'SHBA';
  if (/^Australia\//.test(tz)) return 'Australi';
  return tz ? 'Vend tjetër' : null;
}
function nearestSeat(lat, lon) {
  const km = (a, b, c, d) => { const r = Math.PI / 180, x = (d - b) * r * Math.cos((a + c) * r / 2), y = (c - a) * r; return 6371 * Math.hypot(x, y); };
  let best = null, bd = 1e9; for (const [n, a, b] of D.SEATS) { const d = km(lat, lon, a, b); if (d < bd) { bd = d; best = n; } }
  return bd <= 30 ? best : null;
}
async function detectRegion() {
  const p = S.profile; if (!p || p.role === 'admin' || p.region_src === 'dore' || p.region_src === 'gps' || S.demo) return;
  const country = tzCountry(); const set = { country, region: null, region_src: 'zona' };
  if (country === 'Kosovë' && navigator.geolocation && !store.get('hph-geo-asked')) {
    store.set('hph-geo-asked', 1);
    toast('Për statistikat sipas komunave. Ruhet vetëm emri i komunës, jo vendndodhja.');
    const pos = await new Promise((res) => navigator.geolocation.getCurrentPosition(res, () => res(null), { enableHighAccuracy: false, timeout: 15000, maximumAge: 86400000 }));
    if (pos) { const k = nearestSeat(pos.coords.latitude, pos.coords.longitude);
      if (k === 'Luginë e Preshevës') Object.assign(set, { country: 'Luginë e Preshevës', region: null, region_src: 'gps' });
      else if (k) Object.assign(set, { region: k, region_src: 'gps' }); }
  }
  if (set.country === p.country && set.region === p.region && set.region_src === p.region_src) return;
  const { error } = await sb.from('profiles').update(set).eq('id', S.user.id);
  if (!error) S.profile = { ...p, ...set };
}
function regionOptions(sel = '') {
  const o = (v) => `<option value="${esc(v)}" ${v === sel ? 'selected' : ''}>${esc(v)}</option>`;
  const ks = D.RAJONET.flatMap(([, l]) => l).sort((a, b) => a.localeCompare(b, 'sq'));
  return `<option value="">— Zgjidhni (opsionale) —</option><optgroup label="Kosovë">${ks.map(o).join('')}</optgroup><optgroup label="Jashtë Kosovës">${D.VENDET.map(o).join('')}</optgroup>`;
}
const MON = ['jan', 'shk', 'mar', 'pri', 'maj', 'qer', 'kor', 'gus', 'sht', 'tet', 'nën', 'dhj'];
const monName = (m) => `${MON[Number(m.slice(5, 7)) - 1]} ${m.slice(2, 4)}`;
const mb = (b) => (b / 1048576).toFixed(b < 10485760 ? 1 : 0);
const pc = (a, b) => (b ? Math.round(100 * a / b) : 0);
function hbar(label, n, max, note = '', col = 'var(--teal)') {
  const long = note.length > 22;
  return `<div class="hb"><div class="row"><span class="spacer">${label}</span><b>${n}</b>${note && !long ? `<span class="muted small">&nbsp;${note}</span>` : ''}</div><div class="bar"><i style="width:${max ? Math.max(2, Math.round(100 * n / max)) : 0}%;background:${col}"></i></div>${long ? `<span class="muted small">${note}</span>` : ''}</div>`;
}
function adminInsights(A) {
  const I = A.ins || {}; const f = I.funnel || {}; const r = I.retention || {}; const ft = I.features || {}; const pg = I.progress || {};
  const steps = [['Hapën llogari', f.signed_up], ['Konfirmuan emailin', f.confirmed], ['Shtuan fëmijën', f.added_child], ['Luajtën të paktën një lojë', f.played], ['U kthyen pas një jave', f.second_week], ['Luajnë rregullisht (8+ ditë)', f.regular]];
  const funnel = `<div class="card stack"><h2>Rruga e prindërve</h2>${steps.map(([l, n], i) => hbar(l, n || 0, f.signed_up || 1, i ? `(${pc(n || 0, f.signed_up)}%)` : '', i > 3 ? 'var(--sun)' : 'var(--teal)')).join('')}
    <p class="muted small">Ku ndalen prindërit. Nëse shumë hapin llogari por pak shtojnë fëmijën, hyrja në app duhet thjeshtuar.</p></div>`;
  const progress = `<div class="card stack"><h2>A përparojnë fëmijët?</h2>${pg.kids ? `<div class="kpis"><div><b>${pg.first}%</b><span>java e parë</span></div><div><b>${pg.last}%</b><span>java e fundit</span></div><div><b>${pg.better}/${pg.kids}</b><span>përparuan mbi 5 pikë</span></div></div>
    <p class="muted small">Përgjigje pa ndihmë, te fëmijët që luajnë të paktën 3 javë. Lojërat vështirësohen me kohën, prandaj edhe një shifër e qëndrueshme do të thotë përparim.</p>` : '<p class="muted small">Duhen fëmijë që luajnë të paktën 3 javë.</p>'}</div>`;
  const ret = (n, k) => (k ? `${pc(n, k)}%` : '—');
  const retention = `<div class="card stack"><h2>Sa kthehen</h2><div class="kpis"><div><b>${ret(r.w1, r.kids)}</b><span>pas 1 jave</span></div><div><b>${ret(r.w2, r.kids2)}</b><span>pas 2 javësh</span></div><div><b>${ret(r.w4, r.kids4)}</b><span>pas 4 javësh</span></div></div>
    <p class="muted small">Pjesa e fëmijëve që luajnë sërish 1, 2 dhe 4 javë pas ditës së parë. Mesatarisht <b>${I.avg_days_per_kid_30d ?? '—'}</b> ditë loje në muaj për fëmijë · <b>${I.avg_trials_per_session ?? '—'}</b> përgjigje për seancë.</p></div>`;
  const WD = ['Hën', 'Mar', 'Mër', 'Enj', 'Pre', 'Sht', 'Die']; const wd = Object.fromEntries((I.weekday || []).map((x) => [x.d, x.n])); const wmx = Math.max(1, ...Object.values(wd));
  const hr = Object.fromEntries((I.hours || []).map((x) => [x.h, x.n])); const hmx = Math.max(1, ...Object.values(hr));
  const when = `<div class="card stack"><h2>Kur luhet</h2><div class="wchart" style="height:110px">${WD.map((l, i) => `<div class="wbar"><i style="height:${Math.round(100 * (wd[i + 1] || 0) / wmx)}%"></i><span>${l}</span><em>${wd[i + 1] || ''}</em></div>`).join('')}</div>
    <div class="hours">${Array.from({ length: 24 }, (_, h) => `<i title="${h}:00 · ${hr[h] || 0} seanca" style="opacity:${hr[h] ? 0.2 + 0.8 * hr[h] / hmx : 0.06}"></i>`).join('')}</div>
    <div class="row muted small"><span class="spacer">00</span><span class="spacer" style="text-align:center">12</span><span>23</span></div>
    <p class="muted small">Seancat e 90 ditëve të fundit, sipas orës së Kosovës. Ngjyra më e fortë = më shumë seanca. E dobishme për kohën e njoftimeve.</p></div>`;
  const fl = [['Luajtën lojëra', ft.played], ['Bënë lojën e kontrollit', ft.test], ['Raport për logopedin', ft.logo], ['Kanë terapist', ft.therapist], ['Synime', ft.goals], ['Orari i ditës', ft.schedule], ['Detyrat e javës', ft.tasks], ['Pyetësori për prindin', ft.quest], ['Zëri i prindit', ft.voice]];
  const features = `<div class="card stack"><h2>Çfarë përdorin</h2>${fl.map(([l, n]) => hbar(l, n || 0, ft.children || 1, `(${pc(n || 0, ft.children)}%)`)).join('')}
    <p class="muted small">Numri i fëmijëve (nga ${ft.children || 0}) për të cilët përdoret secila pjesë e app-it. Ftesa: ${ft.invites || 0} të dërguara, ${ft.invites_accepted || 0} të pranuara · fytyra të fituara: ${ft.rewards || 0} · qasje për ndihmë: ${ft.grants || 0}.</p></div>`;
  const dm = I.domains || []; const domains = `<div class="card stack"><h2>Sipas fushave</h2>${dm.length ? `<table class="lt"><thead><tr><th>Fusha</th><th>Fëmijë</th><th>Përgj.</th><th>Pa ndihmë</th></tr></thead><tbody>${dm.map((x) => `<tr><td>${esc(x.name)}</td><td>${x.kids}</td><td>${x.n}</td><td><b>${x.solo}%</b></td></tr>`).join('')}</tbody></table>` : '<p class="muted small">Ende pa lojëra.</p>'}</div>`;
  const MN = { r: 'Kuptueshmëri', e: 'Verbale', g: 'Gjeneralizim' }; const md = I.modes || [];
  const modes = `<div class="card stack"><h2>Programi i librit</h2>${md.length ? md.map((x) => hbar(MN[x.mode] || x.mode, x.solo, 100, `% pa ndihmë · ${x.n} përgj.`)).join('') + '<p class="muted small">Zakonisht kuptueshmëria shkon më lehtë se e folura. Një dallim i madh tregon ku duhet më shumë ushtrim verbal.</p>' : '<p class="muted small">Ende pa lojëra nga programi.</p>'}</div>`;
  const HL = ['Vetë', 'Me gojë', 'Ndihmë pjesore', 'Ndihmë e plotë']; const hl = Object.fromEntries((I.help_levels || []).map((x) => [x.p, x.n])); const ht = Object.values(hl).reduce((a, b) => a + b, 0);
  const help = `<div class="card stack"><h2>Sa ndihmë u jepet (30 ditë)</h2>${ht ? HL.map((l, i) => hbar(l, hl[i] || 0, ht, `(${pc(hl[i] || 0, ht)}%)`, i ? 'var(--sun)' : 'var(--teal)')).join('') : '<p class="muted small">Ende pa lojëra.</p>'}</div>`;
  return { funnel, progress, retention, when, features, domains, modes, help };
}

function adminRegions(A) {
  const R = A.rg || {}; const kidsTxt = (x) => (x.small ? '<5' : x.kids);
  const row = (x) => `<tr><td>${esc(x.name)}${x.rajoni && x.rajoni !== x.name && x.rajoni !== 'Pa të dhënë' ? `<br><span class="muted small">${esc(x.rajoni === 'Jashtë Kosovës' ? 'jashtë Kosovës' : 'rajoni ' + x.rajoni)}</span>` : ''}</td><td>${x.parents}</td><td>${kidsTxt(x)}</td><td>${x.active ?? '—'}</td><td>${x.solo != null ? x.solo + '%' : '—'}</td><td>${x.therapists}</td></tr>`;
  const head = '<thead><tr><th>Vendi</th><th>Prindër</th><th>Fëmijë</th><th>Aktivë 30 ditë</th><th>Pa ndihmë</th><th>Terapistë</th></tr></thead>';
  const rj = R.rajonet || [], km = R.komunat || [];
  const mx = Math.max(1, ...rj.map((x) => x.parents));
  const rajonet = `<div class="card stack"><h2>Sipas rajoneve të Kosovës</h2>${rj.length ? rj.map((x) => hbar(esc(x.name), x.parents, mx, `prindër · ${kidsTxt(x)} fëmijë · ${x.therapists} terapistë`)).join('') +
    `<div class="tw"><table class="lt">${head}<tbody>${rj.map(row).join('')}</tbody></table></div>` : '<p class="muted small">Ende asnjë prind.</p>'}
    <p class="muted small">Kur një vend ka më pak se 5 fëmijë, rezultatet nuk tregohen, që askush të mos njihet.</p></div>`;
  const komunat = `<div class="card stack"><h2>Sipas komunave dhe vendeve</h2>${km.length ? `<div class="tw"><table class="lt">${head}<tbody>${km.map(row).join('')}</tbody></table></div>` : '<p class="muted small">Ende asnjë prind.</p>'}
    <p class="muted small">Ku ka shumë fëmijë dhe pak terapistë, aty nevojitet më shumë mbështetje.</p></div>`;
  const vd = R.vendet || []; const vmx = Math.max(1, ...vd.map((x) => x.parents));
  const B2 = R.burimi || {};
  const vendet = `<div class="card stack"><h2>Sipas shteteve</h2>${vd.length ? vd.map((x) => hbar(esc(x.name), x.parents, vmx, `prindër · ${kidsTxt(x)} fëmijë · ${x.therapists} terapistë`, x.name === 'Kosovë' ? 'var(--teal)' : 'var(--sun)')).join('') : '<p class="muted small">Ende asnjë prind.</p>'}
    <p class="muted small">Shteti gjendet nga zona kohore e pajisjes; komuna në Kosovë nga vendndodhja e telefonit, me lejen e prindit (${B2.gps || 0} me vendndodhje · ${B2.zona || 0} vetëm me zonë kohore · ${B2.dore || 0} të ndryshuara me dorë · ${B2['asnjë'] || 0} pa të dhënë). Koordinatat nuk dërgohen kurrë.</p></div>`;
  return { rajonet, komunat, vendet };
}
function adminStats(A) {
  const st = A.st || {}; const months = (st.monthly || []).filter((x, n, a) => n >= a.length - 6 || x.sessions || x.new_users);
  const meter = (used, cap, label) => { const p = Math.min(100, Math.round(100 * used / cap)); return `<div><div class="row"><span class="spacer">${label}</span><b>${mb(used)} MB</b><span class="muted small">&nbsp;nga ${mb(cap)} MB</span></div>
    <div class="bar"><i style="width:${Math.max(2, p)}%;background:${p > 80 ? '#B4233C' : p > 60 ? 'var(--sun)' : 'var(--teal)'}"></i></div></div>`; };
  const wa = st.weekly_active || []; const mx = Math.max(1, ...wa.map((x) => x.children));
  const bands = (st.bands || []).map((b) => `<tr><td>${esc(b.band)}</td><td>${b.children}</td><td>${b.active_30d}</td><td>${b.solo != null ? b.solo + '%' : '—'}</td></tr>`).join('');
  const hard = (st.hard_games_30d || []).map((g) => `<tr><td>${esc(g.name)}</td><td>${g.kids}</td><td>${g.n}</td><td><b>${g.solo}%</b></td></tr>`).join('');
  const mrows = months.map((x) => `<tr><td>${monName(x.m)}</td><td>${x.new_users}</td><td>${x.active_children}</td><td>${x.sessions}</td><td>${x.solo != null ? x.solo + '%' : '—'}</td></tr>`).join('');
  return {
    activeWeekly: `<div class="card stack"><h2>Fëmijë aktivë javë pas jave</h2><div class="wchart">${wa.map((x) => `<div class="wbar"><i style="height:${Math.round(100 * x.children / mx)}%;background:var(--sun)"></i><span>${x.w.slice(8, 10)}.${x.w.slice(5, 7)}</span><em>${x.children}</em></div>`).join('')}</div>
      <p class="muted small">Seanca mesatare: <b>${st.avg_session_min_30d != null ? st.avg_session_min_30d + ' minuta' : '—'}</b> · synime: ${st.goals?.total || 0} (${st.goals?.achieved || 0} të arritura) · qasje për ndihmë aktive: ${st.grants_active || 0}</p></div>`,
    bands: `<div class="card stack"><h2>Sipas moshës</h2>${bands ? `<table class="lt"><thead><tr><th>Mosha</th><th>Fëmijë</th><th>Aktivë 30 ditë</th><th>Pa ndihmë</th></tr></thead><tbody>${bands}</tbody></table>` : '<p class="muted small">Ende asnjë fëmijë.</p>'}</div>`,
    hard: `<div class="card stack"><h2>Lojërat më të vështira (30 ditë)</h2>${hard ? `<table class="lt"><thead><tr><th>Loja</th><th>Fëmijë</th><th>Përgj.</th><th>Pa ndihmë</th></tr></thead><tbody>${hard}</tbody></table><p class="muted small">Vetëm lojërat me të paktën 30 përgjigje. Një lojë shumë e vështirë për të gjithë mund të ketë nevojë për rregullim.</p>` : '<p class="muted small">Ende jo mjaft të dhëna (duhen të paktën 30 përgjigje për lojë).</p>'}</div>`,
    monthly: `<div class="card stack"><h2>Muaj pas muaji</h2><table class="lt"><thead><tr><th>Muaji</th><th>Llogari të reja</th><th>Fëmijë aktivë</th><th>Seanca</th><th>Pa ndihmë</th></tr></thead><tbody>${mrows}</tbody></table>
      <div class="row noprint" style="gap:10px"><button class="btn btn-s" style="flex:1" data-a="adminCsv">Për Excel</button><button class="btn btn-g" style="flex:1" data-a="print">Printo / PDF</button></div></div>`,
    space: `<div class="card stack"><h2>Hapësira në databazë</h2>${meter(st.db_bytes || 0, 500 * 1048576, 'Të dhënat')}${meter(st.storage_bytes || 0, 1024 * 1048576, 'Regjistrimet zanore')}
      <p class="muted small">Kufijtë e planit falas të Supabase. Kur afroheni te 80%, duhet kaluar në planin Pro.</p></div>`
  };
}

/* ---------- prova pa llogari ---------- */
/* administratori: të gjitha lojërat, për çdo moshë, gjuhë dhe vështirësi. Punon si prova pa llogari, prandaj asgjë nuk ruhet. */
const demoHome = () => (S.demo && S.demo.admin ? 'katalogu' : 'demo');
function vKatalogu() {
  const K = S.demo; const inAge = (id) => !K.age || (D.GAME_BANDS[id] || []).includes(K.age);
  const chips = (act, cur, list) => `<div class="admf">${list.map(([k, n]) => `<button class="${cur === k ? 'on' : ''}" aria-pressed="${cur === k}" data-a="${act}" data-v="${k}">${esc(n)}</button>`).join('')}</div>`;
  const un = K.unit && [...P.UNITS, ...L.M].find((x) => x.id === K.unit);
  const top = `<div class="top"><button class="iconbtn" aria-label="Kthehu" data-a="${un ? 'katUnit' : 'katExit'}" data-v="">${icon('back')}</button><b class="spacer" style="font-size:19px">${un ? esc(un.n) : 'Të gjitha lojërat'}</b></div>`;
  if (!S.games.length) return `${top}<div class="content"><p class="muted">Po hapet…</p></div>`;
  if (un) return `${top}<div class="content stack">${modesOf(un.id).map(([m, md]) => `<button class="modebtn m-${'reg'.includes(m) && m.length === 1 ? m : 'x'}" data-a="katMode" data-v="${m}"><span class="mv">Hap</span><span class="spacer"><b>${esc(md.n)}</b><span class="small"><span>${esc(md.note || '')}</span>${md.items ? ` <span>${md.items.length} pyetje.</span>` : ''}${md.band ? ` <span>Nga ${esc(bandInfo(md.band).short)} vjeç.</span>` : ''}</span></span></button>`).join('')}</div>`;
  const tile = (id, n, other, act) => `<button class="tile" style="background:#fff;height:auto;min-height:146px;font-size:17px;padding:8px" data-a="${act}" data-v="${id}"><span class="circ" style="width:72px;height:72px;border-radius:18px;font-size:36px;background:#fff">${tilePic(id, other)}</span>${esc(n)}</button>`;
  let sum = 0; const sec = (n, list) => { sum += list.length; return list.length ? `<h2>${esc(n)}</h2><div class="grid2">${list.join('')}</div>` : ''; };
  const SEC = { 'p-objektet': 'fjalori', 'p-veprimet': 'fjalori', 'p-emocionet': 'fjalori', 'p-dhomat': 'fjalori', 'p-profesionet': 'fjalori', 'p-ngjyrat': 'konceptet', 'p-konceptet': 'konceptet', 'p-kategorite': 'menduarit' };
  const mods = [...P.UNITS.map((u) => ({ ...u, sec: SEC[u.id] })), ...L.M].filter((m) => inAge(m.id) && gameOk(m.id));
  const rest = S.games.filter((g) => GEN[g.id] && !/^[pl]-/.test(g.id) && inAge(g.id) && gameOk(g.id));
  const body = L.SECS.map(([k, n]) => sec(n, mods.filter((m) => m.sec === k).map((m) => tile(m.id, m.n, `<span class="emo">${m.e}</span>`, 'katUnit')))).join('')
    + S.domains.map((d) => sec(d.name, rest.filter((g) => g.domain_id === d.id).map((g) => tile(g.id, g.name, icon((D.DOMAIN_STYLE[d.id] || {}).i || 'cards'), 'katGame')))).join('');
  const LV = { 1: 'Lehtë', 2: 'Mesatare', 3: 'Vështirë' }; const lang = window.HPH_I18N.LANGS.find(([k]) => k === gameLang())[1];
  return `${top}<div class="content stack"><div class="card stack" style="gap:10px"><div class="row"><span class="spacer"><b>${sum} lojëra</b><br><span class="muted small">${K.age ? esc(bandInfo(K.age).n) : 'Të gjitha moshat'} · ${LV[K.lvl]} · ${lang}</span></span><button class="btn btn-s" style="min-height:42px" data-a="katF" aria-expanded="${!!K.f}">${K.f ? 'Mbyll' : 'Ndrysho'}</button></div>
    ${K.f ? `<b class="small">Mosha</b>${chips('katAge', K.age || '', [['', 'Të gjitha'], ...D.BANDS.map((b) => [b.id, b.n])])}<b class="small">Vështirësia</b>${chips('katLvl', String(K.lvl), Object.entries(LV))}<b class="small">Gjuha</b>${chips('demoLang', gameLang(), window.HPH_I18N.LANGS)}` : ''}
    <p class="muted small">Asgjë që luani këtu nuk ruhet dhe nuk hyn në statistika.</p></div>
    ${body}<h2>Pjesët e tjera të fëmijës</h2><div class="grid2"><button class="tile" style="background:#fff;min-height:120px;height:auto" data-a="demoRoutine"><span class="circ">${icon('calendar')}</span>Orari i ditës</button><button class="tile" style="background:#fff;min-height:120px;height:auto" data-a="katAac"><span class="circ">${icon('talkBoard')}</span>Fol me figura</button></div></div>`;
}
const katBar = () => S.game && !S.game.done ? `<div class="katbar"><button data-a="katNav" data-v="-1" ${S.game.idx ? '' : 'disabled'}>‹ Prapa</button><button data-a="katNew">Pyetje të tjera</button><button data-a="katNav" data-v="1">Kalo ›</button></div>` : '';
function katHome() { S.game = null; S.view = 'katalogu'; render(); window.scrollTo(0, S.demo.y || 0); }
function vDemo() {
  const top = `<div class="top"><button class="iconbtn" aria-label="Kthehu" data-a="demoExit">${icon('back')}</button><b class="spacer" style="font-size:19px">Provo pa llogari</b></div>`;
  if (!S.demo || !S.demo.band) {
    const gl = (S.demo && S.demo.gl) || window.HPH_I18N.lang; // gjuha zgjidhet vetëm këtu, në fillim
    return `${top}<div class="content stack">
      <div class="card stack" style="gap:8px"><b>Gjuha e lojërave</b><div class="langchips" style="justify-content:flex-start" data-notr>${window.HPH_I18N.LANGS.map(([k, n2]) => `<button class="${gl === k ? 'on' : ''}" aria-pressed="${gl === k}" data-a="demoLang" data-v="${k}" lang="${k}">${n2}</button>`).join('')}</div></div>
      <p class="muted">Sa vjeç është fëmija? Lojërat dhe kontrolli përshtaten sipas moshës.</p>
      ${D.BANDS.map((b) => `<button class="card demo-band" data-a="demoBand" data-v="${b.id}"><b>${esc(b.n)}</b><span class="muted small">${esc(b.note)}</span></button>`).join('')}
      <p class="muted small">Zgjidhni grupin që i përshtatet më shumë asaj që fëmija bën tani.</p></div>`;
  }
  if (!S.games.length) return `${top}<div class="content"><p class="muted">Po hapet…</p></div>`;
  const b = bandInfo(S.demo.band); const n = demoTestItems(S.demo.band, true).length;
  const games = bandGames(S.demo.band).sort((a, c) => (a.parent_scored ? 1 : 0) - (c.parent_scored ? 1 : 0)).slice(0, 6);
  const tiles = games.map((g) => { const st = D.DOMAIN_STYLE[g.domain_id] || {}; return `<button class="tile" style="background:${st.t}" data-a="demoGame" data-v="${g.id}"><span class="circ" style="color:${st.c};border-radius:20px">${tilePic(g.id, icon(st.i))}</span><b>${esc(g.name)}</b>${g.parent_scored ? '<span class="muted small">me prindin</span>' : ''}</button>`; }).join('');
  return `${top}<div class="content stack">
    <div class="card stack demo-note"><b>Grupi: ${esc(b.n)}</b> <span class="muted small">Asgjë nga kjo provë nuk ruhet. <button class="linkbtn" data-a="demoBand" data-v="">Ndrysho moshën ose gjuhën</button></span></div>
    <button class="cta" data-a="demoTest">${icon('test')}<span class="spacer"><b style="font-size:18px">Kontroll i shkurtër</b><br><span class="small" style="opacity:.9">${n} pyetje · rreth ${Math.max(3, Math.round(n * 0.5))} minuta · raport në fund</span></span>${icon('next')}</button>
    <button class="card demo-band" data-a="demoRoutine"><b>${icon('calendar')} Provo rutinën e ditës</b><span class="muted small">Fëmija sheh hapin TANI dhe atë që vjen PASTAJ, dhe e shënon vetë kur e kryen.</span></button>
    <h2>Disa lojëra</h2><div class="grid2">${tiles}</div>
    <div class="card stack"><h2>Ju pëlqeu?</h2><p class="muted small">Me llogari falas ruhet ecuria, merrni raportin për logopedin, orarin e ditës, detyrat dhe të gjitha lojërat për moshën.</p>
      <button class="btn btn-p" data-a="demoSignup">Hap llogari falas</button></div></div>`;
}
function demoTestItems(band, quiet) {
  if (gameLang() !== 'sq') return (TESTS_GL[band] || TESTS_GL.b2).flatMap(([g, n, lvl = 2]) => GEN[g](lvl, n).slice(0, n)).slice(0, 10);
  const one = (g, n, lvl = 2) => GEN[g](lvl, n);
  const sets = {
    b1: () => [...one('me-trego', 3, 1), ...one('pjeset-trupit', 2, 1), ...one('bej-si-une', 1), ...one('emerto', 2, 1)],
    b2: () => [...one('me-trego', 2), ...one('madh-vogel', 2), ...one('pak-shume', 1), ...one('si-ndihet', 1), ...one('rimat', 1, 1), ...one('rrokjet', 1, 1), ...one('emerto', 1), ...one('ciftet-fjaleve', 1, 1)],
    b3: () => [...one('nje-shume', 2), ...one('rimat', 2), ...one('tingulli-pare', 1), ...one('tingulli-fundit', 1), ...one('bashko-tingujt', 2), ...one('shkronja-e-pare', 1), ...one('si-ndihet', 1)],
    b4: () => [...one('cfare-eshte', 2), ...one('kupto-tregimin', 2), ...one('shprehjet', 2), ...one('bashko-tingujt', 2, 3), ...one('rimat', 1, 3), ...one('tingulli-fundit', 1, 3)]
  };
  return (sets[band] || sets.b2)();
}
function vNewPass() {
  return `<div class="auth stack"><div class="logo"><img src="icon.svg" alt="">Hap pas Hapi</div>
    <form class="card stack" data-f="newpass"><h2>Fjalëkalimi i ri</h2>
    <label class="f">Fjalëkalimi i ri${pwInput('new-password', true)}</label>
    ${S.authErr ? `<p class="err">${esc(S.authErr)}</p>` : ''}
    <button class="btn btn-p">Ruaje</button></form></div>`;
}

/* profili i fëmijës */
const COMM = ['Me fjalë', 'Me gjeste', 'Tregon me gisht', 'Me figura', 'Merr për dore', 'Ende nuk komunikon qartë'];
const LIKES = ['Kafshët', 'Muzika', 'Puzzle', 'Topat', 'Makinat', 'Librat', 'Lodrat me zë', 'Vizatimi'];
const MOTIV = ['Lodër', 'Muzikë', 'Pushim', 'Ushqim', 'Video e shkurtër', 'Lojë me prindin'];
const chips = (name, list, on = []) => `<div class="chips">${list.map((x) => `<label class="pill ${on.includes(x) ? 'on' : ''}"><input type="checkbox" name="${name}" value="${esc(x)}" ${on.includes(x) ? 'checked' : ''}>${esc(x)}</label>`).join('')}</div>`;
function vChildForm(c) {
  const first = !c;
  return `<div class="stack" style="padding:8px 0 24px">
    ${first ? `<div class="logo"><img src="icon.svg" alt="">Hap pas Hapi</div><h1>Le ta njohim fëmijën</h1><p class="muted">Këto të dhëna i përshtatin lojërat. Mund t\u2019i ndryshoni kur të doni.</p>` : ''}
    <form class="stack" data-f="${first ? 'childNew' : 'childEdit'}">
      <div class="card stack">
        <label class="f">Emri i fëmijës<input type="text" name="name" value="${esc(c?.name)}" required ${first ? 'autofocus' : ''}></label>
        <label class="f">Data e lindjes<input type="date" name="birth" value="${esc(c?.birth_date)}" max="${ymd()}"></label>
        <label class="f">Lojërat për moshën<select name="track"><option value="">Sipas datës së lindjes</option>${D.BANDS.map((b) => `<option value="${b.id}" ${c?.track === b.id ? 'selected' : ''}>${esc(b.n)}</option>`).join('')}</select></label>
        <p class="muted small">Zgjidhni grupin që i përshtatet më shumë asaj që fëmija bën tani, edhe nëse është për një moshë më të re.</p>
      </div>
      <div class="card stack"><h2>Si komunikon?</h2>${chips('comm', COMM, c?.communication || [])}</div>
      <div class="card stack"><h2>Çfarë i pëlqen?</h2>${chips('likes', LIKES, c?.likes || [])}</div>
      <div class="card stack"><h2>Çfarë e motivon?</h2><p class="muted small">Këto dalin si shpërblime pas 5 fytyrave të qeshura.</p>${chips('motiv', MOTIV, c?.motivators || [])}</div>
      ${first ? '' : `<div class="card stack"><h2>Ndjeshmëria</h2>
        <label class="check"><input type="checkbox" name="sound" ${c.sound_on !== false ? 'checked' : ''}>Zëri që lexon udhëzimet</label>
        <label class="check"><input type="checkbox" name="anim" ${c.animations_on !== false ? 'checked' : ''}>Lëvizjet dhe animacionet</label></div>`}
      ${first ? `<div class="card stack"><h2>Pëlqimi</h2><label class="check"><input type="checkbox" name="consent" required><span>${esc(D.CONSENT)} <a href="${polHref()}" target="_blank" rel="noopener">Politika e privatësisë</a></span></label></div>` : ''}
      ${S.authErr ? `<p class="err">${esc(S.authErr)}</p>` : ''}
      <button class="btn btn-p btn-big" ${S.busy ? 'disabled' : ''}>${first ? 'Vazhdo' : 'Ruaj ndryshimet'}</button>
      ${first && S.children.length ? '<button type="button" class="btn btn-g" data-a="cancelNew">Anulo</button>' : ''}
      ${first && !S.children.length ? '<button type="button" class="btn btn-g" data-a="signOut">Dil nga llogaria</button>' : ''}
    </form></div>`;
}
function vConsent() {
  return `<div class="auth stack"><h1>Pëlqimi për të dhënat</h1>
    <form class="card stack" data-f="consent"><label class="check"><input type="checkbox" name="consent" required><span>${esc(D.CONSENT)} <a href="${polHref()}" target="_blank" rel="noopener">Politika e privatësisë</a></span></label>
    <button class="btn btn-p">Pranoj</button></form></div>`;
}

/* ---- pjesa e prindit ---- */
function statusOf(pct) {
  if (pct == null) return ['Pa të dhëna', 'b-none'];
  return pct >= 80 ? ['E sigurt', 'b-ok'] : pct >= 50 ? ['Në zhvillim', 'b-mid'] : ['Për ushtrim', 'b-low'];
}
function vParent() {
  const c = S.child;
  const sel = S.children.length > 1 || isParent()
    ? `<select aria-label="Zgjidh fëmijën" data-ch="child">${S.children.map((k) => `<option value="${k.id}" ${k.id === S.childId ? 'selected' : ''}>${esc(k.name)}</option>`).join('')}${S.profile?.role !== 'therapist' ? '<option value="__new">+ Shto fëmijë</option>' : ''}</select>` : `<h2>${esc(c.name)}</h2>`;
  const body = S.tab === 'sot' ? tSot() : S.tab === 'ecuria' ? tEcuria() : S.tab === 'detyrat' ? tDetyrat() : tProfili();
  return `<div class="top">${sel}<span class="spacer"></span><button class="btn btn-p" style="min-height:44px;font-size:16px" data-a="kidMode">${icon('face')} Fëmija</button></div>
    <div class="content">${trialBanner()}${body}</div>
    <nav class="tabbar">${[['sot', 'Sot', 'calendar'], ['ecuria', 'Ecuria', 'chart'], ['detyrat', 'Detyrat', 'list'], ['profili', 'Profili', 'user']].map(([k, l, i]) => `<button class="${S.tab === k ? 'on' : ''}" data-a="tab" data-v="${k}" ${S.tab === k ? 'aria-current="page"' : ''}>${icon(i)}${l}</button>`).join('')}</nav>`;
}
function shortGame() {
  const spBy = Object.fromEntries(S.sp.map((x) => [x.game_id, x]));
  const list = bandGames().filter((g) => !g.parent_scored && !spBy[g.id]?.mastered);
  if (!list.length) return bandGames()[0];
  // lojën më pak të luajtur, pastaj atë me përqindjen më të ulët
  return list.sort((a, b) => (Number(spBy[a.id]?.total_trials) || 0) - (Number(spBy[b.id]?.total_trials) || 0) || (Number(spBy[a.id]?.recent_pct) || 0) - (Number(spBy[b.id]?.recent_pct) || 0))[0];
}
function coachCard() {
  const day = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5);
  const n = ((S.coachN ?? day) % D.COACH.length + D.COACH.length) % D.COACH.length; const c = D.COACH[n];
  return `<div class="card coach"><span class="coachic">${icon(c.i)}</span><div class="spacer"><span class="small muted" style="font-weight:900">KËSHILLA E DITËS · ${n + 1}/${D.COACH.length}</span><h2 style="margin:2px 0 4px">${esc(c.t)}</h2><p class="small" style="margin:0">${esc(c.d)}</p>
    <button class="linkbtn" style="margin-top:6px" data-a="coachNext" data-v="${n + 1}">Këshilla tjetër ${icon('next')}</button></div></div>`;
}
function tSot() {
  const done = S.sched.filter((x) => S.schedDone.includes(x.id)).length, now = nowItem(), nx = nextAfter(now);
  const g = shortGame(); const today = ymd();
  const tasks = S.tasks.map((t) => { const m = S.marks.some((x) => x.task_id === t.id && x.day === today);
    return `<button class="gamerow taskrow" data-a="mark" data-v="${t.id}|${today}"><span class="tick ${m ? 'on' : ''}">${m ? icon('check') : ''}</span><span class="spacer">${esc(t.title)}</span></button>`; }).join('');
  return `<div class="card stack sot">
      <div class="row"><h2 class="spacer">Rutina e sotme</h2><span class="badge b-none">${done} nga ${S.sched.length}</span></div>
      <div class="bar"><i style="width:${S.sched.length ? Math.round(100 * done / S.sched.length) : 0}%;background:var(--teal)"></i></div>
      ${now ? `<div class="row nn"><span class="sq">${sicon(now.icon)}</span><span class="spacer"><span class="small muted" style="font-weight:900">TANI</span><br><b>${esc(now.label)}</b>${nx ? `<br><span class="muted small">Pastaj: <b style="font-size:15px">${esc(nx.label)}</b></span>` : ''}</span></div>` : `<p class="muted">${S.sched.length ? 'E gjithë rutina e sotme u krye.' : 'Orari është bosh. Shtoni hapat më poshtë.'}</p>`}
      <button class="btn btn-p btn-big" data-a="startRoutine">${icon('calendar')} Nis rutinën</button>
      <button class="btn btn-g" data-a="orariEdit">Ndrysho hapat e orarit</button></div>
    ${g ? `<div class="card stack"><h2>Një lojë e shkurtër</h2><p class="muted small">${esc(g.name)} · 5 pyetje · rreth 3 minuta. E zgjedhim sipas asaj që fëmija ka luajtur më pak.</p>
      <button class="btn btn-s" data-a="shortGame" data-v="${g.id}">${icon('cards')} Luaj një lojë të shkurtër</button></div>` : ''}
    ${S.tasks.length ? `<div class="card stack"><h2>Detyrat e sotme</h2>${tasks}</div>` : ''}
    ${coachCard()}
    <button class="btn btn-g" data-a="tab" data-v="ecuria">${icon('chart')} Ecuria dhe raportet</button>`;
}
const SCHED_ICONS = [['sun', 'Mëngjes / dielli'], ['eat', 'Ushqim'], ['brush', 'Dhëmbët'], ['hands', 'Larja e duarve'], ['toilet', 'Tualeti'], ['shirt', 'Veshja'], ['shoe', 'Këpucët'], ['home', 'Shtëpia'], ['car', 'Rruga / makina'], ['book', 'Libri'], ['ball', 'Loja me top'], ['beads', 'Rruazat'], ['blocks', 'Lodrat'], ['run', 'Ushtrime'], ['music', 'Muzika'], ['cards', 'Lojëra'], ['talkBoard', 'Terapia'], ['bed', 'Shtrati'], ['sleep', 'Gjumi'], ['moon', 'Mbrëmja']];
function vOrariEdit() {
  const rows = S.edit.map((x, n) => `<div class="card edrow"><span class="sq">${sicon(x.icon)}</span>
    <div class="spacer stack" style="gap:6px"><input type="text" aria-label="Emri i hapit" data-ed="label" data-n="${n}" value="${esc(x.label)}" maxlength="40">
      <select aria-label="Figura" data-ed="icon" data-n="${n}">${SCHED_ICONS.map(([k, l]) => `<option value="${k}" ${x.icon === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
    <div class="edbtns"><button class="iconbtn" aria-label="Lart" data-a="edMove" data-v="${n}:-1" ${n === 0 ? 'disabled' : ''}>↑</button><button class="iconbtn" aria-label="Poshtë" data-a="edMove" data-v="${n}:1" ${n === S.edit.length - 1 ? 'disabled' : ''}>↓</button><button class="iconbtn" aria-label="Hiqe hapin" data-a="edDel" data-v="${n}">✕</button></div></div>`).join('');
  return `<div class="top"><button class="iconbtn" aria-label="Kthehu" data-a="edCancel">${icon('back')}</button><b class="spacer" style="font-size:19px">Hapat e orarit</b></div>
    <div class="content stack"><p class="muted small">Shkruani hapat e ditës me radhën që i bën fëmija. Fëmija sheh gjithmonë hapin TANI dhe atë që vjen PASTAJ.</p>
    ${rows || '<p class="muted">Asnjë hap.</p>'}
    <button class="btn btn-g" data-a="edAdd">+ Shto hap</button>
    <button class="btn btn-p btn-big" data-a="edSave" ${S.busy ? 'disabled' : ''}>Ruaj orarin</button></div>`;
}
function tEcuria() {
  const c = S.child;
  const spBy = Object.fromEntries(S.sp.map((x) => [x.game_id, x]));
  const doms = S.domains.map((d) => {
    const st = D.DOMAIN_STYLE[d.id] || { i: 'star', c: '#1F7A80', t: '#E3F1F1' };
    const row = S.dp.find((x) => x.domain_id === d.id);
    const pct = row ? Number(row.avg_pct) : null;
    const [lab, cls] = statusOf(pct);
    const total = S.games.filter((g) => GEN[g.id] && g.domain_id === d.id).length; // vetëm lojërat që hapen vërtet
    return `<div class="card dom"><div class="row"><div class="dom-ic" style="background:${st.t};color:${st.c}">${icon(st.i)}</div>
      <div class="spacer"><b>${esc(d.name)}</b><div class="muted small">${row ? `${row.games_mastered} nga ${total} lojëra të përvetësuara` : 'Ende pa lojëra'}</div></div>
      <span class="badge ${cls}">${lab}</span></div>
      <div class="bar"><i style="width:${pct == null ? 0 : Math.max(4, pct)}%;background:${st.c}"></i></div></div>`;
  }).join('');
  const games = S.games.filter((g) => (D.GAME_BANDS[g.id] || []).includes(bandOf()) || spBy[g.id]).sort((a, b) => (S.domains.findIndex((d) => d.id === a.domain_id) - S.domains.findIndex((d) => d.id === b.domain_id))).map((g) => {
    const p = spBy[g.id]; const playable = !!GEN[g.id];
    const b = !playable ? ['Së shpejti', 'b-none'] : p ? (p.mastered ? ['E përvetësuar', 'b-ok'] : [`${p.recent_pct ?? 0}%`, Number(p.recent_pct) >= 50 ? 'b-mid' : 'b-low']) : ['Pa filluar', 'b-none'];
    return `<div class="gamerow"><span class="spacer">${esc(g.name)}${g.parent_scored ? ' <span class="muted small">· me prindin</span>' : ''}</span><span class="badge ${b[1]}">${b[0]}</span></div>`;
  }).join('');
  const reps = S.reports.length ? S.reports.map((r) => `<button class="gamerow" style="width:100%;background:none;border-left:0;border-right:0;border-bottom:0;text-align:left;padding:10px 0" data-a="openReport" data-v="${r.id}"><span class="spacer">${r.summary?.kind === 'logoped' ? `<b>Raport për logopedin</b> · ${dmy(r.summary.from)} – ${dmy(r.summary.to)}` : `<b>Loja e kontrollit</b> · ${dmy(r.created_at)}`}</span>${r.summary?.kind === 'logoped' ? '' : `<span class="badge b-none">${esc(r.summary?.total_pct ?? '')}%</span>`}${icon('next')}</button>`).join('') : '<p class="muted small">Ende asnjë raport. Luani lojën e kontrollit për të parin.</p>';
  return `<div class="card row"><div class="dom-ic" style="background:var(--teal-l);color:var(--teal)">${icon('face')}</div><div class="spacer"><b style="font-size:19px">${esc(c.name)}</b><div class="muted small">${esc(ageText(c.birth_date))}${role() === 'therapist' ? ' · ju jeni terapist' : ''}</div></div><span class="badge b-mid">${smile('ic')} ${S.tokens}</span></div>
    <button class="cta" data-a="startTest">${icon('test')}<span class="spacer"><b style="font-size:18px">Loja e kontrollit</b><br><span class="small" style="opacity:.9">${testItems().length} lojëra · rreth 12 minuta · raport në fund</span></span>${icon('next')}</button>
    <button class="btn btn-s" data-a="logoForm">${icon('chart')} Raport për logopedin</button>
    ${goalsCard()}
    <div class="card stack"><h2>Pyetësori për prindin</h2><p class="muted small">Motorika globale, motorika fine dhe vetëkujdesi: aftësi që bëhen me trup e me duar. Rreth 5 minuta.</p>
      <button class="btn btn-g" data-a="pyetesori">Plotëso pyetësorin</button>
      ${(S.quests || []).slice(0, 3).map((q) => `<button class="gamerow" data-a="qOpen" data-v="${q.id}"><span class="spacer"><b>Pyetësori</b> · ${dmy(q.created_at)}</span>${icon('next')}</button>`).join('')}</div>
    <h2 style="margin-top:6px">Ecuria sipas fushave</h2>
    <p class="muted small">Një lojë quhet e përvetësuar kur fëmija arrin të paktën 80% pa ndihmë në 3 seancat e fundit.</p>
    ${doms}
    <div class="card"><h2 style="margin-bottom:2px">Lojërat për ${esc(bandInfo().n)}</h2><p class="muted small" style="margin-bottom:6px">${esc(bandInfo().note)}${S.child.track ? ' Grupi është zgjedhur te Profili.' : ''}</p>${games}</div>
    <div class="card"><h2 style="margin-bottom:6px">Raportet</h2>${reps}</div>`;
}
function tDetyrat() {
  const days = ['H', 'M', 'M', 'E', 'P', 'Sh', 'D'], full = ['E hënë', 'E martë', 'E mërkurë', 'E enjte', 'E premte', 'E shtunë', 'E diel'];
  const today = ymd();
  const list = S.tasks.map((t) => {
    const on = days.map((_, n) => S.marks.some((m) => m.task_id === t.id && m.day === addDays(S.week, n)));
    return `<div class="card stack"><div class="row"><div class="dom-ic" style="background:var(--sun-l);color:var(--sun-d)">${icon(gameIcon(t.game_id))}</div>
      <div class="spacer"><b>${esc(t.title)}</b><div class="muted small">${esc(t.frequency || '')}</div></div><b style="color:var(--teal)">${on.filter(Boolean).length}/7</b>
      ${isParent() ? `<button class="iconbtn" style="width:40px;height:40px;font-size:18px;box-shadow:none" aria-label="Fshi detyrën" data-a="delTask" data-v="${t.id}">${icon('no')}</button>` : ''}</div>
      <div class="days">${days.map((d, n) => { const day = addDays(S.week, n); return `<button class="day ${on[n] ? 'on' : ''} ${day === today ? 'today' : ''}" aria-label="${full[n]}" aria-pressed="${on[n]}" data-a="mark" data-v="${t.id}|${day}">${d}</button>`; }).join('')}</div></div>`;
  }).join('');
  const opts = S.games.filter((g) => GEN[g.id]).map((g) => `<option value="${g.id}">${esc(g.name)}</option>`).join('');
  return `<div class="row"><button class="iconbtn" aria-label="Java e kaluar" data-a="week" data-v="-7">${icon('back')}</button><div class="spacer" style="text-align:center"><b>Java ${dmy(S.week)} – ${dmy(addDays(S.week, 6))}</b></div><button class="iconbtn" aria-label="Java tjetër" data-a="week" data-v="7">${icon('next')}</button></div>
    ${list || '<div class="card"><p class="muted">Asnjë detyrë këtë javë. Shtoni një më poshtë.</p></div>'}
    <form class="card stack" data-f="task"><h2>Shto detyrë</h2>
      <label class="f">Loja ose aftësia<select name="game"><option value="">— Detyrë e lirë —</option>${opts}</select></label>
      <label class="f">Titulli<input type="text" name="title" placeholder="p.sh. Larja e duarve para ngrënies"></label>
      <label class="f">Sa shpesh<input type="text" name="freq" placeholder="p.sh. Një herë në ditë"></label>
      <button class="btn btn-s">Shto</button></form>`;
}
function tProfili() {
  const c = S.child;
  if (!isParent()) {
    return `<div class="card stack"><h2>${esc(c.name)}</h2><p class="muted">Jeni lidhur si terapist. Ndryshimet e profilit i bën prindi.</p></div>
      <button class="btn btn-s" data-a="export">Shkarko të dhënat (JSON)</button>
      <button class="btn btn-g" data-a="leave">Hiqu nga ky fëmijë</button>
      <button class="btn btn-g" data-a="signOut">Dil nga llogaria</button>`;
  }
  const inv = S.invite ? `<div class="stack"><p class="small"><b>Lidhja e ftesës</b> (vlen 14 ditë). Dërgojeni vetë te personi:</p><div class="linkbox">${esc(S.invite)}</div><button type="button" class="btn btn-s" data-a="copyInvite">Kopjo lidhjen</button></div>` : '';
  const mem = S.members.length ? S.members.map((m) => `<div class="gamerow"><span class="spacer">${esc(m.full_name || m.email || 'Përdorues')}${m.id === S.user.id ? ' (ju)' : ''}</span><span class="badge b-none">${m.role === 'therapist' ? 'Terapist' : 'Prind'}</span>${isParent() && m.id !== S.user.id ? `<button class="btn btn-g btn-xs" data-a="revoke" data-v="${m.id}">Hiq qasjen</button>` : ''}</div>`).join('') : '<p class="muted small">Po ngarkohet…</p>';
  return `${vChildForm(c)}
    <div class="card stack"><h2>Zëri në lojëra</h2><p class="muted small">${VOICE.recorded.size ? `Keni regjistruar ${VOICE.recorded.size} fraza me zërin tuaj.` : VOICE.hasVoice() ? 'Lojërat përdorin zërin shqip të gatshëm. Mund ta zëvendësoni me zërin tuaj.' : 'Ky telefon nuk ka zë shqip. Regjistroni udhëzimet me zërin tuaj, që fëmija t\u2019i dëgjojë.'}</p>
      <button class="btn btn-p" data-a="zeri">${icon('speaker')} Regjistro zërin tim</button>
      <p class="muted small">${icon('camera')} <b>Videot tuaja:</b> ${VOICE.vids.size ? `${VOICE.vids.size} video. Fëmija ju sheh dhe ju imiton në lojërat ku keni filmuar veten.` : 'Gjatë lojërave të të folurit dhe të imitimit, prekni «Filmo veten». Fëmija pastaj ju sheh në video dhe ju imiton.'}</p>
      ${VOICE.vids.size && isParent() ? '<button class="linkbtn danger" data-a="vidDelAll">Fshi të gjitha videot</button>' : ''}</div>
    <div class="card stack"><h2>Kush e sheh këtë fëmijë</h2>${mem}</div>
    <form class="card stack" data-f="invite"><h2>Fto terapistin ose prindin tjetër</h2>
      <label class="f">Email-i i tij/saj<input type="email" name="email" required></label>
      <label class="f">Roli<select name="role"><option value="therapist">Terapist / logoped</option><option value="parent">Prind</option></select></label>
      <button class="btn btn-s">Krijo ftesën</button>${inv}</form>
    <div class="card stack"><h2>Qasje për ndihmë</h2>${S.grant
      ? `<p class="muted small">Administratori i Hap pas Hapi mund t\u2019i shohë të dhënat e ${esc(c.name)} deri më <b>${dmy(S.grant)}</b>. Pastaj qasja mbyllet vetë.</p><button class="btn btn-g" data-a="helpOff">Mbyll qasjen tani</button>`
      : `<p class="muted small">Nëse keni një problem me app-in, mund ta lejoni administratorin të shohë të dhënat e ${esc(c.name)} për 7 ditë. Pa këtë leje, ai sheh vetëm statistika pa emra.</p><button class="btn btn-s" data-a="helpOn">Lejo për 7 ditë</button>`}</div>
    ${role() === 'parent' && S.acc && S.acc.sub ? `<div class="card stack"><h2>Abonimi</h2><p class="muted small">${S.acc.sub.status === 'active' ? `Aktiv · ${S.acc.sub.plan === 'year' ? 'vjetor' : 'mujor'}${S.acc.sub.current_period_end ? ` · deri më ${dmy(S.acc.sub.current_period_end)}` : ''}` : S.acc.sub.status === 'trialing' && S.acc.access ? `Prova falas deri më ${dmy(S.acc.sub.trial_ends_at)}` : S.acc.access ? 'Aktiv' : 'Jo aktiv'}</p><button class="btn btn-g" data-a="abonimi">${S.acc.sub.status === 'active' ? 'Shiko abonimin' : 'Abonohu'}</button></div>` : ''}
    <div class="card stack"><h2>Gjuha</h2>
      <span class="muted small">Gjuha e app-it (menytë, raportet, njoftimet)</span>${langChips()}
      <span class="muted small">Gjuha e lojërave të ${esc(c.name)}</span>
      <div class="langchips" data-notr>${window.HPH_I18N.LANGS.map(([k2, n2]) => `<button class="${gameLang() === k2 ? 'on' : ''}" data-a="gameLang" data-v="${k2}" lang="${k2}" ${isParent() ? '' : 'disabled'}>${n2}</button>`).join('')}</div>
      <span class="muted small">${gameLang() === 'sq' ? 'Të gjitha lojërat janë në shqip.' : 'Në këtë gjuhë janë gati lojërat që nuk varen nga tingujt e gjuhës: sendet, trupi, ngjyrat dhe konceptet, emocionet, kategoritë, radha, kujtesa, vëmendja, imitimi. Rimat, rrokjet dhe tingujt po përgatiten me logopedë.'}</span></div>
    <form class="card stack" data-f="region"><h2>Vendi</h2><p class="muted small">App-i e gjen vetë, për statistika sipas komunave dhe shteteve: ${S.profile?.region ? `<b>${esc(S.profile.region)}</b>` : S.profile?.country ? `<b>${esc(S.profile.country)}</b>` : 'ende pa u gjetur'}. Ruhet vetëm ky emër, jo vendndodhja. Nëse nuk është i saktë, ndryshojeni:</p>
      <select name="region" aria-label="Komuna ose shteti">${regionOptions(S.profile?.region || (S.profile?.country !== 'Kosovë' ? S.profile?.country : '') || '')}</select><button class="btn btn-g">Ruaj</button></form>
    <div class="card stack"><h2>Të dhënat tuaja</h2><p class="muted small">Të dhënat ruhen në databazën e Hap pas Hapi në BE. Mund t\u2019i shkarkoni kur t\u2019ju duhen.</p>
      <button class="btn btn-s" data-a="export">Shkarko të gjitha të dhënat (JSON)</button>
      <button class="btn btn-s" data-a="exportCsv">Shkarko rezultatet e lojërave (CSV)</button>
      <button class="btn btn-d" data-a="delChild">Fshi fëmijën dhe të gjitha të dhënat e tij</button></div>
    <button class="btn btn-g" data-a="signOut">Dil nga llogaria</button>`;
}
function gameIcon(gid) { const g = S.games.find((x) => x.id === gid); return g ? (D.DOMAIN_STYLE[g.domain_id] || {}).i || 'star' : 'check'; }

/* ---- raporti ---- */
function vReport() {
  const r = S.report; const s = r.summary || {};
  if (s.kind === 'logoped') return vLogoReport(r);
  const doms = (s.domains || []).map((d) => {
    const st = D.DOMAIN_STYLE[d.id] || {}; const [lab, cls] = statusOf(d.pct);
    return `<div class="card dom"><div class="row"><div class="dom-ic" style="background:${st.t};color:${st.c}">${icon(st.i)}</div><b class="spacer">${esc(d.name)}</b><span class="badge ${cls}">${lab}</span></div>
      <div class="bar"><i style="width:${Math.max(4, d.pct)}%;background:${st.c}"></i></div><span class="muted small">${d.pct}% · ${d.n} lojëra</span></div>`;
  }).join('');
  const prev = s.ver && s.ver !== 'demo' ? (S.reports || []).find((x) => x.id !== r.id && x.summary?.kind === 'test' && x.summary.band === s.band && x.summary.ver === s.ver && x.created_at < r.created_at) : null;
  const dl = (a, b) => { const d = a - b; return `<span class="delta ${d > 0 ? 'up' : d < 0 ? 'down' : ''}">${d > 0 ? '▲ +' : d < 0 ? '▼ ' : '= '}${d}</span>`; };
  const cmp = prev ? `<div class="card stack"><h2>Krahasuar me kontrollin e ${dmy(prev.created_at)}</h2>
      <div class="cmprow"><b class="spacer">Gjithsej</b><span class="muted">${prev.summary.total_pct}% → <b>${s.total_pct}%</b></span>${dl(s.total_pct, prev.summary.total_pct)}</div>
      ${(s.domains || []).map((d) => { const o = (prev.summary.domains || []).find((x) => x.id === d.id); return o ? `<div class="cmprow"><span class="spacer">${esc(d.name)}</span><span class="muted">${o.pct}% → <b>${d.pct}%</b></span>${dl(d.pct, o.pct)}</div>` : ''; }).join('')}
      <p class="muted small">Të dy kontrollet kanë të njëjtat lojëra dhe figura, prandaj krahasimi është i drejtë.</p></div>` : '';
  const weak = (s.domains || []).filter((d) => d.pct < 80);
  const tips = (weak.length ? weak : []).map((d) => `<li>${esc(d.name)}: ${esc(D.PRACTICE_TIP[d.id] || '')}</li>`).join('') || '<li>Vazhdoni me lojërat e përditshme: sot shkoi shumë mirë.</li>';
  return `<div class="report stack">
    <div class="row noprint"><button class="iconbtn" aria-label="Kthehu" data-a="closeReport">${icon('back')}</button><span class="spacer"></span><button class="btn btn-s" style="min-height:44px" data-a="print">Printo / PDF</button></div>
    <div class="row"><h1 class="spacer">Raporti i lojës së kontrollit</h1></div>
    <p class="muted"><b>${esc(S.child.name)}</b>${S.child.birth_date ? ' · ' + esc(ageText(S.child.birth_date)) : ''} · ${dmy(r.created_at)}</p>
    <div class="card row"><div style="width:84px;height:84px;border-radius:42px;background:var(--teal-l);color:var(--teal);display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;flex:none">${s.total_pct}%</div>
      <div><b style="font-size:18px">${s.total_pct >= 80 ? 'Shumë mirë sot!' : s.total_pct >= 50 ? 'Po përparon' : 'Ka fusha për ushtrim'}</b><div class="muted small">${s.items} lojëra · "Me ndihmë" llogaritet gjysmë pike</div></div></div>
    ${cmp}${doms}
    <div class="card"><h2>Çfarë të ushtrojmë këtë javë</h2><ul style="margin:8px 0 0;padding-left:20px">${tips}</ul></div>
    <p class="muted small">Ky raport tregon çfarë bëri fëmija gjatë lojës. Nuk është diagnozë. Për një vlerësim të plotë ndajeni me logopedin.</p>
    ${S.demo ? `<div class="card stack noprint"><h2>Ky ishte një kontroll i shkurtër provë</h2><p class="muted small">Ky raport nuk ruhet. Me llogari falas ruhet çdo lojë dhe çdo kontroll, shihni ecurinë javë pas jave dhe krijoni raportin e plotë për logopedin.</p>
      <button class="btn btn-p" data-a="demoSignup">Hap llogari falas</button><button class="btn btn-g" data-a="closeReport">Kthehu te prova</button></div>` : ''}
  </div>`;
}

/* ---------- pyetësori për prindin: motorika dhe vetëkujdesi ---------- */
const BI = ['b1', 'b2', 'b3', 'b4'];
const questItems = (band) => D.QUEST.map((sec) => ({ ...sec, items: sec.items.map(([t, b], n) => ({ id: `${sec.k}-${n}`, t, b })).filter((x) => BI.indexOf(x.b) <= BI.indexOf(band)) }));
function vPyetesori() {
  const band = bandOf(); const secs = questItems(band); const a = S.qDraft || {};
  const total = secs.reduce((n, x) => n + x.items.length, 0), done = Object.keys(a).length;
  return `<div class="top"><button class="iconbtn" aria-label="Kthehu" data-a="qBack">${icon('back')}</button><b class="spacer" style="font-size:19px">Pyetësori për prindin</b></div>
  <div class="content stack"><div class="card stack"><p>Motorika globale, motorika fine dhe vetëkujdesi ushtrohen në shtëpi me trup e me duar. Shënoni çfarë bën ${esc(S.child.name)} sot. Pyetjet janë për grupin <b>${esc(bandInfo(band).n)}</b> dhe për moshat më të vogla.</p>
    <div class="bar"><i style="width:${total ? Math.round(100 * done / total) : 0}%;background:var(--teal)"></i></div><span class="muted small">${done} nga ${total} pyetje</span></div>
  ${secs.map((sec) => `<div class="card stack"><h2>${esc(sec.n)}</h2>${sec.items.map((x) => `<div class="qrow"><span>${esc(x.t)}</span><div class="qans">${D.QANS.map(([k, l]) => `<button class="${a[x.id] === k ? 'on' : ''} q-${k}" data-a="qAns" data-v="${x.id}|${k}" aria-pressed="${a[x.id] === k}">${l}</button>`).join('')}</div></div>`).join('')}</div>`).join('')}
  <label class="f card">Shënime për logopedin ose terapistin <span class="muted small">(opsionale)</span><textarea id="qnotes" rows="3" placeholder="p.sh. i lodhen duart shpejt kur vizaton">${esc(S.qNotes || '')}</textarea></label>
  <button class="btn btn-p btn-big" data-a="qSave" ${done ? '' : 'disabled'}>Ruaj dhe shiko përmbledhjen</button></div>`;
}
function questSummary(q) {
  const secs = questItems(q.band); const bi = BI.indexOf(q.band);
  return secs.map((sec) => {
    const rows = sec.items.map((x) => ({ ...x, a: q.answers[x.id] }));
    const cnt = Object.fromEntries(D.QANS.map(([k]) => [k, rows.filter((r) => r.a === k).length]));
    const younger = rows.filter((r) => (r.a === 'jo' || r.a === 'ndihme') && BI.indexOf(r.b) < bi);
    const now = rows.filter((r) => (r.a === 'jo' || r.a === 'ndihme') && BI.indexOf(r.b) === bi);
    return { ...sec, rows, cnt, younger, now };
  });
}
function vPyetesoriR() {
  const q = S.quest; const sum = questSummary(q); const flag = sum.some((x) => x.younger.some((r) => r.a === 'jo'));
  return `<div class="report stack">
    <div class="row noprint"><button class="iconbtn" aria-label="Kthehu" data-a="qBack">${icon('back')}</button><span class="spacer"></span><button class="btn btn-s" style="min-height:44px" data-a="print">Printo / PDF</button></div>
    <h1>Pyetësori i prindit</h1><p class="muted">${esc(S.child.name)} · ${esc(ageText(S.child.birth_date) || bandInfo(q.band).n)} · ${dmy(q.created_at)} · grupi ${esc(bandInfo(q.band).n)}</p>
    ${sum.map((x) => `<div class="card stack"><h2>${esc(x.n)}</h2>
      <div class="qsum"><span class="q-po">${x.cnt.po} vetë</span><span class="q-ndihme">${x.cnt.ndihme} me ndihmë</span><span class="q-jo">${x.cnt.jo} ende jo</span>${x.cnt.dij ? `<span class="q-dij">${x.cnt.dij} nuk e di</span>` : ''}</div>
      ${x.younger.length ? `<p><b>Për t\u2019i ushtruar dhe për t\u2019i biseduar me logopedin</b></p><ul>${x.younger.map((r) => `<li>${esc(r.t)} – <b>${r.a === 'jo' ? 'ende jo' : 'me ndihmë'}</b></li>`).join('')}</ul>` : ''}
      ${x.now.length ? `<p><b>Po i mëson tani</b></p><ul>${x.now.map((r) => `<li>${esc(r.t)} – ${r.a === 'jo' ? 'ende jo' : 'me ndihmë'}</li>`).join('')}</ul>` : ''}
      ${!x.younger.length && !x.now.length ? '<p class="muted">Të gjitha të shënuara si «po, vetë» ose «nuk e di».</p>' : ''}</div>`).join('')}
    ${q.notes ? `<div class="card stack"><h2>Shënimet e prindit</h2><p style="white-space:pre-wrap">${esc(q.notes)}</p></div>` : ''}
    <div class="card stack small"><p>${flag ? '<b>Disa aftësi janë shënuar «ende jo».</b> Mund ta ndani këtë pasqyrë me pediatrin, logopedin ose terapistin okupacional.' : 'Ky pyetësor jep vetëm një pamje të përafërt.'}</p>
      <p class="muted">Kjo është pasqyrë e asaj që prindi sheh në shtëpi. Nuk është vlerësim dhe as diagnozë. Çdo fëmijë zhvillohet me ritmin e vet.</p></div></div>`;
}

/* ---------- raporti për logopedin ---------- */
const HELP = ['Vetë', 'Me nxitje me gojë', 'Me ndihmë të pjesshme', 'Me ndihmë të plotë'];
function vLogoForm() {
  const to = ymd(), from = addDays(to, -29);
  return `<div class="top"><button class="iconbtn" aria-label="Kthehu" data-a="logoBack">${icon('back')}</button><b class="spacer" style="font-size:19px">Raport për logopedin</b></div>
  <div class="content stack"><form class="card stack" data-f="logo">
    <p class="muted">Raporti përmbledh çfarë bëri ${esc(S.child.name)} në lojëra dhe detyra gjatë periudhës që zgjidhni. Mund ta printoni ose ta ruani si PDF dhe t\u2019ia jepni logopedit.</p>
    <label class="f">Periudha<select name="per"><option value="7">7 ditët e fundit</option><option value="30" selected>30 ditët e fundit</option><option value="90">3 muajt e fundit</option><option value="x">Zgjidh datat</option></select></label>
    <div class="row logodates"><label class="f spacer">Nga<input type="date" name="from" value="${from}"></label><label class="f spacer">Deri<input type="date" name="to" value="${to}"></label></div>
    <label class="f">Çfarë keni vënë re në shtëpi? <span class="muted small">(opsionale)</span><textarea name="notes" rows="4" placeholder="p.sh. fjalë të reja, si e kërkon atë që do, situata ku e ka të vështirë"></textarea></label>
    <label class="f">Pyetje për logopedin <span class="muted small">(opsionale)</span><textarea name="qs" rows="3" placeholder="p.sh. a duhet të ushtrojmë më shumë tingullin «r»?"></textarea></label>
    <button class="btn btn-p">Krijo raportin</button>
  </form></div>`;
}
const pctOf = (a, b) => b ? Math.round(100 * a / b) : null;
const catOf = (t) => t.correct && t.prompt_level === 0 ? 0 : (t.prompt_level === 1 || t.prompt_level === 2) ? 1 : 2; // 0 vetë, 1 me ndihmë, 2 ende jo
async function buildLogo(from, to, notes, qs) {
  const id = S.childId, end = addDays(to, 1);
  const tFrom = new Date(from + 'T00:00:00').toISOString(), tTo = new Date(end + 'T00:00:00').toISOString();
  const all = []; let off = 0;
  for (;;) {
    const { data, error } = await sb.from('trials').select('game_id,level,correct,prompt_level,created_at,session_id,mode,item,voiced').eq('child_id', id).gte('created_at', tFrom).lt('created_at', tTo).order('created_at').range(off, off + 999);
    if (error) throw error; all.push(...data); if (data.length < 1000) break; off += 1000;
  }
  const [ses, reps, tasks, sched] = await Promise.all([
    sb.from('sessions').select('id,kind,started_at').eq('child_id', id).gte('started_at', tFrom).lt('started_at', tTo),
    sb.from('reports').select('created_at,summary').eq('child_id', id).gte('created_at', tFrom).lt('created_at', tTo).order('created_at'),
    sb.from('tasks').select('id,title,game_id,week_start').eq('child_id', id).gte('week_start', addDays(from, -6)).lte('week_start', to),
    sb.from('schedule_log').select('day').eq('child_id', id).gte('day', from).lte('day', to)
  ]);
  for (const r of [ses, reps, tasks, sched]) if (r.error) throw r.error;
  const tids = tasks.data.map((t) => t.id);
  const marks = tids.length ? (await sb.from('task_marks').select('task_id,day').in('task_id', tids).gte('day', from).lte('day', to)).data || [] : [];
  const testIds = new Set(ses.data.filter((s) => s.kind === 'test').map((s) => s.id));
  const gm = Object.fromEntries(S.games.map((g) => [g.id, g]));
  const count = (list) => { const c = [0, 0, 0]; list.forEach((t) => c[catOf(t)]++); return c; };
  const days = new Set(all.map((t) => ymd(new Date(t.created_at))));
  const mid = new Date((new Date(tFrom).getTime() + new Date(tTo).getTime()) / 2).toISOString();
  const half = (list) => { const a = list.filter((t) => t.created_at < mid), b = list.filter((t) => t.created_at >= mid); return [a.length >= 5 ? pctOf(count(a)[0], a.length) : null, b.length >= 5 ? pctOf(count(b)[0], b.length) : null]; };
  const helpLv = [0, 0, 0, 0]; all.forEach((t) => { if (t.prompt_level >= 0 && t.prompt_level <= 3) helpLv[t.prompt_level]++; });
  // sipas lojës
  const byGame = {}; all.forEach((t) => (byGame[t.game_id] = byGame[t.game_id] || []).push(t));
  const spBy = Object.fromEntries(S.sp.map((x) => [x.game_id, x]));
  const games = Object.entries(byGame).map(([gid, l]) => {
    const c = count(l); const [h1, h2] = half(l);
    return { id: gid, name: gm[gid]?.name || gid, dom: gm[gid]?.domain_id || '', n: l.length, solo: pctOf(c[0], l.length), help: pctOf(c[1], l.length), no: pctOf(c[2], l.length), lvl: Math.max(...l.map((t) => t.level || 1)), days: new Set(l.map((t) => ymd(new Date(t.created_at)))).size, h1, h2, mastered: !!spBy[gid]?.mastered, parent: !!gm[gid]?.parent_scored, last: l[l.length - 1].created_at };
  }).sort((a, b) => S.domains.findIndex((d) => d.id === a.dom) - S.domains.findIndex((d) => d.id === b.dom) || b.n - a.n);
  const domains = S.domains.map((d) => {
    const l = all.filter((t) => gm[t.game_id]?.domain_id === d.id); if (!l.length) return null;
    const c = count(l); const [h1, h2] = half(l);
    return { id: d.id, name: d.name, n: l.length, solo: pctOf(c[0], l.length), help: pctOf(c[1], l.length), h1, h2, games: new Set(l.map((t) => t.game_id)).size };
  }).filter(Boolean);
  // javët
  const wk = (s) => { const d = new Date(s); const k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return ymd(d); };
  const weeks = {}; all.forEach((t) => { const w = wk(t.created_at); (weeks[w] = weeks[w] || []).push(t); });
  const weekly = Object.keys(weeks).sort().map((w) => ({ w, n: weeks[w].length, solo: pctOf(count(weeks[w])[0], weeks[w].length) }));
  const c = count(all); const [h1, h2] = half(all);
  const tests = reps.data.filter((r) => r.summary?.kind === 'test').map((r) => ({ at: r.created_at, total: r.summary.total_pct, items: r.summary.items, domains: (r.summary.domains || []).map((d) => ({ name: d.name, pct: d.pct })) }));
  const taskRows = tasks.data.map((t) => ({ title: t.title, week: t.week_start, done: marks.filter((m) => m.task_id === t.id).length }));
  // programi: kuptueshmëri / verbale / gjeneralizim për çdo njësi
  const prog = [...P.UNITS, ...L.M].map((un) => { const l = all.filter((t) => t.game_id === un.id); if (!l.length) return null;
    const rows = modesOf(un.id).map(([mk, md]) => { const x = l.filter((t) => t.mode === mk); return x.length ? { mode: md.n, n: x.length, solo: pctOf(count(x)[0], x.length) } : null; }).filter(Boolean);
    return { name: un.n, rows }; }).filter(Boolean);
  // fjalët / sendet që i ka ende të vështira
  const byItem = {}; all.filter((t) => t.item).forEach((t) => { const k = t.game_id + '|' + (t.mode || '') + '|' + t.item; (byItem[k] = byItem[k] || []).push(t); });
  const hard = Object.entries(byItem).map(([k, l]) => { const [gid, md, item] = k.split('|'); return { game: gm[gid]?.name || gid, mode: md, modeN: md ? modeName(gid, md) : '', item, n: l.length, solo: pctOf(count(l)[0], l.length) }; })
    .filter((x) => x.n >= 2 && x.solo < 50).sort((a, b) => a.solo - b.solo || b.n - a.n).slice(0, 15);
  // fjalët e para: shënimi i fundit për secilën fjalë
  const fw = {}; all.filter((t) => t.game_id === 'fjalet-para' && t.item).sort((a, b) => (a.created_at < b.created_at ? -1 : 1)).forEach((t) => { fw[t.item] = t.prompt_level; });
  const first = { yes: Object.keys(fw).filter((k) => fw[k] === 0), help: Object.keys(fw).filter((k) => fw[k] === 1 || fw[k] === 2), no: Object.keys(fw).filter((k) => fw[k] >= 3) };
  const q = (S.quests || []).find((x) => x.created_at < tTo);
  const quest = q ? { at: q.created_at, band: q.band, notes: q.notes, secs: questSummary(q).map((x) => ({ n: x.n, cnt: x.cnt, younger: x.younger.map((r) => [r.t, r.a]), now: x.now.map((r) => [r.t, r.a]) })) } : null;
  const goals = (S.goals || []).filter((g) => g.created_at < tTo).map((g) => { const x = goalStat(g, all);
    return { title: g.title, target: goalTarget(g), pct: g.target_pct, due: g.due_date, status: g.status, set: g.created_at, n: x.n, start: x.start, now: x.now }; });
  const ch = S.child;
  return {
    kind: 'logoped', prog, hard, first, quest, goals, band: bandOf(), from, to, made_by: S.profile?.full_name || '', made_role: role(),
    child: { name: ch.name, age: ageText(ch.birth_date), birth: ch.birth_date, comm: ch.communication || [], likes: ch.likes || [], motiv: ch.motivators || [] },
    total: { trials: all.length, sessions: ses.data.length, tests: testIds.size, days: days.size, solo: pctOf(c[0], all.length), help: pctOf(c[1], all.length), no: pctOf(c[2], all.length), h1, h2 },
    helpLv, voice: (() => { const v = all.filter((t) => t.voiced != null); return { n: v.length, y: v.filter((t) => t.voiced).length, sayY: v.filter((t) => t.voiced && t.prompt_level === 0 && t.correct).length }; })(), domains, games, weekly, testsList: tests, tasks: taskRows, schedDays: new Set(sched.data.map((x) => x.day)).size,
    mastered: games.filter((g) => g.mastered).map((g) => g.name),
    notes: notes || '', qs: qs || ''
  };
}
const trend = (a, b) => a == null || b == null ? '<span class="muted">—</span>' : b - a >= 10 ? `<b style="color:var(--ok)">↑ ${a}% → ${b}%</b>` : a - b >= 10 ? `<b style="color:#B03A2E">↓ ${a}% → ${b}%</b>` : `<span>≈ ${a}% → ${b}%</span>`;
const stOf = (g) => g.mastered ? ['E përvetësuar', 'b-ok'] : g.solo >= 80 ? ['E sigurt', 'b-ok'] : g.solo >= 50 ? ['Në zhvillim', 'b-mid'] : ['Për ushtrim', 'b-low'];
function weekChart(wk) {
  if (wk.length < 2) return '';
  const W = 320, H = 130, bw = Math.min(36, (W - 20) / wk.length - 6);
  const bars = wk.map((x, i) => { const h = Math.round((x.solo || 0) * 0.9); const xx = 10 + i * ((W - 20) / wk.length); return `<rect x="${xx}" y="${H - 22 - h}" width="${bw}" height="${h}" rx="4" fill="var(--teal)"/><text x="${xx + bw / 2}" y="${H - 26 - h}" font-size="10" text-anchor="middle" fill="var(--ink)">${x.solo ?? ''}%</text><text x="${xx + bw / 2}" y="${H - 8}" font-size="9" text-anchor="middle" fill="var(--muted)">${x.w.slice(8, 10)}.${x.w.slice(5, 7)}</text>`; }).join('');
  return `<div class="card"><h2>Ecuria javë pas jave</h2><p class="muted small">Përqindja e përgjigjeve pa ndihmë, sipas javës (data = e hëna e javës).</p><svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:520px;display:block" role="img" aria-label="Ecuria javore"><line x1="6" x2="${W - 6}" y1="${H - 22}" y2="${H - 22}" stroke="var(--line)"/>${bars}</svg></div>`;
}
function logoGoals(s) {
  if (!s.goals || !s.goals.length) return '';
  const st = { aktiv: 'aktiv', arritur: 'arritur', pezulluar: 'pezulluar' };
  return `<div class="card stack"><h2>Synimet</h2><div class="tw"><table class="lt"><thead><tr><th>Synimi</th><th>Kriteri</th><th>Në fillim</th><th>Tani</th><th>Statusi</th></tr></thead><tbody>
    ${s.goals.map((g) => `<tr><td><b>${esc(g.title)}</b>${g.target ? `<br><span class="muted small">${esc(g.target)}</span>` : ''}</td><td>${g.target ? g.pct + '%' : '—'}</td><td>${g.n >= 20 && g.start != null ? g.start + '%' : '—'}</td><td>${g.now != null ? `<b>${g.now}%</b> <span class="muted small">(${g.n})</span>` : '—'}</td><td>${st[g.status]}${g.due ? `<br><span class="muted small">afati ${dmy(g.due)}</span>` : ''}</td></tr>`).join('')}
    </tbody></table></div><p class="muted small">«Në fillim»: 10 përgjigjet e para pas vendosjes së synimit brenda periudhës; «Tani»: 20 përgjigjet e fundit; pa ndihmë.</p></div>`;
}
function logoCompare(r) {
  const prev = (S.reports || []).find((x) => x.id !== r.id && x.summary?.kind === 'logoped' && x.created_at < r.created_at && x.summary.total?.trials);
  const s = r.summary; if (!prev || !s.total.trials) return '';
  const p = prev.summary; const dl = (a, b) => { if (a == null || b == null) return '—'; const d = a - b; return `<span class="delta ${d > 0 ? 'up' : d < 0 ? 'down' : ''}">${d > 0 ? '+' : ''}${d}</span>`; };
  const rows = s.domains.map((d) => { const o = p.domains.find((x) => x.id === d.id); return `<tr><td>${esc(d.name)}</td><td>${o ? o.solo + '%' : '—'}</td><td><b>${d.solo}%</b></td><td>${o ? dl(d.solo, o.solo) : 'e re'}</td></tr>`; }).join('');
  const nowM = new Set(s.mastered || []); const newM = [...nowM].filter((x) => !(p.mastered || []).includes(x));
  return `<div class="card stack"><h2>Krahasuar me raportin e mëparshëm</h2><p class="muted small">Raporti i ${dmy(prev.created_at)}, periudha ${dmy(p.from)} – ${dmy(p.to)}. Shifrat janë përgjigje pa ndihmë.</p>
    <div class="tw"><table class="lt"><thead><tr><th>Fusha</th><th>Atëherë</th><th>Tani</th><th>Ndryshimi</th></tr></thead><tbody>
    <tr><td><b>Gjithsej</b></td><td>${p.total.solo}%</td><td><b>${s.total.solo}%</b></td><td>${dl(s.total.solo, p.total.solo)}</td></tr>${rows}</tbody></table></div>
    ${newM.length ? `<p><b>Të përvetësuara që nga raporti i kaluar:</b> ${newM.map(esc).join(', ')}.</p>` : ''}
    <p class="muted small">Ditë me ushtrime: ${p.total.days} atëherë, ${s.total.days} tani.</p></div>`;
}
function vLogoReport(r) {
  const s = r.summary; const t = s.total; const ch = s.child;
  const list = (a) => a && a.length ? a.map(esc).join(', ') : '—';
  const doms = s.domains.map((d) => `<tr><td>${esc(d.name)}</td><td>${d.n}</td><td><b>${d.solo}%</b></td><td>${d.help}%</td><td>${trend(d.h1, d.h2)}</td></tr>`).join('');
  const games = s.games.map((g) => { const [l, c] = stOf(g); return `<tr><td>${esc(g.name)}${g.parent ? ' <span class="muted small">(vëzhgim i prindit)</span>' : ''}</td><td>${g.n}</td><td>${g.days}</td><td><b>${g.solo}%</b></td><td>${g.help}%</td><td>${g.lvl}</td><td>${trend(g.h1, g.h2)}</td><td><span class="badge ${c}">${l}</span></td></tr>`; }).join('');
  const help = s.helpLv.map((n, k) => `<tr><td>${HELP[k]}</td><td>${n}</td><td>${pctOf(n, t.trials) ?? 0}%</td></tr>`).join('');
  const tests = s.testsList.length ? s.testsList.map((x) => `<div class="gamerow"><span class="spacer"><b>${dmy(x.at)}</b> · ${x.items} pyetje<div class="muted small">${x.domains.map((d) => `${esc(d.name)} ${d.pct}%`).join(' · ')}</div></span><span class="badge b-none">${x.total}%</span></div>`).join('') : '<p class="muted small">Nuk u luajt loja e kontrollit në këtë periudhë.</p>';
  const tasks = s.tasks.length ? s.tasks.map((x) => `<tr><td>${esc(x.title)}</td><td>${dmy(x.week)}</td><td>${x.done} ditë</td></tr>`).join('') : '';
  const strong = s.games.filter((g) => g.n >= 5 && (g.mastered || g.solo >= 80)).map((g) => g.name);
  const weak = s.games.filter((g) => g.n >= 5 && !g.mastered && g.solo < 50).map((g) => g.name);
  return `<div class="report logo stack">
    <div class="row noprint"><button class="iconbtn" aria-label="Kthehu" data-a="closeReport">${icon('back')}</button><span class="spacer"></span><button class="btn btn-s" style="min-height:44px" data-a="print">Printo / PDF</button></div>
    <h1>Raport për logopedin</h1>
    <p class="muted">Hap pas Hapi · periudha <b>${dmy(s.from)} – ${dmy(s.to)}</b> · krijuar më ${dmy(r.created_at)}${s.made_by ? ` nga ${esc(s.made_by)} (${s.made_role === 'therapist' ? 'terapist' : 'prind'})` : ''}</p>
    <div class="card stack"><h2>Fëmija</h2>
      <table class="lt"><tr><th>Emri</th><td>${esc(ch.name)}</td></tr><tr><th>Mosha</th><td>${esc(ch.age || '—')}${ch.birth ? ` (lindur ${dmy(ch.birth)})` : ''}</td></tr>
      <tr><th>Si komunikon</th><td>${list(ch.comm)}</td></tr><tr><th>Çfarë i pëlqen</th><td>${list(ch.likes)}</td></tr><tr><th>Çfarë e motivon</th><td>${list(ch.motiv)}</td></tr></table></div>
    ${t.trials ? `
    <div class="card stack"><h2>Përmbledhje</h2>
      <div class="kpis"><div><b>${t.days}</b><span>ditë me ushtrime</span></div><div><b>${t.sessions}</b><span>seanca loje</span></div><div><b>${t.trials}</b><span>përgjigje gjithsej</span></div><div><b>${t.solo}%</b><span>pa ndihmë</span></div></div>
      <p>Pa ndihmë: <b>${t.solo}%</b> · me ndihmë: <b>${t.help}%</b> · ende jo / gabim: <b>${t.no}%</b>. Ndryshimi nga gjysma e parë në të dytën e periudhës: ${trend(t.h1, t.h2)}.</p>
      ${strong.length ? `<p><b>Më të sigurtat:</b> ${strong.map(esc).join(', ')}.</p>` : ''}
      ${weak.length ? `<p><b>Kanë nevojë për më shumë ushtrim:</b> ${weak.map(esc).join(', ')}.</p>` : ''}
      ${s.mastered.length ? `<p><b>Të përvetësuara</b> (≥80% pa ndihmë në 3 seancat e fundit): ${s.mastered.map(esc).join(', ')}.</p>` : ''}</div>
    ${logoGoals(s)}${logoCompare(r)}
    ${weekChart(s.weekly)}
    <div class="card stack"><h2>Sipas fushave</h2><div class="tw"><table class="lt"><thead><tr><th>Fusha</th><th>Përgj.</th><th>Pa ndihmë</th><th>Me ndihmë</th><th>Ndryshimi</th></tr></thead><tbody>${doms}</tbody></table></div></div>
    <div class="card stack"><h2>Sipas lojërave</h2><div class="tw"><table class="lt"><thead><tr><th>Loja</th><th>Përgj.</th><th>Ditë</th><th>Pa ndihmë</th><th>Me ndihmë</th><th>Niveli</th><th>Ndryshimi</th><th>Gjendja</th></tr></thead><tbody>${games}</tbody></table></div></div>
    ${s.prog && s.prog.length ? `<div class="card stack"><h2>Programi i librit: sipas mënyrës</h2><p class="muted small">Kuptueshmëri (REC), verbale (EKS), gjeneralizim dhe mënyrat e tjera të librit. Përqindja pa ndihmë dhe numri i provave.</p><div class="tw"><table class="lt"><thead><tr><th>Moduli</th><th>Mënyra</th><th>Pa ndihmë</th><th>Prova</th></tr></thead><tbody>${s.prog.map((x) => (x.rows || (x.m ? Object.entries(x.m).filter(([, v]) => v).map(([k, v]) => ({ mode: ({ r: 'Kuptueshmëri', e: 'Verbale', g: 'Gjeneralizim' })[k], ...v })) : [])).map((r, i) => `<tr><td>${i ? '' : `<b>${esc(x.name)}</b>`}</td><td>${esc(r.mode)}</td><td><b>${r.solo}%</b></td><td>${r.n}</td></tr>`).join('')).join('')}</tbody></table></div></div>` : ''}
    ${s.first && s.first.yes.length + s.first.help.length + s.first.no.length ? `<div class="card stack"><h2>Fjalët e para</h2><p class="muted small">Sipas shënimit të fundit të prindit për secilën fjalë në këtë periudhë.</p><table class="lt"><tbody>${[['I thotë vetë', s.first.yes], ['Me ndihmë', s.first.help], ['Ende jo', s.first.no]].map(([n, l]) => `<tr><td><b>${n}</b></td><td>${l.length}</td><td data-notr>${esc(l.join(', ') || '–')}</td></tr>`).join('')}</tbody></table></div>` : ''}
    ${s.hard && s.hard.length ? `<div class="card stack"><h2>Ende të vështira</h2><p class="muted small">Fjalë, sende ose koncepte me më pak se 50% pa ndihmë (të paktën 2 provë).</p><table class="lt"><thead><tr><th>Çka</th><th>Ku</th><th>Pa ndihmë</th></tr></thead><tbody>${s.hard.map((x) => `<tr><td data-notr><b>${esc(x.item)}</b></td><td>${esc(x.game)}${x.modeN ? ` · ${esc(x.modeN.toLowerCase())}` : ''}</td><td>${x.solo}% <span class="muted small">(${x.n})</span></td></tr>`).join('')}</tbody></table></div>` : ''}
    ${s.voice && s.voice.n ? `<div class="card stack"><h2>Përpjekjet për të folur</h2><p>Fëmija shtypi «Fol!» në ${s.voice.n} ushtrime të të folurit. Mikrofoni dëgjoi zë në ${pctOf(s.voice.y, s.voice.n)}% të tyre (${s.voice.y} herë). Prindi shënoi «vetë» në ${s.voice.sayY} prej tyre.</p><p class="muted small">Mikrofoni dallon vetëm nëse fëmija nxori zë; nuk e kupton fjalën dhe nuk e regjistron zërin.</p></div>` : ''}
    <div class="card stack"><h2>Sa ndihmë iu dha</h2><table class="lt"><thead><tr><th>Lloji i ndihmës</th><th>Herë</th><th>Pjesa</th></tr></thead><tbody>${help}</tbody></table></div>`
    : '<div class="card"><p>Në këtë periudhë nuk ka lojëra të regjistruara.</p></div>'}
    <div class="card stack"><h2>Loja e kontrollit</h2>${tests}</div>
    <div class="card stack"><h2>Detyrat e shtëpisë dhe orari</h2>${tasks ? `<table class="lt"><thead><tr><th>Detyra</th><th>Java</th><th>U krye</th></tr></thead><tbody>${tasks}</tbody></table>` : '<p class="muted small">Nuk kishte detyra në këtë periudhë.</p>'}<p class="small">Orari i ditës u përdor <b>${s.schedDays}</b> ditë.</p></div>
    ${s.quest ? `<div class="card stack"><h2>Pyetësori i prindit: motorika dhe vetëkujdesi</h2><p class="muted small">Plotësuar më ${dmy(s.quest.at)}, grupi ${esc(bandInfo(s.quest.band).n)}.</p>${s.quest.secs.map((x) => `<p><b>${esc(x.n)}:</b> ${x.cnt.po} vetë · ${x.cnt.ndihme} me ndihmë · ${x.cnt.jo} ende jo</p>${x.younger.length ? `<ul>${x.younger.map(([t, a]) => `<li>${esc(t)} – <b>${a === 'jo' ? 'ende jo' : 'me ndihmë'}</b> <span class="muted small">(zakonisht më herët)</span></li>`).join('')}</ul>` : ''}`).join('')}${s.quest.notes ? `<p style="white-space:pre-wrap"><i>${esc(s.quest.notes)}</i></p>` : ''}</div>` : ''}
    ${s.notes ? `<div class="card stack"><h2>Vëzhgimet e prindit</h2><p style="white-space:pre-wrap">${esc(s.notes)}</p></div>` : ''}
    ${s.qs ? `<div class="card stack"><h2>Pyetje për logopedin</h2><p style="white-space:pre-wrap">${esc(s.qs)}</p></div>` : ''}
    <div class="card stack small"><h2>Si u mblodhën të dhënat</h2>
      <p>Të dhënat vijnë nga lojërat në app, të luajtura në shtëpi me prindin. Në lojërat në ekran, përgjigja e parë e gabuar shënohet "me ndihmë", sepse app-i pastaj e tregon përgjigjen. Në lojërat "vëzhgim i prindit" (imitimi, të folurit, artikulimi), prindi shënon nëse fëmija e bëri vetë, me ndihmë ose ende jo.</p>
      <p>Një lojë quhet e përvetësuar kur fëmija arrin të paktën 80% pa ndihmë në 3 seancat e fundit. "Ndryshimi" krahason gjysmën e parë me gjysmën e dytë të periudhës (kur ka të paktën 5 përgjigje në secilën).</p>
      <p>Artikulimi raportohet veçmas dhe nuk krahasohet me moshën, sepse disa tinguj janë normalë të mungojnë deri në një moshë të caktuar. Këtë e vlerëson logopedi.</p>
      <p><b>Ky raport nuk është vlerësim i standardizuar dhe as diagnozë.</b> Shërben si informacion shtesë për logopedin, krahas vlerësimit të tij.</p></div>
  </div>`;
}

/* ---- pjesa e fëmijës ---- */
function kidTop(title, back = 'home') {
  return `<div class="kid-top"><button class="iconbtn" aria-label="Kthehu" data-a="kid" data-v="${back}">${icon('back')}</button><h1 class="spacer" style="font-size:25px">${esc(title)}</h1><div class="tokpill">${smile('ic')} ${Math.min(S.tokens, 99)}</div></div>`;
}
function nowItem() { return S.sched.find((x) => !S.schedDone.includes(x.id)); }
function nextAfter(it) { if (!it) return null; const i = S.sched.indexOf(it); return S.sched.slice(i + 1).find((x) => !S.schedDone.includes(x.id)) || null; }
function nowNext(link) {
  const now = nowItem(), nx = nextAfter(now);
  if (!S.sched.length) return '';
  if (!now) return `<div class="nownext alldone">${smile('slotf')}<b>Mbarove gjithë orarin e sotëm!</b></div>`;
  return `<div class="nownext"><button class="now" ${link ? 'data-a="kid" data-v="orari"' : `data-a="sched" data-v="${now.id}"`}><span class="sq">${sicon(now.icon)}</span><span class="spacer"><span class="small" style="color:var(--teal);font-weight:900;display:block">TANI</span><b style="font-size:26px">${esc(now.label)}</b></span>${link ? '' : `<span class="tick">${icon('check')}</span>`}</button>
    ${nx ? `<div class="then"><span class="sq">${sicon(nx.icon)}</span><span><span class="small" style="font-weight:900;display:block;color:var(--muted)">PASTAJ</span><b>${esc(nx.label)}</b></span></div>` : ''}</div>`;
}
function vKid() {
  const k = S.kid;
  if (S.game) return vGame();
  if (k.screen === 'orari') {
    const now = nowItem();
    return kidTop('Orari i ditës') + nowNext() + `<div class="stack">${S.sched.map((x) => { const done = S.schedDone.includes(x.id); return `<button class="sched ${done ? 'done' : ''} ${now && now.id === x.id ? 'now' : ''}" data-a="sched" data-v="${x.id}" aria-pressed="${done}"><span class="sq">${sicon(x.icon)}</span><span class="spacer">${esc(x.label)}</span><span class="tick">${done ? icon('check') : ''}</span></button>`; }).join('') || '<p class="muted">Orari është bosh.</p>'}</div>`;
  }
  if (k.screen === 'hapat') {
    return kidTop('Hapat') + `<div class="grid2">${Object.entries(D.SEQS).map(([id, s]) => `<button class="tile" style="background:#fff;height:200px" data-a="seq" data-v="${id}"><span class="circ" style="background:var(--sun-l);color:var(--sun-d)">${icon(s.i)}</span>${esc(s.title)}<span class="muted small">${s.steps.length} hapa</span></button>`).join('')}</div>`;
  }
  if (k.screen === 'seq') {
    const s = D.SEQS[k.seq]; const st = s.steps[k.step];
    if (k.step >= s.steps.length) return kidTop(s.title, 'hapat') + celebrate('Fitove një fytyrë të qeshur', 'hapat');
    return kidTop(s.title, 'hapat') + `<div class="stack" style="flex:1;align-items:stretch;text-align:center">
      <div class="stepdots">${s.steps.map((_, n) => `<i class="${n <= k.step ? 'on' : ''}"></i>`).join('')}</div>
      <span class="muted" style="font-weight:800">Hapi ${k.step + 1} nga ${s.steps.length}</span>
      <div class="bigpic">${sicon(st[1])}</div>
      <p style="font-size:34px;font-weight:900">${esc(st[0])}</p>
      <div class="row" style="margin-top:auto">${k.step > 0 ? `<button class="btn btn-s btn-big" style="flex:1" data-a="seqPrev">Prapa</button>` : ''}<button class="btn btn-p btn-big" style="flex:2" data-a="seqNext">${k.step === s.steps.length - 1 ? 'Mbarova' : 'Tjetri'}</button></div></div>`;
  }
  if (k.screen === 'njesia') {
    const un = P.UNITS.find((x) => x.id === k.unit) || L.M.find((x) => x.id === k.unit); const bi = ['b1', 'b2', 'b3', 'b4'];
    const parentKinds = (mk, md) => md.items ? md.items.every((x) => x.kind === 'parent') : (mk === 'e' && !md.make);
    return kidTop(un.n) + `<div class="stack">${modesOf(un.id).map(([m, md]) => { const early = md.band && bi.indexOf(bandOf()) < bi.indexOf(md.band); const cls = 'reg'.includes(m) && m.length === 1 ? m : 'x';
      const withParent = P.MODES[m] ? m === 'e' : parentKinds(m, md);
      return `<button class="modebtn m-${cls}" data-a="unitMode" data-v="${m}"><span class="mv">${esc(md.v || (withParent ? 'Me prindin' : 'Luaj'))}</span><span class="spacer"><b>${esc(md.n)}</b><span class="small"><span>${esc(md.note || '')}</span>${early ? `<span> Zakonisht nga ${esc(bandInfo(md.band).short)} vjeç.</span>` : ''}</span></span></button>`; }).join('')}</div>`;
  }
  if (k.screen === 'lojera') {
    const USEC = { 'p-objektet': 'fjalori', 'p-veprimet': 'fjalori', 'p-emocionet': 'fjalori', 'p-dhomat': 'fjalori', 'p-profesionet': 'fjalori', 'p-ngjyrat': 'konceptet', 'p-konceptet': 'konceptet', 'p-kategorite': 'menduarit' };
    const inBand = (id) => (D.GAME_BANDS[id] || []).includes(bandOf()) || S.kid.all;
    const mods = [...P.UNITS.map((u) => ({ ...u, sec: USEC[u.id] })), ...L.M].filter((m) => inBand(m.id) && gameOk(m.id));
    const units = mods;
    const tile = (m) => `<button class="tile" style="background:#fff;height:auto;min-height:146px;font-size:17px;padding:8px" data-a="unit" data-v="${m.id}"><span class="circ" style="width:72px;height:72px;border-radius:18px;font-size:36px;background:#fff">${tilePic(m.id, `<span class="emo">${m.e}</span>`)}</span>${esc(m.n)}</button>`;
    const utiles = L.SECS.map(([k, n]) => { const ms = mods.filter((m) => m.sec === k); return ms.length ? `<h3 class="kidh2">${esc(n)}</h3><div class="grid2">${ms.map(tile).join('')}</div>` : ''; }).join('')
      + `<button class="btn btn-g" style="margin-top:10px" data-a="kidAll">${S.kid.all ? 'Shfaq vetëm për moshën' : 'Shfaq të gjitha moshat'}</button>`;
    const artic = gameLang() !== 'sq' ? [] : S.games.filter((g) => g.domain_id === 'artikulimi' && GEN[g.id]);
    const list = (S.kid.all ? S.games.filter((g) => GEN[g.id] && gameOk(g.id)) : bandGames()).filter((g) => !/^[pl]-/.test(g.id) && g.domain_id !== 'artikulimi').sort((a, b) => S.domains.findIndex((d) => d.id === a.domain_id) - S.domains.findIndex((d) => d.id === b.domain_id));
    return kidTop('Lojërat') + (units.length ? `<h2 class="kidh">Programi: preke · thuaje · përgjithëso</h2>${utiles}<h2 class="kidh">Lojëra të tjera</h2>` : '') + `<div class="grid2">${list.map((g) => { const st = D.DOMAIN_STYLE[g.domain_id]; return `<button class="tile" style="background:${st.t};height:auto;min-height:170px;font-size:18px;padding:10px 8px" data-a="play" data-v="${g.id}"><span class="circ" style="color:${st.c};width:80px;height:80px;border-radius:20px;font-size:40px">${tilePic(g.id, icon(st.i))}</span>${esc(g.name)}${g.parent_scored ? '<span class="small muted">me prindin</span>' : ''}</button>`; }).join('')}</div>`
      + (artic.length ? `<h2 class="kidh">Artikulimi</h2><p class="muted small">Tingujt ushtrohen sipas nevojës, jo sipas moshës.</p><div class="grid2">${artic.map((g) => `<button class="tile" style="background:${D.DOMAIN_STYLE.artikulimi.t};height:150px;font-size:18px;padding:8px" data-a="play" data-v="${g.id}"><span class="circ" style="color:${D.DOMAIN_STYLE.artikulimi.c};width:64px;height:64px;font-size:40px">${icon(D.DOMAIN_STYLE.artikulimi.i)}</span>${esc(g.name)}</button>`).join('')}</div>` : '');
  }
  if (k.screen === 'aac') {
    const ci = Math.min(Number(S.aacCat) || 0, D.AAC_CATS.length - 1); const cat = D.AAC_CATS[ci];
    const card = (x, v) => `<button class="aac-${x.k || 'n'}${x.f ? ' fj' : ''}" data-a="aac" data-v="${v}">${!x.k && !['sun', 'drop'].includes(x.i) ? pic(x.i) : icon(x.i)}<span>${esc(x.t)}</span></button>`;
    return kidTop('Fol me figura') + `<div class="stack"><div class="strip" aria-live="polite">${S.aac.map((w) => `<span>${esc(w)}</span>`).join(' ') || '<span class="muted small">Prek figurat</span>'}</div>
      <div class="row"><button class="btn btn-p" style="flex:2" data-a="aacSay">${icon('speaker')} Fol</button><button class="btn btn-g" style="flex:1" data-a="aacClear">Fshi</button></div>
      <div class="aac core">${D.AAC.map((x, n) => card(x, 'c' + n)).join('')}</div>
      <div class="aactabs" role="tablist">${D.AAC_CATS.map((c, n) => `<button role="tab" aria-selected="${n === ci}" class="${n === ci ? 'on' : ''}" data-a="aacCat" data-v="${n}">${icon(c.i)}<span>${esc(c.n)}</span></button>`).join('')}</div>
      <div class="aac">${cat.items.map((x, n) => card(x, `k${ci}-${n}`)).join('')}</div>
      <p class="muted small" style="text-align:center">Fjalët lart janë gjithmonë në të njëjtin vend, që fëmija t’i gjejë pa kërkuar.</p></div>`;
  }
  if (k.screen === 'shperblime') {
    const full = S.tokens >= 5, rewards = (S.child.motivators && S.child.motivators.length ? S.child.motivators : ['Lodër', 'Muzikë', 'Pushim']);
    const ri = { 'Lodër': 'blocks', 'Muzikë': 'music', 'Pushim': 'sofa', 'Ushqim': 'apple', 'Video e shkurtër': 'speaker', 'Lojë me prindin': 'hands' };
    return kidTop('Shpërblimet') + `<div class="stack" style="align-items:center;text-align:center">
      <div class="slots" style="width:100%">${[0, 1, 2, 3, 4].map((n) => n < S.tokens ? smile('slotf') : '<div class="slot"></div>').join('')}</div>
      ${k.picked ? `<p class="muted" style="font-weight:800">Tani është koha për</p><p style="font-size:40px;font-weight:900;color:var(--teal)">${esc(k.picked)}</p>`
        : full ? `<p style="font-size:28px;font-weight:900">Zgjidh shpërblimin!</p><div class="stack" style="width:100%">${rewards.map((r) => `<button class="sched" data-a="reward" data-v="${esc(r)}"><span class="sq" style="background:var(--sun-l);color:var(--sun-d)">${icon(ri[r] || 'star')}</span>${esc(r)}</button>`).join('')}</div>`
        : `<p style="font-size:24px;font-weight:900">${5 - S.tokens === 1 ? 'Edhe 1 fytyrë' : `Edhe ${5 - S.tokens} fytyra`} për shpërblimin</p><p class="muted">Fytyrat fitohen me orarin, hapat dhe lojërat.</p>`}</div>`;
  }
  // kreu
  const now = nowItem();
  const tiles = [['orari', 'Orari', 'calendar', 'var(--teal-l)', 'var(--teal)'], ['hapat', 'Hapat', 'steps', 'var(--sun-l)', 'var(--sun-d)'], ['lojera', 'Lojërat', 'cards', 'var(--blue-l)', 'var(--blue)'], ['shperblime', 'Shpërblimet', 'star', 'var(--pink-l)', 'var(--pink)']];
  return `<div class="kid-top"><h1 class="spacer">Përshëndetje${S.child.name ? ', ' + esc(S.child.name) : ''}!</h1>
      <button class="btn btn-g gate" style="min-height:44px;font-size:15px" data-gate="1" aria-label="Për prindin: mbaje shtypur 3 sekonda">${icon('lock')} Prindi<i></i></button></div>
    <div class="stack">
    ${nowNext(true)}
    <div class="grid2 grid4">${tiles.map(([s, l, i, bg, fg]) => `<button class="tile" style="background:${bg}" data-a="kid" data-v="${s}"><span class="circ" style="color:${fg}">${icon(i)}</span>${l}</button>`).join('')}</div>
    <button class="tile" style="background:#fff;height:96px;flex-direction:row;font-size:20px" data-a="kid" data-v="aac"><span class="circ" style="width:60px;height:60px;font-size:34px;background:var(--pink-l);color:var(--pink)">${icon('talkBoard')}</span>Fol me figura</button>
    <div class="card"><p class="muted small" style="font-weight:800;margin-bottom:8px">Fytyrat e mia</p><div class="row" style="justify-content:space-between">${[0, 1, 2, 3, 4].map((n) => n < S.tokens ? smile('slotf') : '<div class="slot"></div>').join('')}</div></div>
    </div>`;
}
function celebrate(text, back) {
  return `<div class="celebrate">${smile('smile')}<p style="font-size:40px;font-weight:900">Bravo!</p><p class="muted" style="font-size:20px;font-weight:700">${esc(text)}</p><button class="btn btn-p btn-big" data-a="kid" data-v="${back}">Vazhdo</button></div>`;
}

/* ---------- lojërat ---------- */
const levelOf = (gid) => { if (S.demo && S.demo.lvl) return S.demo.lvl; const p = S.sp.find((x) => x.game_id === gid); const v = p ? Number(p.recent_pct) : null; return v == null || v < 50 ? 1 : v < 80 ? 2 : 3; };
const O = (o) => ({ key: o.id || o.key, i: o.i, label: o.n || o.label });
const ND = (lvl) => Math.max(2, lvl); // gjithmonë të paktën 3 zgjedhje: e sakta dhe dy të tjera
const pickItem = (game, dom, prompt, opts, ans, extra = {}) => ({ type: 'pick', game, dom, prompt, opts: extra.noShuffle ? opts : shuffle(opts), ans, ...extra });
const parentItem = (game, dom, prompt, i, hint) => ({ type: 'parent', game, dom, prompt, i, hint });
const GEN = {
  'me-trego': (lvl, n = 6) => pickN(D.OBJ, n).map((t) => pickItem('me-trego', 'kuptimi', `Më trego ${t.acc}`, [O(t), ...pickN(D.OBJ, ND(lvl), [t]).map(O)], t.id)),
  'pjeset-trupit': (lvl, n = 6) => Array.from({ length: n }, () => { const t = pickN(D.BODY, 1)[0]; return pickItem('pjeset-trupit', 'kuptimi', `Më trego ${t.acc}`, [O(t), ...pickN(D.BODY, ND(lvl), [t]).map(O)], t.id); }),
  'madh-vogel': (lvl, n = 6) => {
    const size = ([i, big, small]) => (flip) => pickItem('madh-vogel', 'konceptet', flip ? big : small, [{ key: 'big', i, label: 'I madh' }, { key: 'mid', i, label: 'I mesëm', md: true }, { key: 'small', i, label: 'I vogël', sm: true }], flip ? 'big' : 'small');
    const box = (flip) => pickItem('madh-vogel', 'konceptet', flip ? 'Ku është topi brenda kutisë?' : 'Ku është topi jashtë kutisë?', [{ key: 'in', i: 'top-brenda', label: 'Brenda' }, { key: 'out', i: 'top-jashte', label: 'Jashtë' }, { key: 'none', i: 'box', label: 'Kutia pa top' }], flip ? 'in' : 'out');
    const cup = (flip) => pickItem('madh-vogel', 'konceptet', flip ? 'Cila gotë është plot?' : 'Cila gotë është bosh?', [{ key: 'full', i: 'cupFull', label: 'Plot' }, { key: 'half', i: 'cupHalf', label: 'Gjysmë' }, { key: 'empty', i: 'cupEmpty', label: 'Bosh' }], flip ? 'full' : 'empty');
    const chair = (flip) => pickItem('madh-vogel', 'konceptet', flip ? 'Ku është topi mbi karrige?' : 'Ku është topi nën karrige?', [{ key: 'up', i: 'top-mbi', label: 'Mbi karrige' }, { key: 'down', i: 'top-nen', label: 'Nën karrige' }, { key: 'none', i: 'chair', label: 'Karrigia pa top' }], flip ? 'up' : 'down');
    const [a, b, c, d] = pickN(D.SIZES, 4).map(size);
    if (bandOf() === 'b1') return [a, b, box, c, chair, d].filter(Boolean).slice(0, n).map((f) => f(Math.random() < 0.5)); // 1½–3: madhësia dhe vendi, pa plot/bosh
    return [a, box, cup, b, chair, c].slice(0, n).map((f) => f(Math.random() < 0.5)); // çdo figurë vetëm një herë
  },
  'pak-shume': (lvl, n = 6) => pickN(D.COUNT, n).map(([i, w]) => {
    const c = pickN([1, 2, 3, 4, 5, 6], 3); const more = Math.random() < 0.5; const best = more ? Math.max(...c) : Math.min(...c);
    return pickItem('pak-shume', 'konceptet', more ? `Ku ka më shumë ${w}?` : `Ku ka më pak ${w}?`, c.map((x) => ({ key: 'c' + x, count: x, ci: i, label: w === 'mollë' ? `${x} mollë` : String(x) })), 'c' + best);
  }),
  'loja-motit': (lvl, n = 6) => pickN(D.WEATHER, n).map((t) => pickItem('loja-motit', 'kategorite', t.pl ? `${t.n}: kur i përdorim?` : `${t.n}: kur e përdorim?`, [{ key: 'sun', i: 'sun', label: 'Me diell' }, { key: 'rain', i: 'rain', label: 'Me shi' }, { key: 'snow', i: 'snow', label: 'Me borë' }], t.weather, { show: { i: t.i, label: t.n } })),
  'cka-nuk-shkon': (lvl, n = 5) => Array.from({ length: n }, () => {
    const cats = ['ushqim', 'veshje', 'lodra']; const c = pickN(cats, 1)[0];
    const same = pickN(D.OBJ.filter((o) => o.cat === c), 3); const odd = pickN(D.OBJ.filter((o) => o.cat !== c && o.cat !== 'shtepia'), 1)[0];
    return pickItem('cka-nuk-shkon', 'kategorite', 'Cila nuk shkon me të tjerat?', [...same.map(O), O(odd)], odd.id);
  }),
  'radhit-hapat': (lvl, n = 3) => pickN(Object.keys(D.SEQS), n).map((id) => {
    const s = D.SEQS[id]; const k = lvl >= 2 ? 4 : 3; const steps = s.steps.slice(0, k).map(([t, i], j) => ({ key: 'k' + j, i, label: t }));
    return { type: 'order', game: 'radhit-hapat', dom: 'kategorite', prompt: `${s.title}: çka bëjmë së pari?`, steps, opts: shuffle(steps), chosen: [] };
  }),
  'si-ndihet': (lvl, n = 6) => Array.from({ length: n }, () => { const t = pickN(D.FEEL, 1)[0]; return pickItem('si-ndihet', 'emocionet', t.q, [O(t), ...pickN(D.FEEL, ND(lvl), [t]).map(O)], t.id); }),
  'bej-si-une': (lvl, n = 4) => pickN(D.ACTIONS, n).map((a) => parentItem('bej-si-une', 'imitimi', `Bëj si unë: ${a.t}`, a.i, 'Bëjeni ju së pari. A e përsëriti fëmija?')),
  'imitim-objekte': (lvl, n = 4) => pickN(D.OBJ_ACTIONS, n).map((a) => parentItem('imitim-objekte', 'imitimi', a.t, a.i, 'Bëjeni ju me sendin e vërtetë, pastaj jepjani fëmijës. A e bëri njësoj?')),
  'zerat-kafsheve': (lvl, n = 4) => pickN(D.ANIMALS, n).map((a) => parentItem('zerat-kafsheve', 'imitimi', a.t, a.i, 'Bëni zërin ju së pari. A e përsëriti fëmija?')),
  'emerto': (lvl, n = 5) => pickN(D.OBJ, n).map((o) => ({ ...parentItem('emerto', 'folurit', 'Si quhet kjo?', o.i, `A e tha fëmija "${o.n.toLowerCase()}"? Pranohet edhe fjala e tij për këtë send.`), target: o.n })),
  'ploteso-fjaline': (lvl, n = 4) => pickN(D.STEMS, n).map((s) => parentItem('ploteso-fjaline', 'folurit', s.t, s.i, `Përgjigja: ${s.a}. A e plotësoi fëmija?`)),
  'ciftet-fjaleve': (lvl, n = 3) => pickN(D.PAIRS, n).map((p) => parentItem('ciftet-fjaleve', 'artikulimi', p.t, 'mouth', `Thoni të dy fjalët ngadalë (${p.note}). A i tha fëmija qartë dhe ndryshe nga njëra-tjetra?`)),
  'kerko-me-figure': (lvl, n = 3) => [['🧸', 'Vendoseni lodrën e preferuar larg, por në sy. A e kërkoi fëmija me figurë, me gjest ose me fjalë?'], ['🍎', 'Mbajeni ushqimin e preferuar në një enë të mbyllur që shihet. A e kërkoi fëmija me figurë, me gjest ose me fjalë?'], ['⚽', 'Luani me top, pastaj mbajeni në dorë dhe prisni. A e kërkoi fëmija me figurë, me gjest ose me fjalë?']].slice(0, n).map(([i, h]) => parentItem('kerko-me-figure', 'aac', 'Kërko me figurë', i, h))
};
/* lojërat e reja */
Object.assign(GEN, {
  'rendit-dy-here': () => {
    const T = [{ key: 'A', i: 'star', color: '#C0392B', label: 'Yll i kuq' }, { key: 'B', i: 'ball', color: '#2E5FA8', label: 'Top i kaltër' }];
    const cards = [{ i: 'ball', color: '#C0392B', col: 'A', shp: 'B', label: 'Top i kuq' }, { i: 'star', color: '#2E5FA8', col: 'B', shp: 'A', label: 'Yll i kaltër' }];
    const first = Math.random() < 0.5 ? 0 : 1; // kartat ndërrohen me radhë, kurrë dy herë rresht e njëjta
    const seq = (rule, n) => Array.from({ length: n }, (_, k) => { const c = cards[(k + first) % 2]; return { type: 'pick', game: 'rendit-dy-here', dom: 'ekzekutive', prompt: rule === 'col' ? 'Sipas NGJYRËS: ku shkon kjo kartë?' : 'Tani sipas FORMËS: ku shkon kjo kartë?', opts: T, ans: c[rule], show: { i: c.i, color: c.color, label: c.label } }; });
    return [...seq('col', 4), ...seq('shp', 4)];
  },
  'bej-te-kunderten': () => D.OPPOSITE.map(([t, i]) => parentItem('bej-te-kunderten', 'ekzekutive', t, i, 'Jepni urdhrin pa e bërë vetë lëvizjen. A bëri fëmija të kundërtën?')),
  'prit-sinjalin': (lvl, n = 10) => shuffle(Array.from({ length: n }, (_, k) => ({ type: 'gonogo', game: 'prit-sinjalin', dom: 'ekzekutive', prompt: 'Prek vetëm kur del DIELLI!', go: k < Math.round(n * 0.7), ms: lvl >= 3 ? 1600 : lvl === 2 ? 2000 : 2500 }))),
  'rrokjet': (lvl, n = 6) => pickN(D.SYLL, n).map(([w, s, i]) => pickItem('rrokjet', 'fonologjia', `Duartrokit: ${w}. Sa herë?`, Array.from({ length: Math.max(lvl >= 2 ? 4 : 3, s) }, (_, k) => ({ key: String(k + 1), txt: String(k + 1), label: (k + 1) + ' herë' })), String(s), { show: { i, label: w, txt: w }, noShuffle: true })),
  'rimat': (lvl, n = 5) => pickN(D.RHYMES, n).map(([w, r, no]) => pickItem('rimat', 'fonologjia', `Cila tingëllon si «${w}» në fund?`, [{ key: r, txt: r, label: r }, ...no.slice(0, 2).map((x) => ({ key: x, txt: x, label: x }))], r, { show: { txt: w, label: w } })),
  'tingulli-pare': (lvl, n = 6) => {
    const ids = Object.keys(D.FIRST); const obj = (id) => D.OBJ.find((o) => o.id === id);
    const mate = (id) => ids.filter((x) => x !== id && D.FIRST[x] === D.FIRST[id]);
    return pickN(ids.filter((id) => mate(id).length), n).map((id) => { // vetëm fjalët që kanë çift, që loja të ketë gjithmonë 6 pyetje
      const ref = obj(id); const s = D.FIRST[id]; const same = mate(id);
      const t = obj(pickN(same, 1)[0]); const other = pickN(ids.filter((x) => D.FIRST[x] !== s), ND(lvl)).map(obj);
      return pickItem('tingulli-pare', 'fonologjia', `Cila fillon si «${ref.n.toLowerCase()}»?`, [O(t), ...other.map(O)], t.id, { show: { i: ref.i, label: ref.n } });
    });
  },
  'ku-po-shikon': (lvl, n = 6) => Array.from({ length: n }, () => {
    const k = lvl >= 2 ? 4 : 3; const opts = pickN(D.OBJ, k).map(O); const a = Math.floor(Math.random() * k);
    const ang = [-135, -45, 135, 45][a];
    return pickItem('ku-po-shikon', 'vemendja', 'Shiko ku tregon shigjeta. Prek atë!', opts, opts[a].key, { noShuffle: true, arrow: ang });
  }),
  'tregoja-mamit': () => [['Kur sheh diçka interesante, a ta tregon me gisht dhe pastaj të shikon?', '🦋'], ['Kur i tregon ti diçka me gisht, a e shikon atë që tregon?', 'eye'], ['A ta sjell një lodër vetëm që ta shohësh?', 'ball']].map(([t, i]) => parentItem('tregoja-mamit', 'vemendja', t, i, 'Provojeni tani ose mendoni për ditët e fundit.')),
  'perserit': () => D.WORD_LISTS.map((w) => parentItem('perserit', 'kujtesa', `Thuaji pas meje: ${w.join(', ')}`, 'ear', `Thoni ${w.length} fjalët ngadalë, një herë. A i përsëriti të gjitha me radhë?`)),
  'cfare-u-zhduk': (lvl, n = 5) => Array.from({ length: n }, () => {
    const k = lvl >= 2 ? 4 : 3; const shown = pickN(D.OBJ, k); const gone = pickN(shown, 1)[0];
    const extra = pickN(D.OBJ, lvl >= 3 ? 3 : 2, shown);
    return { type: 'memory', game: 'cfare-u-zhduk', dom: 'kujtesa', prompt: 'Mbaji mend këto sende!', ask: 'Cili send u zhduk?', shown: shown.map(O), left: shown.filter((x) => x !== gone).map(O), opts: shuffle([O(gone), ...extra.map(O)]), ans: gone.id, phase: 'show', ms: lvl >= 3 ? 2500 : 3500 };
  }),
  // Motorika fine në ekran: tërhiq figurën në kutinë e duhur (ngjyrat dhe grupet)
  'vendose-ne-kuti': (lvl, n = 6) => {
    const COL = [['E kuqe', '#D93A32', ['🍎', '🍓', '🍅', '🍒']], ['E verdhë', '#F2C21B', ['🍌', '🍋', '🧀', '🐥']], ['E gjelbër', '#2E9E48', ['🥦', '🥒', '🍃', '🐸']], ['E kaltër', '#2F6FD0', ['📘', '🚲', '🫐', '🌊']]];
    const GRP = [['Ushqime', 'eat', D.OBJ.filter((o) => o.cat === 'ushqim')], ['Veshje', 'shirt', D.OBJ.filter((o) => o.cat === 'veshje')], ['Lodra', 'ball', D.OBJ.filter((o) => o.cat === 'lodra')]];
    return Array.from({ length: n }, (_, k) => {
      if (k % 2 === 0 || lvl === 1) { const bins = pickN(COL, 3); const b = pickN(bins, 1)[0]; const e = pickN(b[2], 1)[0];
        return { type: 'drag', game: 'vendose-ne-kuti', dom: 'motorika', prompt: 'Tërhiqe në kutinë me të njëjtën ngjyrë!', obj: { vis: { e }, label: b[0] }, opts: bins.map((x) => ({ key: x[0], sw: x[1], label: x[0] })), ans: b[0], target: b[0].toLowerCase() }; }
      const b = pickN(GRP, 1)[0]; const o = pickN(b[2], 1)[0];
      return { type: 'drag', game: 'vendose-ne-kuti', dom: 'motorika', prompt: 'Tërhiqe në kutinë ku shkon!', obj: { i: o.i, label: o.n }, opts: GRP.map((x) => ({ key: x[0], i: x[1], label: x[0] })), ans: b[0], target: o.n };
    });
  },
  // Motorika fine në ekran: plas flluskat (sa më të vogla, aq më shumë saktësi)
  'flluskat': (lvl, n = 4) => Array.from({ length: n }, () => {
    const k = [5, 7, 9][lvl - 1] || 5, size = [84, 66, 50][lvl - 1] || 84; const pos = [];
    while (pos.length < k) { const x = 8 + Math.random() * 74, y = 6 + Math.random() * 76; if (pos.every((p) => Math.hypot(p.x - x, (p.y - y) * 1.1) > 17)) pos.push({ x, y }); }
    return { type: 'pop', game: 'flluskat', dom: 'motorika', prompt: 'Plasi të gjitha flluskat!', bubbles: pos.map((p, j) => ({ ...p, c: ['#F2C21B', '#2F6FD0', '#D93A32', '#2E9E48', '#8E44AD'][j % 5] })), size, left: k, target: `${k} flluska` };
  }),
  // Fjalët e para (1½–3): një foto e madhe; fëmija e prek dhe e dëgjon fjalën sa herë do, prindi shënon
  'fjalet-para': (lvl, n = 6) => { const [a, b, c] = D.FIRST_W; const w = lvl >= 3 ? pickN([...a, ...b, ...c], n) : lvl === 2 ? [...pickN(b, 3), ...pickN(c, n - 3)] : [...pickN(a, 4), ...pickN(b, n - 4)];
    return shuffle(w).map(([i, t]) => ({ ...parentItem('fjalet-para', 'folurit', t, i, 'Thuajeni ju së pari dhe prisni pak. Pranohet edhe një pjesë e fjalës, si «ba» për «babi».'), target: t, first: true })); },
  // Tregimi im: fëmija zgjedh kush, çka po bën dhe ku, pastaj e tregon vetë; prindi shënon
  'tregimi-im': (lvl, n = 3) => Array.from({ length: n }, () => { const who = pickN(D.TALE, 3); return { type: 'tale', game: 'tregimi-im', dom: 'tregimi', prompt: 'Kush është në tregim?', lvl, ch: [], opts: who.map((x) => ({ key: x[0], label: x[1] })), ans: who.map((x) => x[0]).join('') }; }),
  // Dyqani: fëmija dëgjon listën, e mban mend dhe i vë sendet në shportë
  'dyqani': (lvl, n = 5) => Array.from({ length: n }, () => {
    const k = Math.min(lvl, 3) + 1; const shelf = pickN(D.SHOP, [4, 6, 9][k - 2]); const list = pickN(shelf, k);
    return { type: 'shop', game: 'dyqani', dom: 'kujtesa', prompt: 'Dëgjo çka duhet të blesh!', list, shelf, basket: [], phase: 'list', heard: false, ans: list.map((x) => x[0]).sort().join('') };
  }),
  // Ngjyrosja: e lirë (pa të saktë e të gabuar, prandaj nuk vlerësohet) dhe sipas udhëzimit (figurat te ngjyros.js)
  'ngjyros': () => [{ type: 'paint', game: 'ngjyros', dom: 'motorika', prompt: 'Zgjidh një figurë për ta ngjyrosur!', art: null }],
  'degjo-ngjyros': (lvl, n = 6) => {
    const cols = D.ART_COL.slice(0, lvl >= 3 ? 6 : lvl === 2 ? 4 : 3);
    return Array.from({ length: n }, () => { const objs = pickN(D.ART_ASK, lvl >= 3 ? 4 : 3); const o = pickN(objs, 1)[0]; const c = pickN(cols, 1)[0]; const prompt = `Ngjyrose ${o[1]} me ngjyrë ${c[1]}!`;
      return { type: 'artask', game: 'degjo-ngjyros', dom: 'kuptimi', prompt, target: prompt, objs: objs.map((x) => x[0]), cols: cols.map((x) => x[0]), ans: o[0] + '|' + c[0], sel: null }; });
  },
  'ndiq-vijen': (lvl) => [
    'M40 150 L260 150', 'M40 230 C100 60 200 60 260 230', 'M30 200 L90 100 L150 200 L210 100 L270 200', 'M150 60 a90 90 0 1 1 -0.1 0'
  ].slice(0, lvl >= 2 ? 4 : 3).map((d) => ({ type: 'trace', game: 'ndiq-vijen', dom: 'motorika', prompt: 'Ndiq vijën me gisht, nga pika e gjelbër!', d })),
  'prek-e-shiko': (lvl, n = 6) => pickN(D.REVEAL, n).map((id) => { const o = D.OBJ.find((x) => x.id === id); return { type: 'reveal', game: 'prek-e-shiko', dom: 'vemendja', prompt: 'Prek kutinë!', obj: O(o), name: o.n, open: false, target: o.n }; }),
  'nje-shume': (lvl, n = 6) => pickN(D.PLURAL.filter(([id]) => !D.MANY_PH.includes(D.OBJ.find((x) => x.id === id).i)), n).map(([id, one, many]) => { const o = D.OBJ.find((x) => x.id === id); const pl = Math.random() < 0.5; const oth = pickN(D.OBJ.filter((x) => x.id !== id && x.cat !== 'veshje' && !D.MANY_PH.includes(x.i)), 1)[0]; return pickItem('nje-shume', 'gramatika', pl ? many : one, [{ key: '1', count: 1, ci: o.i, label: 'Një' }, { key: 'n', count: 3, ci: o.i, label: 'Shumë' }, { key: 'x', count: pl ? 3 : 1, ci: oth.i, label: oth.n }], pl ? 'n' : '1', { target: pl ? 'shumësi' : 'njëjësi' }); }),
  'tingulli-fundit': (lvl, n = 6) => pickN(D.LAST, n).map(([w, i, snd]) => { const pool = [...new Set(D.LAST.map((x) => x[2]))].filter((x) => x !== snd); return pickItem('tingulli-fundit', 'fonologjia', `Me çka mbaron «${w}»?`, [snd, ...pickN(pool, 2)].map((x) => ({ key: x, txt: x, label: x })), snd, { show: { i, label: w, txt: w }, target: w }); }),
  'bashko-tingujt': (lvl, n = 6) => pickN(D.BLEND, n).map(([ph, i]) => { const w = ph.join(''); const others = pickN(D.BLEND.filter((b) => b[1] !== i), 2); return pickItem('bashko-tingujt', 'fonologjia', `Dëgjo: ${ph.join(' – ')}. Cila fjalë është?`, [{ key: w, i, label: w }, ...others.map(([p2, i2]) => ({ key: p2.join(''), i: i2, label: p2.join('') }))], w, { target: w }); }),
  'shkronja-e-pare': (lvl, n = 6) => pickN(D.LETTER, n).map(([w, i, L]) => pickItem('shkronja-e-pare', 'leximi', `Me cilën shkronjë fillon «${w}»?`, [L, ...pickN(D.ALPHA.filter((x) => x !== L), 2)].map((x) => ({ key: x, txt: `${x} ${x.toLowerCase()}`, label: x })), L, { show: { i, label: w }, target: w })),
  'cfare-eshte': (lvl, n = 5) => pickN(D.DEFS, n).map(([w, i, ok, no]) => pickItem('cfare-eshte', 'kuptimi', `Çfarë është ${w}?`, [ok, ...no.slice(0, 2)].map((x) => ({ key: x, txt: x, label: x, long: true })), ok, { show: { i, label: w }, target: w })),
  'kupto-tregimin': (lvl, n = 4) => pickN(D.STORIES, n).map((st) => pickItem('kupto-tregimin', 'tregimi', st.q, st.o.map(([k, i, l]) => ({ key: k, i, label: l })), st.a, { story: st.t, say: `${st.t} ${st.q}`, target: st.q })),
  'shprehjet': (lvl, n = 5) => pickN(D.IDIOMS, n).map(([q, ok, no]) => pickItem('shprehjet', 'folurit', q, [ok, ...no.slice(0, 2)].map((x) => ({ key: x, txt: x, label: x, long: true })), ok, { target: q })),
  'trego-historine': () => Object.values(D.SEQS).slice(0, 3).map((s) => ({ ...parentItem('trego-historine', 'tregimi', `Trego: ${s.title}`, s.i, 'Tregojini fëmijës fotot dhe pyesni: çka ndodhi së pari, pastaj, në fund? A e tregoi me radhë?'), steps: s.steps.slice(0, 3) }))
});
/* Loja e kontrollit: e njëjta bateri për çdo grup moshe (versioni T1), me të njëjtat figura çdo herë,
   që rezultatet e muajve të ndryshëm të krahasohen drejtpërdrejt. */
const TEST_VER = 'T2'; // T2: 3 figura në çdo pyetje (dhjetor 2026); nuk krahasohet me T1
const TESTS = {
  b1: [['bej-si-une', 2, 1], ['imitim-objekte', 1, 1], ['me-trego', 3, 1], ['pjeset-trupit', 2, 1], ['zerat-kafsheve', 2, 1], ['emerto', 2, 1], ['si-ndihet', 1, 1]],
  b2: [['me-trego', 2], ['pjeset-trupit', 1], ['madh-vogel', 2], ['pak-shume', 2], ['si-ndihet', 2], ['cka-nuk-shkon', 1], ['radhit-hapat', 1, 1], ['emerto', 2], ['rimat', 1, 1], ['rrokjet', 1, 1], ['loja-motit', 1], ['ploteso-fjaline', 1]],
  b3: [['nje-shume', 2], ['rimat', 2], ['rrokjet', 1], ['tingulli-pare', 2], ['tingulli-fundit', 1], ['bashko-tingujt', 2], ['shkronja-e-pare', 1], ['si-ndihet', 1], ['radhit-hapat', 1], ['cfare-u-zhduk', 1], ['ploteso-fjaline', 1]],
  b4: [['cfare-eshte', 2], ['kupto-tregimin', 2], ['shprehjet', 2], ['bashko-tingujt', 2, 3], ['rimat', 1, 3], ['tingulli-fundit', 1, 3], ['nje-shume', 1, 3], ['cka-nuk-shkon', 1, 3], ['radhit-hapat', 1, 3], ['cfare-u-zhduk', 1, 3]]
};
function seeded(seed, fn) {
  let h = 2166136261; for (const ch of seed) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  let a = h >>> 0; const rnd = Math.random;
  Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  try { return fn(); } finally { Math.random = rnd; }
}
const TESTS_GL = {
  b1: [['bej-si-une', 2, 1], ['imitim-objekte', 1, 1], ['me-trego', 3, 1], ['pjeset-trupit', 2, 1], ['zerat-kafsheve', 2, 1], ['emerto', 2, 1], ['si-ndihet', 1, 1]],
  b2: [['me-trego', 2], ['pjeset-trupit', 2], ['madh-vogel', 2], ['pak-shume', 2], ['si-ndihet', 2], ['cka-nuk-shkon', 2], ['radhit-hapat', 1, 1], ['emerto', 2], ['loja-motit', 1], ['cfare-u-zhduk', 1]],
  b3: [['madh-vogel', 2, 3], ['pak-shume', 2, 3], ['si-ndihet', 2, 3], ['cka-nuk-shkon', 2, 3], ['radhit-hapat', 2, 2], ['cfare-u-zhduk', 2, 2], ['ku-po-shikon', 2, 2], ['loja-motit', 1]],
  b4: [['cka-nuk-shkon', 3, 3], ['radhit-hapat', 2, 3], ['cfare-u-zhduk', 3, 3], ['ku-po-shikon', 2, 3], ['si-ndihet', 2, 3], ['pak-shume', 2, 3]]
};
function testItems(band = bandOf()) {
  const set = (gameLang() === 'sq' ? TESTS : TESTS_GL)[band] || TESTS.b2;
  const gm = Object.fromEntries((S.games || []).map((g) => [g.id, g]));
  return seeded(band + TEST_VER + (gameLang() === 'sq' ? '' : gameLang()), () => set.filter(([g]) => GEN[g]).flatMap(([g, n, lvl = 2]) => GEN[g](lvl, n).slice(0, n)))
    .map((it) => ({ ...it, dom: it.dom || gm[it.game]?.domain_id || null }));
}
/* ---------- abonimi ---------- */
const BILL = (window.HPH_CONFIG && window.HPH_CONFIG.billing) || {};
async function loadAccess() {
  const { data } = await sb.rpc('my_access'); S.acc = data || { access: true }; S.childOk = true;
}
const daysLeft = (t) => Math.max(0, Math.ceil((new Date(t) - Date.now()) / 86400000));
const canPlay = () => S.demo || (S.childOk !== false && (!S.acc || S.acc.access !== false || role() === 'therapist'));
function paywall() { if (canPlay()) return false; S.view = 'abonimi'; S.abShtet = null; S.game = null; render(); window.scrollTo(0, 0); return true; }
// shtetet: emri, flamuri, kodi; të parat dalin si butona, të tjerat te lista
const SHTETET = window.HPH_CONFIG.shtetet;
function priceTier() {
  const c = S.abShtet || '';  // çmimi del vetëm pasi prindi ta zgjedhë vetë shtetin
  const T = BILL.tiers || {}; for (const k of Object.keys(T)) if ((T[k].countries || []).includes(c)) return T[k];
  return T.B || { month: '', year: '' };
}
function trialBanner() {
  if (!S.acc || !S.acc.sub || role() !== 'parent') return '';
  const sb2 = S.acc.sub;
  if (sb2.status === 'trialing' && S.acc.access) { const d = daysLeft(sb2.trial_ends_at);
    return `<button class="trialbar" data-a="abonimi"><span class="spacer">${d <= 1 ? 'Prova falas mbaron sot' : `Prova falas: edhe <b>${d}</b> ditë`}</span><b>Abonohu</b></button>`; }
  if (!S.acc.access) return `<button class="trialbar end" data-a="abonimi"><span class="spacer">Prova falas ka mbaruar. Të dhënat tuaja janë ruajtur.</span><b>Abonohu</b></button>`;
  if (sb2.status === 'past_due') return `<button class="trialbar end" data-a="abonimi"><span class="spacer">Pagesa e fundit nuk kaloi. Kontrolloni kartelën.</span><b>Hap</b></button>`;
  return '';
}
function vAbonimi() {
  const t = priceTier(); const sub = S.acc && S.acc.sub; const active = sub && ['active', 'past_due'].includes(sub.status);
  const ready = !!(BILL.paddleToken && BILL.prices && BILL.prices.month);
  const feat = ['Të gjitha lojërat dhe programi i librit, sipas moshës', 'Loja e kontrollit dhe raporti për logopedin', 'Synimet dhe ecuria javë pas jave', 'Orari i ditës dhe detyrat', 'Zëri juaj në lojëra', 'Terapisti ose logopedi i ftuar hyn falas'];
  const head = `<div class="top"><button class="iconbtn" aria-label="Kthehu" data-a="abBack">${icon('back')}</button><b class="spacer" style="font-size:19px">Abonimi</b></div>`;
  if (role() === 'therapist') return head + `<div class="content stack"><div class="card stack"><h2>Abonimi i familjes ka mbaruar</h2><p class="muted">Për të vazhduar lojërat me këtë fëmijë, prindi duhet ta rinovojë abonimin. Ju si terapist nuk paguani.</p></div></div>`;
  return head + `<div class="content stack">
    ${active ? `<div class="card stack"><h2>Abonimi juaj është aktiv</h2><p class="muted">${sub.plan === 'year' ? 'Vjetor' : 'Mujor'}${sub.current_period_end ? ` · rinovohet më ${dmy(sub.current_period_end)}` : ''}</p>
      ${ready ? '<button class="btn btn-g" data-a="abManage">Menaxho abonimin</button>' : ''}</div>` : `
    <div class="card stack"><h2>${S.acc && S.acc.access ? 'Vazhdoni pa ndërprerje' : 'Prova falas ka mbaruar'}</h2>
      <p class="muted">${S.acc && S.acc.access ? 'Abonohuni kur të jeni gati. Abonimi fillon ditën që paguani dhe anulohet kur të doni.' : 'Të dhënat, raportet dhe ecuria e fëmijës janë ruajtur dhe mund t’i shihni e t’i shkarkoni. Për lojëra të reja, abonohuni.'}</p>
      <ul class="feat">${feat.map((f) => `<li>${f}</li>`).join('')}</ul></div>
    <div class="card stack"><h2>Në cilin shtet jetoni?</h2><p class="muted small">Prekni shtetin dhe shihni çmimin.</p>
      <div class="shtetet">${SHTETET.slice(0, 6).map(([n, f]) => `<button class="${S.abShtet === n ? 'on' : ''}" aria-pressed="${S.abShtet === n}" data-a="abShtet" data-v="${n}"><span aria-hidden="true">${f}</span> ${n}</button>`).join('')}</div>
      <label class="f">Shtet tjetër<select data-ch="abShtet"><option value="">Zgjidhni nga lista</option>${SHTETET.slice(6).map(([n, f]) => `<option value="${n}" ${S.abShtet === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
    ${!S.abShtet ? '' : t.month ? `<div class="plans" style="grid-template-columns:${t.year ? '1fr 1fr' : '1fr'}">
      ${t.year ? `<button class="plan" data-a="abBuy" data-v="year"><span class="badge b-ok">Më e leverdishme</span><b>Vjetor</b><span class="pp" data-price="year">${esc(t.year)}</span><span class="muted small">në vit</span></button>` : ''}
      <button class="plan" data-a="abBuy" data-v="month"><b>Mujor</b><span class="pp" data-price="month">${esc(t.month)}</span><span class="muted small">në muaj</span></button>
    </div>` : '<div class="card abmsg"><p><b>Çmimi për këtë shtet do të shpallet së shpejti.</b></p></div>'}
    <p class="muted small">Çmimi përfshin TVSH-në. Anulohet kur të doni, nga ky ekran. ${ready ? '' : '<b>Pagesat hapen së shpejti.</b>'}</p>`}
    <p class="muted small"><a href="${polHref()}" target="_blank" rel="noopener">Politika e privatësisë</a> · <a href="${termsHref()}" target="_blank" rel="noopener">Kushtet e përdorimit</a> · <a href="${pageHref('kthimi')}" target="_blank" rel="noopener">Kthimi i parave</a></p></div>`;
}
const termsHref = () => (window.HPH_I18N.lang === 'sq' ? 'kushtet.html' : `kushtet-${window.HPH_I18N.lang}.html`);
let paddleReady = null;
function loadPaddle() {
  if (!BILL.paddleToken) return Promise.resolve(null);
  if (paddleReady) return paddleReady;
  paddleReady = new Promise((ok) => { const sc = document.createElement('script'); sc.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
    sc.onload = () => { try { if (BILL.paddleEnv === 'sandbox') window.Paddle.Environment.set('sandbox');
      window.Paddle.Initialize({ token: BILL.paddleToken, eventCallback: (e) => { if (e && e.name === 'checkout.completed') setTimeout(async () => { await loadAccess(); toast('Faleminderit! Abonimi u aktivizua.'); S.view = 'parent'; render(); }, 4000); } }); ok(window.Paddle); } catch (e) { ok(null); } };
    sc.onerror = () => ok(null); document.head.appendChild(sc); });
  return paddleReady;
}
async function showLocalPrices() {
  const sh = SHTETET.find((x) => x[0] === S.abShtet); if (!sh || !sh[2]) return;
  const P2 = await loadPaddle(); if (!P2 || !BILL.prices.month) return;
  try { const r = await P2.PricePreview({ address: { countryCode: sh[2] }, items: [{ priceId: BILL.prices.month, quantity: 1 }].concat(BILL.prices.year ? [{ priceId: BILL.prices.year, quantity: 1 }] : []) });
    const li = r.data.details.lineItems; const m = li.find((x) => x.price.id === BILL.prices.month), y = li.find((x) => x.price.id === BILL.prices.year);
    const set = (k, v) => { const el = document.querySelector(`[data-price=${k}]`); if (el && v) el.textContent = v.formattedTotals.total; };
    set('month', m); set('year', y); } catch (e) {}
}
/* pa përsëritje: asnjë pyetje nuk del dy herë brenda një loje dhe, kur ka mjaft të tjera, as në lojën tjetër me radhë */
const REPEAT_OK = ['ngjyros', 'rendit-dy-here', 'prit-sinjalin', 'flluskat', 'ndiq-vijen', 'l-lojerat']; // aty përsëritja është vetë ushtrimi
const itemKey = (it) => [it.prompt, it.ans ?? '', it.target ?? '', it.hint ?? '', it.story ?? '', JSON.stringify(it.show || it.obj || it.vis || '')].join('~');
function noRepeats() {
  const last = {};
  Object.keys(GEN).filter((id) => !REPEAT_OK.includes(id)).forEach((id) => {
    const make = GEN[id];
    GEN[id] = (...a) => {
      const base = make(...a); const want = base.length; const old = last[id] || new Set(); const seen = new Set(); const out = []; const spare = [];
      const take = (its) => its.forEach((it) => { const k = itemKey(it); if (seen.has(k) || out.length >= want) return; if (old.has(k)) { spare.push([k, it]); return; } seen.add(k); out.push(it); });
      take(base); for (let r = 0; r < 12 && out.length < want; r++) take(make(...a));
      spare.forEach(([k, it]) => { if (out.length < want && !seen.has(k)) { seen.add(k); out.push(it); } });
      last[id] = seen; return out;
    };
  });
}
function startGame(gid, mode = 'loje', preset) {
  if (paywall()) return;
  const items = preset || (mode === 'test' ? (S.demo ? demoTestItems(S.demo.band) : testItems()) : GEN[gid](bandOf() === 'b1' && !(S.demo && S.demo.lvl) ? 1 : levelOf(gid)));
  const sessionId = uuid();
  enqueue('sessions', { id: sessionId, child_id: S.childId, kind: mode === 'test' ? 'test' : 'loje' });
  S.game = { gid, mode, items, idx: 0, sessionId, results: [], attempt: 0, fb: '', hint: null, lock: false, t0: Date.now(), lvl: mode === 'test' ? 2 : levelOf(gid) };
  S.view = 'kid'; render(); sayPrompt();
}
// fjalia e tregimit: dy pjesë për fillestarët, tri më vonë; në nivelin 3 fëmija e tregon pa e dëgjuar më parë
const taleLen = (it) => (it.lvl >= 2 || !(S.demo && S.demo.admin) && ['b3', 'b4'].includes(bandOf()) ? 3 : 2);
const taleText = (it) => it.ch.map((c, j) => GT(c.label) + (!j && gameLang() === 'en' ? ' is' : '')).join(' ') + '.';
function sayTale(it) {
  if (S.child && S.child.sound_on === false) return false; const p = it.ch.map((c) => GT(c.label)); const src = p.map((t) => VOICE.source(t)); if (!src.every(Boolean)) return false;
  if (src.every((x) => x === 'pajisja')) VOICE.say(taleText(it)); else VOICE.sayAll(p); return true;
}
// lista lexohet me zë vetëm kur secila fjalë ka zë; një listë e përgjysmuar do ta ngatërronte fëmijën
const shopVoice = (it) => it.list.every((x) => VOICE.source(GT(x[1])));
function sayShop(it) { if (S.child && S.child.sound_on === false || !shopVoice(it)) return false; VOICE.sayAll([...(VOICE.source(GT(it.prompt)) ? [GT(it.prompt)] : []), ...it.list.map((x) => GT(x[1]))]); return true; }
function sayPrompt() { const it = S.game && S.game.items[S.game.idx]; if (!it) return; preloadNext(S.game); if (hasVid(it)) { playVid(); return; } if (it.type === 'shop' && it.phase === 'list') { sayShop(it); return; } speak(it.say || it.prompt); }
/* ---------- gabimet në pajisje: dërgohen te administratori pa të dhëna personale ---------- */
const APP_VER = 'hph-v62';
function watchErrors() {
  let sent = 0; const seen = new Set();
  const clean = (t, n) => String(t || '').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email]').replace(/\b[0-9a-f]{8}-[0-9a-f-]{27}\b/gi, '[id]').slice(0, n);
  const send = (msg, src, stack) => {
    msg = clean(msg, 500); if (!msg || sent >= 5 || seen.has(msg) || location.hostname === 'localhost') return;
    if (/ResizeObserver loop|Script error\.?$|AbortError|NotAllowedError|Load failed|Failed to fetch|NetworkError/i.test(msg)) return;
    seen.add(msg); sent++;
    sb.from('client_errors').insert({ msg, src: clean(src, 300), stack: clean(stack, 2000), ua: navigator.userAgent.slice(0, 300), ver: APP_VER, view: String(S.view || '').slice(0, 40) }).then(() => {}, () => {});
  };
  window.addEventListener('error', (e) => { if (e.filename && !e.filename.startsWith(location.origin)) return; send(e.message, e.filename ? `${e.filename.replace(location.origin, '')}:${e.lineno}:${e.colno}` : '', e.error && e.error.stack); });
  window.addEventListener('unhandledrejection', (e) => { const r = e.reason || {}; send(r.message || String(r), '', r.stack); });
}
/* ---------- videoja e prindit dhe mikrofoni ---------- */
const VERBAL = ['folurit', 'artikulimi', 'kujtesa', 'tregimi', 'gramatika', 'fjalori'];
// detyrat me lëvizje ose me gisht nuk kërkojnë fjalë: atje s'ka mikrofon
const NO_VOICE = /motorika|vetekujdesi|^l-vemendja|^l-lojerat|^l-klasifiko|^p-veprimet\/g|^l-peremrat\/p/;
const isVoiceItem = (it) => it && it.type === 'tale' || it && it.type === 'parent' && !NO_VOICE.test(`${it.game}/${it.mode || ''}`) && (it.mode === 'e' || VERBAL.includes(it.dom) || it.game === 'zerat-kafsheve' || /imitimi-verbal|peremrat|tingu|rrokj|rim/.test(it.game || ''));
const vidKeyOf = (it) => VOICE.vidKey(gameLang() + '|' + (it.target || it.prompt));
const hasVid = (it) => !S.demo && it && it.type === 'parent' && VOICE.vids && VOICE.vids.has(vidKeyOf(it));
let vidUrl = null;
async function mountVid(it, autoplay) {
  const el = document.getElementById('pvid'); if (!el || el.dataset.k === vidKeyOf(it)) { if (el && autoplay) el.play().catch(() => {}); return; }
  const k = vidKeyOf(it); el.dataset.k = k;
  const b = await VOICE.getVid(k).catch(() => null); if (!b || el.dataset.k !== k || !el.isConnected) { if (!b) speak(it.say || it.prompt); return; }
  if (vidUrl) URL.revokeObjectURL(vidUrl); vidUrl = URL.createObjectURL(b); el.src = vidUrl;
  el.onerror = () => { el.closest('.vidbox')?.classList.add('bad'); speak(it.say || it.prompt); };
  if (autoplay) el.play().catch(() => {});
}
function playVid() { const g = S.game; const it = g && g.items[g.idx]; if (it) setTimeout(() => mountVid(it, true), 60); }
function vidPanel(g, it) {
  if (g.vrec) return `<div class="card stack vrec"><video id="vprev" playsinline muted autoplay></video>
    <p class="muted small" style="text-align:center">Shikoni kamerën dhe thuajeni ose bëjeni ngadalë e qartë: <b>${esc(it.target || it.prompt)}</b>. Ndalet vetë pas 8 sekondash.</p>
    <div class="row" style="gap:10px"><button class="btn btn-p spacer" data-a="vidStop">■ Ruaje videon</button><button class="btn btn-g" data-a="vidCancel">Anulo</button></div></div>`;
  if (S.demo || !isParent() || !VOICE.canVideo()) return '';
  return `<button class="linkbtn vidlink" data-a="vidRec">${icon('camera')} ${hasVid(it) ? 'Filmo përsëri veten për këtë' : 'Filmo veten: fëmija ju imiton në video'}</button>`;
}
function earPanel(g, it) {
  if (!isVoiceItem(it) || !VOICE.canListen()) return '';
  if (g.ear === 'ok') return `<div class="ear ok" aria-live="polite">${icon('star', 'fill')}<b>Të dëgjova! Bravo!</b></div>`;
  if (g.ear === 'on') return `<button class="ear on" data-a="earStop" aria-label="Po dëgjoj"><span class="earlvl"><i id="earlvl"></i></span><b>Po dëgjoj… fol!</b></button>`;
  return `<button class="ear" data-a="ear">${icon('mic')}<b>${g.ear === 'quiet' ? 'Provo përsëri: fol!' : 'Fol! Unë dëgjoj'}</b></button>`;
}
/* ---------- programi sipas librit: R kuptueshmëri, E verbale, G gjeneralizim ---------- */
const P = D.PROG;
const capF = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const pk = (u, mode, prompt, opts, ans, target) => pickItem(u, null, prompt, opts, ans, { mode, target });
const pp = (u, mode, prompt, vis, hint, target) => ({ type: 'parent', game: u, dom: null, prompt, vis, hint, mode, target });
const others = (list, not, n, key = (x) => x) => pickN(list.filter((x) => !not(x)), n);
function progGen(u, mode, lvl, n = 6) {
  const nd = 2; // gjithmonë 3 figura: e sakta dhe dy të tjera
  const ev = (x) => ({ key: x.k, vis: { e: x.e }, label: x.n });
  if (u === 'p-objektet') {
    if (mode === 'r') return pickN(P.THINGS, n).map((x) => pk(u, 'r', `Preke ${x.acc}!`, [ev(x), ...others(P.THINGS, (y) => y.k === x.k, nd).map(ev)], x.k, x.n));
    if (mode === 'e') return pickN(P.THINGS, n).map((x) => pp(u, 'e', 'Çka është kjo?', { e: x.e }, `A tha «${x.n}»? Pranohet edhe fjala pa nyje.`, x.n));
    return pickN(P.USE, n).map(([q, k]) => { const x = P.T[k]; return pk(u, 'g', q, [ev(x), ...others(P.THINGS, (y) => y.cat === x.cat, nd).map(ev)], x.k, x.n); });
  }
  if (u === 'p-veprimet') {
    const pool = P.ACTS.filter((a) => a.l <= lvl + 1);
    const av = (a) => ({ key: a.k, vis: { e: a.e }, label: a.v });
    if (mode === 'r') return pickN(pool, n).map((a) => pk(u, 'r', `Preke atë që ${a.v}!`, [av(a), ...others(pool, (y) => y.k === a.k, nd).map(av)], a.k, a.v));
    if (mode === 'e') return pickN(pool, n).map((a) => pp(u, 'e', 'Çka po bën?', { e: a.e }, `A tha «${capF(a.v)}»? Mjafton edhe vetëm folja.`, a.v));
    return pickN(pool, n).map((a) => pp(u, 'g', P.PRETEND[a.k], null, 'A e bëri veprimin me trup, pa figurë? Mund ta tregoni një herë vetë.', a.v));
  }
  if (u === 'p-ngjyrat') {
    const pool = P.COLORS.filter((c) => c.l <= lvl);
    const cv = (c) => ({ key: c.k, vis: { sw: c.c }, label: c.n });
    if (mode === 'r') return pickN(pool, n).map((c) => pk(u, 'r', `Preke ngjyrën ${c.n}!`, [cv(c), ...others(pool, (y) => y.k === c.k, nd + (lvl >= 3 ? 1 : 0)).map(cv)], c.k, c.n));
    if (mode === 'e') return pickN(pool, n).map((c) => pp(u, 'e', 'Cila ngjyrë është kjo?', { sw: c.c }, `A tha «${capF(c.n)}»?`, c.n));
    return pickN(P.COLOR_OF, n).map(([q, k]) => { const c = P.COLORS.find((x) => x.k === k); return pk(u, 'g', q, [cv(c), ...others(P.COLORS, (y) => y.k === k || (k === 'verdhe' && y.k === 'portokallte') || (k === 'portokallte' && y.k === 'verdhe'), nd).map(cv)], k, c.n); });
  }
  if (u === 'p-konceptet') {
    const pool = P.CONC.filter((c) => c.l <= lvl);
    if (mode === 'r') return pickN(pool, n).map((c) => { const a = Math.random() < 0.5 ? 0 : 1; const oc = pickN(P.CONC.filter((x) => x.k !== c.k), 1)[0]; const ox = Math.random() < 0.5 ? oc.a : oc.b; return pk(u, 'r', c.R[a], [{ key: 'a', vis: c.a, label: c.a.n }, { key: 'b', vis: c.b, label: c.b.n }, { key: 'x', vis: ox, label: ox.n }], a ? 'b' : 'a', (a ? c.b : c.a).n.toLowerCase()); });
    if (mode === 'e') return pickN(pool, n).map((c) => { const x = Math.random() < 0.5 ? c.a : c.b; return pp(u, 'e', c.q, x, `A tha «${x.n}»?`, x.n.toLowerCase()); });
    return pickN(pool, n).map((c) => pp(u, 'g', c.g, null, 'A e bëri ose e tha saktë në situatën e shtëpisë?', c.k));
  }
  if (u === 'p-emocionet') {
    const pool = lvl >= 2 ? P.EMO : P.EMO.slice(0, 4);
    const fv = (x) => ({ key: x.k, vis: { e: x.e }, label: x.n });
    if (mode === 'r') return pickN(pool, n).map((x) => pk(u, 'r', `Preke ${x.acc}!`, [fv(x), ...others(pool, (y) => y.k === x.k, nd).map(fv)], x.k, x.n));
    if (mode === 'e') return pickN(pool, n).map((x) => pp(u, 'e', 'Si ndihet?', { e: x.e }, `A tha «${capF(x.n)}» (ose «e ${x.n.slice(2)}»)?`, x.n));
    return pickN(P.EMO.filter((x) => x.g), n).map((x) => pk(u, 'g', x.g, [fv(x), ...others(P.EMO.slice(0, 5), (y) => y.k === x.k, nd).map(fv)], x.k, x.n));
  }
  if (u === 'p-kategorite') {
    if (mode === 'r') return Array.from({ length: n }, () => { const c = pickN(P.CATS, 1)[0]; const e = pickN(c.e, 1)[0]; const oth = pickN(P.CATS.filter((x) => x.k !== c.k), nd).map((o) => ({ key: o.k, vis: { e: pickN(o.e, 1)[0] }, label: o.n })); return pk(u, 'r', `Preke ${c.one}!`, [{ key: c.k, vis: { e }, label: c.n }, ...oth], c.k, c.n); });
    if (mode === 'e') return pickN(P.CATS, Math.min(n, P.CATS.length)).map((c) => pp(u, 'e', `Thuaj ${lvl >= 3 ? 5 : 3} ${c.n}!`, null, `A tha të paktën ${lvl >= 3 ? 5 : 3}? P.sh. ${c.e.slice(0, 3).join(' ')}`, c.n));
    return pickN(P.CATS, Math.min(n, P.CATS.length)).map((c) => pp(u, 'g', 'Çka janë këto?', { row: pickN(c.e, 3) }, `A tha «${capF(c.n)}»?`, c.n));
  }
  if (u === 'p-dhomat') {
    const rv = (x) => ({ key: x.k, vis: { e: x.e, f: 'dhoma-' + x.k, cap: x.n }, label: x.n });
    if (mode === 'r') return Array.from({ length: n }, () => pickN(P.ROOMS, 1)[0]).map((x) => pk(u, 'r', `Preke ${x.acc}!`, [rv(x), ...others(P.ROOMS, (y) => y.k === x.k, nd).map(rv)], x.k, x.n));
    if (mode === 'e') return pickN(P.ROOMS, Math.min(n, 4)).map((x) => pp(u, 'e', 'Çka bëjmë këtu?', { e: x.e, f: 'dhoma-' + x.k }, `P.sh. «${x.use}». Pranohet çdo përgjigje e saktë.`, x.n));
    return pickN(P.ROOM_Q, n).map(([q, k]) => { const x = P.ROOMS.find((r) => r.k === k); return pk(u, 'g', q, [rv(x), ...others(P.ROOMS, (y) => y.k === k, nd).map(rv)], k, x.n); });
  }
  if (u === 'p-profesionet') {
    const jv = (x) => ({ key: x.k, vis: { e: x.e }, label: x.n });
    if (mode === 'r') return pickN(P.JOBS, n).map((x) => pk(u, 'r', `Preke ${x.acc}!`, [jv(x), ...others(P.JOBS, (y) => y.k === x.k, nd).map(jv)], x.k, x.n));
    if (mode === 'e') return pickN(P.JOBS, n).map((x) => pp(u, 'e', 'Kush është ky?', { e: x.e }, `A tha «${capF(x.n)}»?`, x.n));
    return pickN(P.JOBS, n).map((x) => pk(u, 'g', x.g, [jv(x), ...others(P.JOBS, (y) => y.k === x.k, nd).map(jv)], x.k, x.n));
  }
  return [];
}
/* ---------- programi i plotë i librit: gjenerator i përgjithshëm ---------- */
const L = D.LIBRI;
function libItems(gid, mk, md, lvl, n = 6) {
  const now = BI.indexOf(bandOf()); const real = BI.indexOf(bandByAge(S.child) || bandOf()); // siguria ndjek moshën e vërtetë, edhe kur grupi është ndryshuar me dorë
  const old = (x) => !x.from || (x.warn ? Math.min(now, real) : now) >= BI.indexOf(x.from);
  let list = md.make ? md.make(lvl, n) : md.items.filter((x) => (!x.l || x.l <= Math.max(lvl, 1)) && old(x));
  if (!list.length && md.items) { const lo = Math.min(...md.items.map((x) => x.l || 1)); list = md.items.filter((x) => (x.l || 1) <= lo); }
  if (!md.make || list.length > n) list = pickN(list, Math.min(n, list.length));
  return list.map((x) => {
    if (x.kind === 'pick') {
      const opts = x.o.map((v, i) => ({ key: 'k' + i, vis: v, label: v.cap || v.l || (/^[a-z-]+$/.test(v.e || '') ? 'Foto' : v.e) || '' }));
      return pickItem(gid, null, x.p, opts, 'k' + (x.ans || 0), { mode: mk, target: x.t, show: x.show ? { vis: x.show } : undefined, story: x.story, say: x.say, noShuffle: x.noShuffle });
    }
    if (x.kind === 'order') { const steps = x.steps.map((st, j) => ({ key: 'k' + j, vis: st.vis, label: st.label })); return { type: 'order', game: gid, prompt: x.p, steps, opts: shuffle(steps), chosen: [], mode: mk, target: x.t }; }
    if (x.kind === 'pairs') return { type: 'pairs', game: gid, prompt: x.p, cards: shuffle([...x.o, ...x.o]).map((e) => ({ e, st: '' })), miss: 0, mode: mk, target: x.t };
    if (x.kind === 'xo') return { type: 'xo', game: gid, prompt: x.p, cells: Array(9).fill(''), turn: 'a', mode: mk, target: x.t };
    return { type: 'parent', game: gid, prompt: x.p, vis: x.vis || null, warn: x.warn, hint: x.hint, mode: mk, target: x.t };
  });
}
// mënyrat e një moduli (njësitë r/e/g + shtesat, ose modulet e librit)
function modesOf(id) {
  const un = P.UNITS.find((x) => x.id === id);
  if (un) return [...['r', 'e', 'g'].map((k) => [k, { ...P.MODES[k], band: un.bands[k] }]), ...Object.entries(un.extra || {})];
  const m = L.M.find((x) => x.id === id); return m ? Object.entries(m.modes) : [];
}
const modeName = (gid, mk) => { const m = modesOf(gid).find(([k]) => k === mk); return m ? m[1].n : ''; };
for (const un of P.UNITS) GEN[un.id] = (lvl, n) => { const ex = un.extra && un.extra[S.pmode]; return ex ? libItems(un.id, S.pmode, ex, lvl, n) : progGen(un.id, S.pmode || 'r', lvl, n); };
for (const m of L.M) GEN[m.id] = (lvl, n) => { const mk = m.modes[S.pmode] ? S.pmode : Object.keys(m.modes)[0]; return libItems(m.id, mk, m.modes[mk], lvl, n); };
// vizatimi i figurave të programit (emoji, ngjyra, skena)
// foto reale kur e kemi, përndryshe ikona ose emoji
const PH = window.HPH_FOTO || {};
// menuja: një foto për çdo lojë; pa foto mbetet ikona
const TILE_PH = {'fjalet-para': 'njeri-mami', 'tregimi-im': 'njeri-femije', 'dyqani': 'market', 'p-objektet': 'molle', 'p-veprimet': 'po-vrapon', 'p-ngjyrat': 'ngjyra', 'p-konceptet': 'kuti', 'p-emocionet': 'emo-lumtur', 'p-kategorite': 'qen', 'p-dhomat': 'shtepi', 'p-profesionet': 'pune-mjeku', 'l-imitimi': 'ben-duartroket', 'l-imitimi-obj': 'luge', 'l-instruksionet': 'top-brenda', 'l-vemendja': 'sy', 'l-imitimi-verbal': 'goje', 'l-trupi': 'njeri-femije', 'l-funksioni': 'celes', 'l-bashke': 'corape', 'l-konceptet2': 'top-mbi', 'l-pojo': 'gisht-po', 'l-klasifiko': 'kosh', 'l-gabim': 'gabim-peshk-peme', 'l-lojerat': 'po-luan', 'l-nuk-shkon': 'emo-menduar', 'l-thuaj': 'llambe-tavani', 'l-vendet': 'shkolle', 'l-pyetjet': 'market', 'l-rreth-meje': 'njeri-djale', 'l-tregimet': 'liber-hapur', 'l-aktivitetet': 'sapun', 'l-pershkruaj': 'aparat-foto', 'l-peremrat': 'njeri-djem', 'l-kerkesat': 'zarf', 'l-vizuale': 'puzzle', 'l-motorika-fine': 'gersher', 'l-motorika-globale': 'po-kercen', 'l-vetekujdesi': 'po-lan-dhembet', 'me-trego': 'banane', 'pjeset-trupit': 'dore', 'madh-vogel': 'elefant', 'pak-shume': 'luleshtrydhe', 'loja-motit': 'diell', 'cka-nuk-shkon': 'peshk', 'zerat-kafsheve': 'lope', 'emerto': 'mikrofon', 'si-ndihet': 'emo-habitur', 'nje-shume': 'libra', 'radhit-hapat': 'po-mbathet', 'cfare-u-zhduk': 'kapele', 'ciftet-fjaleve': 'vesh', 'perserit': 'vesh', 'trego-historine': 'liber', 'tregoja-mamit': 'njeri-mami', 'kerko-me-figure': 'arush', 'ku-po-shikon': 'syze', 'prit-sinjalin': 'ore-alarm', 'bej-si-une': 'po-pershendet', 'bej-te-kunderten': 'ben-dore-lart', 'ndiq-vijen': 'laps', 'flluskat': 'duar-shkume', 'vendose-ne-kuti': 'kuti', 'rendit-dy-here': 'kube', 'cfare-eshte': 'dhurate', 'ploteso-fjaline': 'flete-shkrimi', 'kupto-tregimin': 'po-lexon', 'rimat': 'fizarmonike', 'rrokjet': 'po-kendon', 'shprehjet': 'po-telefonon', 'prek-e-shiko': 'top', 'imitim-objekte': 'gote', 'tingulli-pare': 'mi', 'tingulli-fundit': 'mace', 'shkronja-e-pare': 'libra', 'bashko-tingujt': 'puzzle'};
const tilePic = (id, other) => id === 'ngjyros' ? HPH_ART.svg('flutura', HPH_ART.ART.flutura.c) : id === 'degjo-ngjyros' ? HPH_ART.svg('topi', '#D93A32') : TILE_PH[id] ? `<img class="ph" draggable="false" src="foto/${TILE_PH[id]}.webp" alt="" loading="lazy" decoding="async">` : other;
const ph = (k, cls = '', st = '') => PH[k] && !PLAIN.on ? `<img class="ph ${cls}" draggable="false" src="foto/${PH[k]}.webp" alt="" decoding="async"${st ? ` style="${st}"` : ''}>` : '';
// kur s'ka foto: figura me ngjyra në vend të vizatimit me vija
const EMO_OF = { apple: '🍎', banana: '🍌', orange: '🍊', bread: '🍞', icecream: '🍦', spoon: '🥄', ball: '⚽', blocks: '🧱', book: '📕', car: '🚗', chair: '🪑', bed: '🛏️', box: '📦', shoe: '👟', shirt: '👕', pants: '👖', sock: '🧦', cap: '🧢', jacket: '🧥', glasses: '🕶️', boots: '👢', scarf: '🧣', umbrella: '☂️', soap: '🧼', brush: '🪥', toilet: '🚽', paper: '🧻', towel: '🧺', drop: '💧', hands: '🧼', coat: '🧥', tapOn: '🚰', ear: '👂', eye: '👁️', nose: '👃', mouth: '👄', hand: '🖐️', foot: '🦶', head: '🧒', sun: '☀️', rain: '🌧️', snow: '❄️', home: '🏠', music: '🎵', beads: '📿', happy: '😀', sad: '😢', angry: '😠', surprised: '😮', sleep: '😴', eat: '🍽️', clap: '👏', handUp: '🙋', wave: '👋', run: '🏃', moon: '🌙', sofa: '🛋️' };
const emoPic = (i) => EMO_OF[i] ? `<span class="emo emopic">${EMO_OF[i]}</span>` : icon(i);
/* Klipet e gatshme të lëvizjeve (4 pamje që përsëriten). Videoja e vetë prindit, kur ka, e zëvendëson klipin; te udhëzimi vetëm me fjalë nuk shfaqet. */
const FILM = window.HPH_FILM || {};
const filmKey = (t) => String(t || '').toLowerCase().replace(/^bëj si unë:\s*/, '').replace(/[!.]+$/, '').trim();
const filmOf = (it) => it && it.type === 'parent' && it.mode !== 'in' && it.game !== 'bej-te-kunderten' ? FILM[filmKey(it.target)] || FILM[filmKey(it.prompt)] || '' : '';
const filmHint = (h) => String(h || '').replace('Bëjeni ju lëvizjen një herë.', 'Shikojeni klipin bashkë.');
const filmHtml = (k) => `<div class="bigpic progpic film"><img class="ph" draggable="false" src="film/${k}${document.body.classList.contains('no-anim') || matchMedia('(prefers-reduced-motion:reduce)').matches ? '-0' : ''}.webp" alt=""></div>`;
const PLAIN = { on: false }; // te të kundërtat: pa foto, nëse mungon ndonjëra anë
const pic = (i) => ph(i) || emoPic(i);
const sicon = (i) => ph(i) || icon(i);  // orari dhe hapat: foto kur ka, përndryshe ikona
const hasPh = (o) => o.vis ? (o.vis.bar || o.vis.dot || (o.vis.ph && PH[o.vis.ph])) ? true : o.vis.i ? !!PH[o.vis.i] : !!(o.vis.e && PH[o.vis.e] && !o.vis.o && !o.vis.dirty && !o.vis.w && !o.vis.pos2) : !!PH[o.i];
const PAIR_GAMES = ['p-konceptet', 'l-konceptet2', 'madh-vogel'];
// «një apo shumë»: fotot që vetë tregojnë disa copa (palë çorape, disa kube) do ta ngatërronin fëmijën
const plainItem = (it) => (it.game === 'nje-shume' && it.opts.some((o) => D.MANY_PH.includes(o.ci))) || PAIR_GAMES.includes(it.game) && it.opts && !it.opts.every((o) => o.key === 'x' || hasPh(o));
function vis(v) {
  if (!v) return '';
  if (v.big) return `<img class="ph big" draggable="false" src="foto/${v.ph}.webp" alt="" decoding="async">`; // pamje e plotë, sipas emrit të skedarit
  if (v.ph && PH[v.ph] && !PLAIN.on) return ph(v.ph);
  if (v.sw) return `<span class="swatch" style="background:${v.sw}"></span>${v.cap ? `<span class="emocap">${esc(v.cap)}</span>` : ''}`;
  if (v.blob) return `<span class="blob" style="background:${v.blob}"></span>`;
  if (v.dot) return `<span class="lightbox"><span class="ldot" style="background:${v.dot}"></span></span>`;
  if (v.bar) return `<span class="vbar" style="height:${v.bar}px"></span>`;
  if (v.pos2) return `<span class="sky ${v.pos2}"><span class="emo">${v.e}</span></span>`;
  if (v.i) return pic(v.i);
  if (v.badge) return PH[v.e] && !PLAIN.on ? `<span class="phbadge">${ph(v.e)}<span class="emo">${v.badge}</span></span>` : `<span class="emo">${v.e}${v.badge}</span>`;
  if (v.row && !PLAIN.on && v.row.every((e) => PH[e])) return `<span class="phrow">${v.row.map((e) => ph(e)).join('')}</span>`;
  if (v.row) return `<span class="emorow">${v.row.map((e) => `<span class="emo">${e}</span>`).join('')}</span>`;
  if (v.c && PH[v.e] && !PLAIN.on) return `<span class="phcount">${Array.from({ length: v.c }, () => ph(v.e)).join('')}</span>`;
  if (v.c) return `<span class="emocount">${Array.from({ length: v.c }, () => `<span>${v.e}</span>`).join('')}</span>`;
  if (v.o && v.pos === 'wet') return `<span class="emo wet">${v.e}<span class="drops">💧💧</span></span>`;
  if (v.o) return `<span class="scene ${v.pos}"><span class="base">${v.e}</span><span class="obj">${v.o}</span></span>`;
  if (v.f && PH[v.f]) return ph(v.f) + (v.cap ? `<span class="emocap">${esc(v.cap)}</span>` : '');
  if (PH[v.e] && !v.dirty && !v.w && !PLAIN.on) return ph(v.e, v.off ? 'off' : '', `transform:scale(${Math.min(v.s || 1, 1.15)}) scaleX(${v.w || 1})`) + (v.cap ? `<span class="emocap">${esc(v.cap)}</span>` : '');
  return `<span class="emo ${v.off ? 'off' : ''}" style="transform:scale(${v.s || 1}) scaleX(${v.w || 1})">${v.e}${v.dirty ? '<span class="dirt"></span>' : ''}</span>${v.cap ? `<span class="emocap">${esc(v.cap)}</span>` : ''}`;
}

function record(correct, prompt) {
  const g = S.game, it = g.items[g.idx];
  g.results.push({ dom: it.dom || (S.games.find((x) => x.id === it.game) || {}).domain_id, game: it.game, correct, prompt, mode: it.mode, item: it.target, voiced: it.voiced });
  enqueue('trials', { session_id: g.sessionId, child_id: S.childId, game_id: it.game, level: g.lvl, correct, prompt_level: prompt, response_ms: Date.now() - g.t0, item: it.target ? String(GT(it.target)).slice(0, 80) : null, mode: it.mode || null, ...(isVoiceItem(it) && it.voiced != null ? { voiced: it.voiced } : {}) });
}
// fotot e pyetjes tjetër merren përpara, që të jenë gati kur të dalë ajo
const seenPh = new Set();
function preloadNext(g) {
  const it = g.items[g.idx + 1]; if (!it) return;
  const keys = new Set(); const walk = (o, d) => { if (!o || d > 5) return; if (typeof o === 'string') { if (PH[o]) keys.add(PH[o]); } else if (typeof o === 'object') Object.values(o).forEach((x) => walk(x, d + 1)); }; walk(it, 0);
  keys.forEach((k) => { if (!seenPh.has(k)) { seenPh.add(k); new Image().src = `foto/${k}.webp`; } });
}
function nextItem(delay) {
  const g = S.game; g.lock = true; render();
  setTimeout(() => {
    if (S.game !== g) return;
    clearTimeout(g.tmo); g.tmo = null;
    g.idx++; g.attempt = 0; g.fb = ''; g.hint = null; g.lock = false; g.t0 = Date.now(); g.ear = null; VOICE.stopListen();
    if (g.idx >= g.items.length) finishGame(); else { render(); sayPrompt(); }
  }, delay);
}
function addToken(source) { enqueue('tokens', { child_id: S.childId, source }); S.tokens++; }
async function finishGame() {
  const g = S.game; endSession(g);
  addToken(g.mode === 'test' ? 'test' : 'loje:' + g.gid);
  if (g.mode === 'test') {
    const by = {};
    for (const r of g.results) { (by[r.dom] = by[r.dom] || []).push(r.correct ? (r.prompt === 0 ? 1 : 0.5) : 0); }
    const domains = S.domains.filter((d) => by[d.id]).map((d) => ({ id: d.id, name: d.name, n: by[d.id].length, pct: Math.round(100 * by[d.id].reduce((a, b) => a + b, 0) / by[d.id].length) }));
    const all = Object.values(by).flat();
    const summary = { kind: 'test', band: S.demo ? S.demo.band : bandOf(), ver: S.demo ? 'demo' : TEST_VER + (gameLang() === 'sq' ? '' : '-' + gameLang()), items: all.length, total_pct: Math.round(100 * all.reduce((a, b) => a + b, 0) / all.length), domains };
    const today = ymd();
    const rep = { id: uuid(), child_id: S.childId, period_start: today, period_end: today, summary };
    enqueue('reports', rep);
    S.game = null; S.report = { ...rep, created_at: new Date().toISOString() }; if (!S.demo) S.reports.unshift(S.report); S.view = 'report'; render();
    return;
  }
  g.done = true; fx('win'); speak('E përfundove lojën dhe fitove një fytyrë'); render();
}
const xoWin = (c) => [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]].find(([a, b, d]) => c[a] && c[a] === c[b] && c[a] === c[d]) || null;
function vGame() {
  const g = S.game;
  if (g.done) return kidTop('Bravo!', 'lojera') + celebrate('E përfundove lojën dhe fitove një fytyrë', 'lojera');
  const it = g.items[g.idx];
  const head = `<div class="kid-top"><button class="iconbtn" aria-label="Ndalo lojën" data-a="quitGame">${icon('back')}</button>
      <div class="spacer"><div class="bar"><i style="width:${Math.round(100 * g.idx / g.items.length)}%;background:var(--teal)"></i></div></div>
      ${it.mode ? `<span class="modechip m-${'reg'.includes(it.mode) && it.mode.length === 1 ? it.mode : 'x'}">${esc(modeName(it.game, it.mode))}</span>` : ''}<b class="muted small">${g.idx + 1}/${g.items.length}</b></div>`;
  const prompt = `<div class="prompt"><button class="say" aria-label="Dëgjo udhëzimin" data-a="say">${icon('speaker')}</button><span>${esc(it.type === 'memory' && it.phase === 'ask' ? it.ask : it.prompt)}</span></div>`;
  const fb = g.mode === 'test' ? (g.fb ? '<span>Faleminderit!</span>' : '') : g.fb === 'ok' ? '<span class="fb-ok">Bravo!</span>' : g.fb === 'try' ? '<span class="fb-try">Provo përsëri</span>' : '';
  let body = ''; PLAIN.on = plainItem(it);
  const optInner = (o) => o.vis ? vis(o.vis) : o.count ? `<span class="apples ${it.opts.every((x) => (x.count || 0) <= 3) ? 'few' : ''}">${Array.from({ length: o.count }, () => pic(o.ci || 'apple')).join('')}</span>`
    : o.long ? `<span class="optlong">${esc(o.txt)}</span>` : o.txt ? `<span class="optxt">${esc(o.txt)}</span>` : o.color ? `<span style="color:${o.color}">${icon(o.i, 'fill')}</span>` : pic(o.i);
  const opts = (list, act = 'pick') => `<div class="opts ${list.some((o) => o.long) ? 'optslong' : 'n' + list.length}">${list.map((o) => `<button class="opt ${o.sm ? 'sm' : o.md ? 'md' : ''} ${g.hint === o.key ? 'hint' : ''} ${g.picked === o.key ? 'picked' : ''}" aria-label="${esc(o.label)}" data-a="${act}" data-v="${esc(o.key)}">${optInner(o)}</button>`).join('')}</div>`;
  const show = (sh) => !sh ? '' : sh.vis ? `<div class="bigpic progpic small">${vis(sh.vis)}</div>` : `<div class="card showcard">${sh.i ? (!sh.color ? pic(sh.i) : `<span style="color:${sh.color || 'var(--ink)'}">${icon(sh.i, sh.color ? 'fill' : '')}</span>`) : ''}${sh.txt ? `<span class="optxt">${esc(sh.txt)}</span>` : ''}</div>`;
  if (it.type === 'pick') {
    const arrow = it.arrow == null ? '' : `<div class="card showcard"><span style="color:var(--sun-d)">${icon('face')}</span><span class="arrowic" style="transform:rotate(${it.arrow}deg)">${icon('point')}</span></div>`;
    body = `${it.story ? `<div class="card story">${esc(it.story)}</div>` : ''}${show(it.show)}${arrow}${opts(it.opts)}`;
  } else if (it.type === 'reveal') {
    body = it.open ? `<div class="bigpic reveal open" aria-live="polite">${pic(it.obj.i)}<span>${esc(it.name)}</span></div>`
      : `<button class="bigpic reveal" aria-label="Hape kutinë" data-a="reveal">${icon('gift')}</button>`;
  } else if (it.type === 'order') {
    body = `<div class="opts n${it.opts.length}">${it.opts.map((o) => { const n = it.chosen.indexOf(o.key); return `<button class="opt ${g.hint === o.key ? 'hint' : ''} ${n >= 0 ? 'picked' : ''}" aria-label="${esc(o.label)}" data-a="order" data-v="${o.key}" ${n >= 0 ? 'disabled' : ''}>${n >= 0 ? `<span class="num">${n + 1}</span>` : ''}${o.vis ? vis({ ...o.vis, cap: o.label }) : pic(o.i)}</button>`; }).join('')}</div>
      <p class="muted small" style="text-align:center">Prek fotot me radhë: çka vjen së pari, pastaj…</p>`;
  } else if (it.type === 'gonogo') {
    body = `<div class="bigpic" style="color:${it.go ? '#E0A020' : '#4A5A7A'}">${pic(it.go ? 'sun' : 'moon')}</div>
      <button class="btn btn-p btn-big" style="min-height:96px;font-size:28px" data-a="gonogo" ${g.lock ? 'disabled' : ''}>Prek!</button>`;
  } else if (it.type === 'memory') {
    body = it.phase === 'show'
      ? `<div class="opts n${it.shown.length}">${it.shown.map((o) => `<div class="opt" aria-label="${esc(o.label)}">${pic(o.i)}</div>`).join('')}</div><p class="muted" style="text-align:center;font-weight:800">Shiko mirë… do të fshihet njëri!</p>`
      : `<p style="font-size:22px;font-weight:900">${esc(it.ask)}</p><div class="card showcard small-icons">${it.left.map((o) => pic(o.i)).join('')}<span class="slot" style="width:48px;height:48px"></span></div>${opts(it.opts)}`;
  } else if (it.type === 'drag') {
    const tile = (o) => o.sw ? `<span class="swatch" style="background:${o.sw}"></span>` : o.i ? pic(o.i) : vis(o.vis);
    body = `<div class="dragwrap"><div class="dragobj" id="dragobj" aria-label="${esc(it.obj.label)}">${it.obj.vis ? vis(it.obj.vis) : pic(it.obj.i)}</div></div>
      <div class="opts drops n${it.opts.length}">${it.opts.map((o) => `<button class="opt drop ${g.hint === o.key ? 'hint' : ''}" data-a="pick" data-v="${esc(o.key)}" data-drop="${esc(o.key)}" aria-label="${esc(o.label)}">${tile(o)}<span class="droplbl">${esc(o.label)}</span></button>`).join('')}</div>
      <p class="muted small" style="text-align:center">Mbaje figurën me gisht dhe çoje te kutia.</p>`;
  } else if (it.type === 'pairs') {
    body = `<div class="pairs c${it.cards.length > 8 ? 4 : it.cards.length > 4 ? 3 : 2}">${it.cards.map((c, j) => `<button class="pcard ${c.st}" data-a="pairCard" data-v="${j}" aria-label="${c.st ? 'Karta e hapur' : 'Karta e mbyllur'}" ${c.st ? 'disabled' : ''}>${c.st ? pic(c.e) : icon('star', 'fill')}</button>`).join('')}</div>`;
  } else if (it.type === 'xo') {
    const w = xoWin(it.cells);
    body = `<div class="xoturn"><span class="${it.turn === 'a' && !w ? 'on' : ''}">${pic('apple')}<b>Fëmija</b></span><span class="${it.turn === 'b' && !w ? 'on' : ''}">${pic('banana')}<b>Prindi</b></span></div>
      <div class="xo">${it.cells.map((c, j) => `<button class="pcard ${w && w.includes(j) ? 'ok' : ''}" data-a="xoCell" data-v="${j}" aria-label="${c ? (c === 'a' ? 'Mollë' : 'Banane') : 'Vend i lirë'}" ${c || w ? 'disabled' : ''}>${c ? pic(c === 'a' ? 'apple' : 'banana') : ''}</button>`).join('')}</div>`;
  } else if (it.type === 'pop') {
    body = `<div class="poparea">${it.bubbles.map((b, j) => b.gone ? '' : `<button class="bubble" style="left:${b.x}%;top:${b.y}%;width:${it.size}px;height:${it.size}px;background:radial-gradient(circle at 35% 30%,#fff 0 12%,${b.c} 13% 100%)" data-a="pop" data-v="${j}" aria-label="Flluskë"></button>`).join('')}</div>`;
  } else if (it.type === 'paint') {
    body = it.art ? `<div class="paint" id="paint"></div><p class="muted small" style="text-align:center">Për prindin: pyeteni «Çka po ngjyros? Çfarë ngjyre është?»</p>`
      : `<div class="artgrid">${HPH_ART.ids.map((id) => `<button class="opt" data-a="artPick" data-v="${id}" aria-label="${esc(HPH_ART.ART[id].n)}">${HPH_ART.svg(id)}</button>`).join('')}</div>`;
  } else if (it.type === 'tale') {
    const strip = (big) => `<div class="tale${big ? ' big' : ''}">${Array.from({ length: taleLen(it) }, (_, j) => it.ch[j] ? `<span class="tslot full">${pic(it.ch[j].key)}</span>` : '<span class="tslot"></span>').join('')}</div>`;
    body = it.ch.length < taleLen(it)
      ? `${strip()}<div class="opts n3 taleopts">${it.opts.map((o) => `<button class="opt" data-a="talePick" data-v="${esc(o.key)}" aria-label="${esc(o.label)}">${pic(o.key)}</button>`).join('')}</div>${it.ch.length ? '<button class="btn btn-g" data-a="taleBack">Ndrysho</button>' : ''}`
      : `${strip(true)}${it.open ? `<button class="card talesent" data-a="say" data-notr>${esc(taleText(it))}</button>` : '<button class="btn btn-s" data-a="taleOpen">Shfaq fjalinë</button>'}
        <span class="parentbar">PRINDI SHËNON</span>${earPanel(g, it)}<p class="muted" style="font-weight:800">A e tregoi fëmija me fjalët e veta? Pyeteni edhe: «Çka ndodh pastaj?»</p>
        <div class="scorerow"><button class="btn btn-p" data-a="score" data-v="0">Po, vetë</button><button class="btn btn-s" data-a="score" data-v="2">Me ndihmë</button><button class="btn btn-g" data-a="score" data-v="3">Ende jo</button></div>`;
  } else if (it.type === 'shop') {
    body = it.phase === 'list'
      ? `<div class="card shoplist">${it.list.map(([e, w]) => `<button data-a="shopWord" data-v="${esc(w)}">${esc(w)}</button>`).join('')}</div>
        ${shopVoice(it) ? '' : '<p class="muted small" style="text-align:center">Prindi ia lexon fëmijës listën.</p>'}
        <button class="btn btn-p btn-big" data-a="shopGo">${icon('next')} Shko në dyqan</button>`
      : `<div class="shelf s${it.shelf.length}">${it.shelf.map(([e, w]) => { const on = it.basket.includes(e); return `<button class="opt ${on ? 'picked' : ''} ${g.hint === 'miss' && !on && it.ans.includes(e) ? 'hint' : ''}" data-a="shopPut" data-v="${e}" aria-pressed="${on}" aria-label="${esc(w)}">${on ? `<span class="num">${icon('check')}</span>` : ''}${pic(e)}</button>`; }).join('')}</div>
        <div class="card basket" aria-label="Shporta">${it.list.map((_, j) => it.basket[j] ? `<span class="bslot full">${pic(it.basket[j])}</span>` : '<span class="bslot"></span>').join('')}</div>
        <div class="row"><button class="btn btn-s" style="flex:1" data-a="shopList">Shiko listën</button><button class="btn btn-p" style="flex:1" data-a="shopPay" ${it.basket.length ? '' : 'disabled'}>Paguaj</button></div>`;
  } else if (it.type === 'artask') {
    const [ao, ac] = it.ans.split('|'); const cn = (c) => HPH_ART.COLORS.find((x) => x[1] === c)[0];
    body = `<div class="artpal big ${g.hint === 'col' ? 'nudge' : ''}">${it.cols.map((c) => `<button data-a="artCol" data-v="${c}" class="${g.hint === 'ans' && c === ac ? 'hint' : ''}" aria-label="${esc(cn(c))}" aria-pressed="${it.sel === c}" style="background:${c}"></button>`).join('')}</div>
      <div class="opts n${it.objs.length}">${it.objs.map((id) => `<button class="opt ${g.hint === 'ans' && id === ao ? 'hint' : ''}" data-a="artObj" data-v="${id}" aria-label="${esc(HPH_ART.ART[id].n)}">${HPH_ART.svg(id, it.done && id === ao ? ac : null)}</button>`).join('')}</div>
      <p class="muted small" style="text-align:center">Prek ngjyrën, pastaj figurën.</p>`;
  } else if (it.type === 'trace') {
    body = `<div class="card" style="padding:8px"><svg class="trace" viewBox="0 0 300 300" style="width:100%;touch-action:none;display:block" aria-label="Vija për ta ndjekur">
      <path d="${it.d}" fill="none" stroke="#D9D4C8" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${it.d}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 10"/>
      <polyline class="trail" points="" fill="none" stroke="#1F7A80" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
      <circle class="startdot" r="16" fill="#2E7D4F"/></svg></div>`;
  } else {
    const steps = hasVid(it) && !g.vrec ? `<div class="vidbox"><video id="pvid" playsinline preload="auto"></video><button class="vidplay" aria-label="Shiko përsëri" data-a="vidPlay">${icon('play', 'fill')}</button></div>` : g.vrec ? '' : it.first ? `<button class="firstpic" data-a="firstSay" aria-label="${esc(it.prompt)}">${pic(it.i)}</button>` : filmOf(it) ? filmHtml(filmOf(it)) : it.vis ? `<div class="bigpic progpic">${vis(it.vis)}</div>` : it.vis === null ? '' : it.steps ? `<div class="opts" style="grid-template-columns:repeat(3,minmax(0,1fr))">${it.steps.map((st) => `<div class="opt" style="height:110px"><span style="font-size:60px;color:var(--teal)">${pic(st[1])}</span></div>`).join('')}</div>` : `<div class="bigpic" style="width:min(220px,60vw)">${pic(it.i)}</div>`;
    body = `<span class="parentbar">PRINDI SHËNON</span>${it.warn ? `<p class="safe" role="note"><span aria-hidden="true">⚠️</span><span>${esc(it.warn)}</span></p>` : ''}${steps}${vidPanel(g, it)}${g.vrec ? '' : earPanel(g, it)}<p class="muted" style="font-weight:800">${esc(!hasVid(it) && filmOf(it) ? filmHint(it.hint) : it.hint)}</p>
      <div class="scorerow"><button class="btn btn-p" data-a="score" data-v="0">Po, vetë</button><button class="btn btn-s" data-a="score" data-v="2">Me ndihmë</button><button class="btn btn-g" data-a="score" data-v="3">Ende jo</button></div>`;
  }
  return `${head}<div class="stack play ${it.show || it.story || it.arrow != null || it.type === 'drag' || (it.type === 'memory' && it.phase === 'ask') ? 'has-show' : ''}" style="flex:1">${prompt}${body}<div class="feedback">${fb}</div></div>`;
}
function onPick(key) {
  const g = S.game; if (!g || g.lock) return; const it = g.items[g.idx];
  if (g.mode === 'test') { g.picked = key; record(key === it.ans, 0); g.fb = 'n'; fx('tap'); nextItem(700); g.picked = null; return; }
  if (key === it.ans) { if (g.attempt === 0) record(true, 0); g.fb = 'ok'; g.picked = key; fx('ok'); speak('Bravo!'); nextItem(1300); setTimeout(() => { g.picked = null; }, 900); return; }
  if (g.attempt === 0) record(false, 2);
  g.attempt++; g.fb = 'try'; g.hint = it.ans; fx('try'); speak('Provo përsëri'); render();
}
function onGoNoGo(tapped) {
  const g = S.game; if (!g || g.lock) return; const it = g.items[g.idx]; if (it.type !== 'gonogo') return;
  clearTimeout(g.tmo); g.tmo = null;
  const ok = tapped === it.go; record(ok, 0);
  g.fb = g.mode === 'test' ? 'n' : ok ? 'ok' : 'try'; fx(g.mode === 'test' ? 'tap' : ok ? 'ok' : 'try'); nextItem(ok ? 600 : 1000);
}
function setupDrag(it) {
  const el = document.getElementById('dragobj'); if (!el || el.dataset.ready) return; el.dataset.ready = '1';
  let sx = 0, sy = 0, on = false;
  el.addEventListener('pointerdown', (e) => { on = true; el.setPointerCapture(e.pointerId); sx = e.clientX; sy = e.clientY; el.classList.add('dragging'); });
  el.addEventListener('pointermove', (e) => { if (!on) return; el.style.transform = `translate(${e.clientX - sx}px, ${e.clientY - sy}px) scale(1.05)`;
    const t = document.elementsFromPoint(e.clientX, e.clientY).find((x) => x.dataset && x.dataset.drop); $app.querySelectorAll('.drop.over').forEach((x) => x !== t && x.classList.remove('over')); if (t) t.classList.add('over'); });
  const end = (e) => { if (!on) return; on = false; el.classList.remove('dragging');
    const t = document.elementsFromPoint(e.clientX, e.clientY).find((x) => x.dataset && x.dataset.drop);
    el.style.transform = ''; $app.querySelectorAll('.drop.over').forEach((x) => x.classList.remove('over'));
    if (t) onPick(t.dataset.drop); };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}
function mountPaint(g, it) {
  const young = S.demo && S.demo.admin ? S.demo.lvl === 1 : ['b1', 'b2'].includes(bandOf()); it.clip = young; // të vegjlit: ngjyra mbetet brenda vijave
  HPH_ART.mount(document.getElementById('paint'), it, { t: (x) => esc(GT(x)), say: (x) => { if (!speak(x)) fx('tap'); }, tap: () => fx('tap'), locked: () => g.lock || S.game !== g,
    done: () => { if (g.lock) return; g.fb = 'ok'; fx('ok'); speak('Bravo!'); nextItem(1600); } });
}
function setupTrace(it) {
  const svg = $app.querySelector('svg.trace'); if (!svg || svg.dataset.ready) return; svg.dataset.ready = '1';
  const path = svg.querySelector('path'); const L = path.getTotalLength(); const N = 60;
  const pts = Array.from({ length: N + 1 }, (_, k) => path.getPointAtLength(L * k / N));
  const st = svg.querySelector('.startdot'); st.setAttribute('cx', pts[0].x); st.setAttribute('cy', pts[0].y);
  const trail = svg.querySelector('.trail'); let seen = new Set(), moves = 0, off = 0, line = [], down = false;
  const loc = (e) => { const r = svg.getBoundingClientRect(); return { x: (e.clientX - r.left) * 300 / r.width, y: (e.clientY - r.top) * 300 / r.height }; };
  const near = (p) => { let best = 1e9, bi = -1; pts.forEach((q, k) => { const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (d < best) { best = d; bi = k; } }); return [Math.sqrt(best), bi]; };
  svg.addEventListener('pointerdown', (e) => { down = true; svg.setPointerCapture(e.pointerId); seen = new Set(); moves = 0; off = 0; line = []; trail.setAttribute('points', ''); });
  svg.addEventListener('pointermove', (e) => {
    if (!down) return; const p = loc(e); const [d, k] = near(p); moves++;
    if (d < 26) seen.add(k); else off++;
    line.push(`${p.x.toFixed(0)},${p.y.toFixed(0)}`); trail.setAttribute('points', line.join(' '));
  });
  const end = () => {
    if (!down) return; down = false; const g = S.game; if (!g || g.lock) return;
    const cover = seen.size / (N + 1), offShare = moves ? off / moves : 1;
    if (cover >= 0.85) { if (g.attempt === 0) record(true, offShare < 0.35 ? 0 : 1); g.fb = g.mode === 'test' ? 'n' : 'ok'; if (g.mode === 'test') fx('tap'); else { fx('ok'); speak('Bravo!'); } nextItem(1300); return; }
    if (moves < 5) return;
    if (g.mode === 'test') { record(false, 0); g.fb = 'n'; nextItem(700); return; }
    if (g.attempt === 0) record(false, 2);
    g.attempt++; g.fb = 'try'; fx('try'); speak('Provo përsëri, deri në fund!'); const fbEl = $app.querySelector('.feedback'); if (fbEl) fbEl.innerHTML = '<span class="fb-try">Provo përsëri, deri në fund!</span>';
  };
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
}
function onOrder(key) {
  const g = S.game; if (!g || g.lock) return; const it = g.items[g.idx];
  const expect = it.steps[it.chosen.length].key;
  if (key === expect) {
    it.chosen.push(key); g.hint = null;
    if (it.chosen.length === it.steps.length) { if (g.attempt === 0) record(true, 0); g.fb = g.mode === 'test' ? 'n' : 'ok'; if (g.mode === 'test') fx('tap'); else { fx('ok'); speak('Bravo!'); } nextItem(1300); return; }
    fx('tap'); render(); return;
  }
  if (g.mode === 'test') { record(false, 0); g.fb = 'n'; nextItem(700); return; }
  if (g.attempt === 0) record(false, 2);
  g.attempt++; g.fb = 'try'; g.hint = expect; fx('try'); speak('Provo përsëri'); render();
}

/* ---------- ngjarjet ---------- */
const A = {
  authTab(v) { S.authTab = v; S.authErr = ''; S.authMsg = ''; render(); },
  async signOut() { await sb.auth.signOut(); },
  tab(v) { S.tab = v; render(); if (v === 'profili') loadMembers(); window.scrollTo(0, 0); },
  kidMode() { if (paywall()) return; S.view = 'kid'; S.kid = { screen: 'home', all: S.asParent }; S.game = null; render(); window.scrollTo(0, 0); },
  kid(v) { if (S.demo && S.demo.admin) { katHome(); return; } if (S.demo) { S.game = null; S.view = 'demo'; render(); return; } S.kid = { screen: v, all: S.asParent }; S.game = null; render(); window.scrollTo(0, 0); },
  async helpOn() {
    if (!await ask(`Ta lejoni administratorin të shohë të dhënat e ${S.child.name} (ecurinë, raportet, pyetësorët, regjistrimet zanore) për 7 ditë? Mund ta mbyllni qasjen në çdo kohë.`, 'Lejo')) return;
    const { error } = await sb.from('support_grants').insert({ child_id: S.childId }); if (error) { toast(errText(error)); return; }
    toast('Qasja për ndihmë u dha për 7 ditë.'); await loadChild();
  },
  async helpOff() {
    const { error } = await sb.from('support_grants').delete().eq('child_id', S.childId); if (error) { toast(errText(error)); return; }
    toast('Qasja u mbyll.'); await loadChild();
  },
  async adminDelUser(v) {
    const u = S.admin.users.find((x) => x.id === v); if (!u) return;
    if (!await ask(`Të fshihet përgjithmonë llogaria ${u.email}? Fshihen edhe fëmijët ku ky është i vetmi prind, bashkë me të gjitha lojërat, raportet dhe regjistrimet e tyre. Nuk kthehet më. Për ta konfirmuar, shkruani FSHI.`, 'Fshi llogarinë', 'FSHI')) return;
    const { error } = await sb.rpc('admin_delete_user', { p_user: v }); toast(error ? errText(error) : 'Llogaria u fshi.'); if (!error) S.adminUser = null; await loadAdmin();
  },
  async adminDelChild(v) {
    const k = S.admin.kids.find((x) => x.id === v); if (!k) return;
    if (!await ask(`Të fshihet përgjithmonë fëmija ${k.code} me të gjitha lojërat, raportet dhe regjistrimet zanore? Nuk kthehet më. Për ta konfirmuar, shkruani FSHI.`, 'Fshi fëmijën', 'FSHI')) return;
    const { error } = await sb.rpc('admin_delete_child', { p_child: v }); toast(error ? errText(error) : 'Fëmija u fshi.'); await loadAdmin();
  },
  async adminOpen(v) {
    const id = v;
    const [ch, dp, sp, rep, qs, gl] = await Promise.all([
      sb.from('children').select('*').eq('id', id).maybeSingle(),
      sb.from('domain_progress').select('*').eq('child_id', id),
      sb.from('skill_progress').select('*').eq('child_id', id),
      sb.from('reports').select('id,created_at,period_end,summary').eq('child_id', id).order('created_at', { ascending: false }).limit(12),
      sb.from('questionnaires').select('*').eq('child_id', id).order('created_at', { ascending: false }).limit(10),
      sb.from('goals').select('*').eq('child_id', id).order('created_at')
    ]);
    if (ch.error || !ch.data) { toast(ch.error ? errText(ch.error) : 'Prindi nuk ka dhënë qasje për këtë fëmijë.'); return; }
    Object.assign(S, { child: ch.data, childId: id, children: [ch.data], roles: {}, dp: dp.data || [], sp: sp.data || [], reports: rep.data || [], quests: qs.data || [], goals: gl.data || [], adminChild: id, view: 'adminChild' });
    await loadGoalTrials(); render(); window.scrollTo(0, 0);
  },
  adminBack() { S.adminChild = null; S.child = null; S.view = 'admin'; render(); },
  goalNew() { S.view = 'goalForm'; render(); window.scrollTo(0, 0); },
  goalCancel() { S.view = 'parent'; S.tab = 'ecuria'; render(); },
  async goalSet(v) {
    const [id, st] = v.split(':');
    const { error } = await sb.from('goals').update({ status: st, achieved_at: st === 'arritur' ? new Date().toISOString() : null }).eq('id', id);
    if (error) { toast(errText(error)); return; }
    const g = S.goals.find((x) => x.id === id); if (g) { g.status = st; g.achieved_at = st === 'arritur' ? new Date().toISOString() : null; }
    if (st === 'arritur') { fx('win'); toast('Bravo! Synimi u arrit.'); } render();
  },
  async goalDel(v) {
    if (!await ask('Të fshihet ky synim?', 'Fshi')) return;
    const { error } = await sb.from('goals').delete().eq('id', v); if (error) { toast(errText(error)); return; }
    S.goals = S.goals.filter((x) => x.id !== v); render();
  },
  adminTab(v) { S.adminTab = v; S.adminUser = null; render(); window.scrollTo(0, 0); },
  adminList(v) { S.adminTab = 'llogarite'; S.adminF = v; S.adminUser = null; render(); window.scrollTo(0, 0); },
  adminUser(v) { S.adminUser = v || null; render(); window.scrollTo(0, 0); },
  adminKids(v) { S.adminTab = 'femijet'; S.adminKidF = v; render(); window.scrollTo(0, 0); },
  enterParent() { enterParent(); }, leaveParent() { leaveParent(); },
  async proveMosha(v) { const { error } = await sb.from('children').update({ track: v }).eq('id', S.childId); if (error) { toast(errText(error)); return; } S.child.track = v; render(); },
  adminCsv() {
    const st = S.admin.st || {}; const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const head = ['muaji', 'llogari_te_reja', 'femije_te_rinj', 'femije_aktive', 'seanca', 'pergjigje', 'pa_ndihme_pct', 'raporte_logopedi'];
    const body = (st.monthly || []).map((x) => [x.m, x.new_users, x.new_children, x.active_children, x.sessions, x.trials, x.solo ?? '', x.logo_reports].map(q).join(','));
    const blob = new Blob(['\ufeff' + [head.join(','), ...body].join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `hap-pas-hapi-statistikat-${ymd()}.csv`; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  },
  async gameLang(v) {
    if (!isParent() || gameLang() === v) return;
    const { error } = await sb.from('children').update({ game_lang: v }).eq('id', S.childId);
    if (error) { toast(errText(error)); return; }
    S.child.game_lang = v; const c = S.children.find((x) => x.id === S.childId); if (c) c.game_lang = v;
    VOICE.setLang(v); S.frazat = null; toast('U ruajt.'); render();
  },
  async lang(v) {
    window.HPH_I18N.setLang(v); try { localStorage.setItem('hph-lang-set', '1'); } catch (e) {} render();
    if (S.user && S.profile && S.profile.ui_lang !== v) { S.profile.ui_lang = v; sb.from('profiles').update({ ui_lang: v }).eq('id', S.user.id).then(() => {}); }
  },
  abonimi() { S.view = 'abonimi'; S.abShtet = null; render(); window.scrollTo(0, 0); },
  abShtet(v) { S.abShtet = v || null; render(); const e = document.querySelector('.plans, .abmsg'); if (e && e.scrollIntoView) e.scrollIntoView({ block: 'center' }); showLocalPrices(); },
  abBack() { S.view = 'parent'; render(); },
  async abBuy(v) {
    const P2 = await loadPaddle(); const priceId = BILL.prices && BILL.prices[v];
    if (!P2 || !priceId) { toast('Pagesat hapen së shpejti. Ju njoftojmë me email.'); return; }
    P2.Checkout.open({ items: [{ priceId, quantity: 1 }], customer: { email: S.user.email }, customData: { user_id: S.user.id },
      settings: { displayMode: 'overlay', locale: window.HPH_I18N.lang === 'sq' ? 'en' : window.HPH_I18N.lang, successUrl: location.origin + location.pathname } });
  },
  async abManage() {
    const { data, error } = await sb.functions.invoke('paddle-portal'); if (error || !data || !data.url) { toast('Menaxhimi nuk u hap. Provoni përsëri.'); return; }
    window.open(data.url, '_blank', 'noopener');
  },
  async adminReload() { S.admin = null; render(); await loadAdmin(); },
  async katalogu() {
    if (!S.profile || S.profile.role !== 'admin') return;
    S.demo = { admin: true, band: 'b2', lvl: 1, age: '' }; S.view = 'katalogu'; await A.demoBand('b2');
  },
  katExit() { S.demo = null; S.child = null; S.childId = null; S.game = null; S.view = 'admin'; render(); if (!S.admin) loadAdmin(); },
  katUnit(v) { if (v) { S.demo.y = window.scrollY; S.demo.unit = v; render(); window.scrollTo(0, 0); } else { S.demo.unit = null; S.demo.y = S.demo.y0 || 0; render(); window.scrollTo(0, S.demo.y); } S.demo.y0 = v ? S.demo.y : 0; },
  katGame(v) { S.demo.y = window.scrollY; S.kid = { screen: 'lojera' }; S.pmode = 'r'; startGame(v); },
  katMode(v) { S.demo.y = window.scrollY; S.kid = { screen: 'lojera' }; S.pmode = v; startGame(S.demo.unit); },
  katNav(v) {
    const g = S.game; if (!g || g.done) return; const i = g.idx + Number(v); if (i < 0) return; if (i >= g.items.length) { A.katNew(); return; }
    clearTimeout(g.tmo); VOICE.stopListen(); S.game = { ...g, tmo: null, idx: i, attempt: 0, fb: '', hint: null, lock: false, ear: null, t0: Date.now() }; render(); sayPrompt(); // kopje e re: kohëmatësit e pyetjes së vjetër nuk vlejnë më
  },
  katNew() { const g = S.game; if (!g) return; clearTimeout(g.tmo); VOICE.stopListen(); startGame(g.gid); },
  katF() { S.demo.f = !S.demo.f; render(); }, katAge(v) { S.demo.age = v; render(); }, katLvl(v) { S.demo.lvl = Number(v); render(); },
  katAac() { S.demo.y = window.scrollY; S.view = 'kid'; S.kid = { screen: 'aac' }; S.game = null; render(); },
  demo() { S.demo = { band: null }; S.view = 'demo'; render(); },
  async demoBand(v) {
    if (!v) { S.demo.band = null; render(); return; }
    S.demo.band = v; S.child = { id: null, name: 'Fëmija', birth_date: null, track: v, sound_on: true, animations_on: true, game_lang: S.demo.gl || window.HPH_I18N.lang }; S.childId = null; VOICE.setLang(gameLang()); S.tokens = 0; S.sp = [];
    render();
    if (!S.games.length) {
      const [d, g] = await Promise.all([sb.from('domains').select('*').order('sort'), sb.from('games').select('*').eq('active', true)]);
      if (d.error || g.error) { toast('Lojërat nuk u hapën. Kontrolloni internetin.'); return; }
      S.domains = d.data; S.games = g.data; render();
    }
  },
  demoLang(v) { S.demo.gl = v; if (S.child) S.child.game_lang = v; render(); },
  demoGame(v) { S.kid = { screen: 'lojera' }; S.pmode = 'r'; startGame(v); },
  demoTest() { startGame(null, 'test'); },
  demoRoutine() { S.sched = D.DEFAULT_SCHEDULE.map(([label, ic], n) => ({ id: 'd' + n, label, icon: ic, sort: n })); S.schedDone = []; S.schedRewarded = new Set(); S.view = 'kid'; S.kid = { screen: 'orari' }; S.game = null; render(); speak(S.sched[0].label); },
  demoExit() { S.demo = null; S.child = null; S.games = []; S.domains = []; S.view = 'auth'; render(); },
  demoSignup() { S.demo = null; S.child = null; S.games = []; S.domains = []; S.authTab = 'signup'; S.view = 'auth'; render(); },
  async sched(id) {
    const done = S.schedDone.includes(id);
    S.schedRewarded = S.schedRewarded || new Set();
    if (done) { S.schedDone = S.schedDone.filter((x) => x !== id); render(); if (S.demo) return; const { error } = await sb.from('schedule_log').delete().eq('item_id', id).eq('day', ymd()); if (error) toast(errText(error)); }
    else {
      S.schedDone.push(id); fx('ok');
      // një hap jep vetëm një fytyrë në ditë, edhe nëse çshënohet dhe shënohet prapë
      if (!S.schedRewarded.has(id)) { S.schedRewarded.add(id); addToken(`orari:${id}:${ymd()}`); }
      render(); enqueue('schedule_log', { item_id: id, child_id: S.childId, day: ymd() });
      const nx = nowItem(); if (nx) speak(nx.label);
    }
  },
  seq(v) { S.kid = { screen: 'seq', seq: v, step: 0 }; render(); speak(D.SEQS[v].steps[0][0]); },
  seqPrev() { S.kid.step = Math.max(0, S.kid.step - 1); render(); },
  seqNext() { const s = D.SEQS[S.kid.seq]; S.kid.step++; if (S.kid.step >= s.steps.length) addToken('hapat:' + S.kid.seq); else speak(s.steps[S.kid.step][0]); render(); },
  play(v) { S.pmode = null; startGame(v, 'loje'); },
  unit(v) { S.kid = { screen: 'njesia', unit: v, all: S.kid.all }; render(); window.scrollTo(0, 0); },
  kidAll() { S.kid.all = !S.kid.all; render(); },
  unitMode(v) { S.pmode = v; const all = S.kid.all; startGame(S.kid.unit, 'loje'); S.kid.all = all; },
  quitGame() { VOICE.stopListen(); if (S.game && S.game.vrec) { VOICE.cancelVid(); S.game.vrec = false; } endSession(S.game); const test = S.game && S.game.mode === 'test'; if (S.game) clearTimeout(S.game.tmo); S.game = null; if (S.demo && S.demo.admin) { katHome(); return; } if (S.demo) { S.view = 'demo'; render(); return; } if (test) { S.view = 'parent'; } else S.kid = { screen: 'lojera' }; render(); },
  say() { const it = S.game && S.game.items[S.game.idx]; if (!it) return; if (it.type === 'shop' && it.phase === 'list' && sayShop(it) || it.type === 'tale' && it.ch.length === taleLen(it) && sayTale(it)) return; const t = it.type === 'memory' && it.phase === 'ask' ? it.ask : (it.say || it.prompt); if (!speak(t)) toast('Ende pa zë. Prindi mund ta regjistrojë zërin te Profili → Zëri në lojëra.'); },
  pick(v) { onPick(v); },
  pop(v) {
    const g = S.game; if (!g || g.lock) return; const it = g.items[g.idx]; const b = it.bubbles[Number(v)]; if (!b || b.gone) return;
    b.gone = true; it.left--; fx('tap');
    if (it.left > 0) { const el = $app.querySelector(`.bubble[data-v="${v}"]`); if (el) el.remove(); return; }
    if (g.attempt === 0) record(true, 0); g.fb = g.mode === 'test' ? 'n' : 'ok'; if (g.mode !== 'test') { fx('ok'); speak('Bravo!'); } nextItem(1100);
  },
  firstSay() { const g = S.game; const it = g && g.items[g.idx]; if (!it) return; const el = document.querySelector('.firstpic'); if (el) { el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); } if (!speak(it.prompt)) fx('pop'); },
  talePick(v) {
    const g = S.game; const it = g && !g.lock && g.items[g.idx]; if (!it || it.type !== 'tale') return; const o = it.opts.find((x) => x.key === v); if (!o) return;
    it.back = [...(it.back || []), [it.opts, it.prompt]]; it.ch.push(o); const who = D.TALE.find((x) => x[0] === it.ch[0].key); const say = [GT(o.label)];
    if (it.ch.length === taleLen(it)) { it.prompt = 'Tani tregoje ti!'; it.open = it.lvl < 3; it.target = taleText(it); (g.used = g.used || []).push(it.ch[1].key); }
    else if (it.ch.length === 1) { const fresh = who[2].filter((x) => !(g.used || []).includes(x[0])); it.opts = pickN(fresh.length >= 3 ? fresh : who[2], 3).map((x) => ({ key: x[0], label: x[1] })); it.prompt = 'Çka po bën?'; }
    else { it.opts = shuffle(who[2].find((x) => x[0] === v)[2].split(' ')).map((k) => ({ key: D.TALE_PL[k][0], label: D.TALE_PL[k][1] })); it.prompt = 'Ku?'; }
    fx('tap'); render();
    if (it.ch.length === taleLen(it)) { if (it.open) sayTale(it); else speak(it.prompt); } else if (!(S.child && S.child.sound_on === false)) VOICE.sayAll([...say, GT(it.prompt)].filter((t) => VOICE.source(t)));
  },
  taleBack() { const g = S.game; const it = g && !g.lock && g.items[g.idx]; if (!it || !it.back || !it.back.length) return; [it.opts, it.prompt] = it.back.pop(); it.ch.pop(); render(); sayPrompt(); },
  taleOpen() { const g = S.game; const it = g && g.items[g.idx]; if (!it) return; it.open = true; render(); if (!sayTale(it)) fx('tap'); },
  shopWord(v) { if (!speak(v)) fx('tap'); },
  shopGo() { const g = S.game; const it = g && !g.lock && g.items[g.idx]; if (!it) return; it.phase = 'shop'; it.prompt = 'Vëri në shportë gjërat nga lista!'; render(); speak(it.prompt); },
  shopList() { const g = S.game; const it = g && !g.lock && g.items[g.idx]; if (!it) return; it.phase = 'list'; it.heard = true; it.prompt = 'Dëgjo çka duhet të blesh!'; g.fb = ''; render(); sayShop(it); }, // kthimi te lista llogaritet ndihmë
  shopPut(v) {
    const g = S.game; const it = g && !g.lock && g.items[g.idx]; if (!it || it.type !== 'shop') return;
    if (it.basket.includes(v)) it.basket = it.basket.filter((x) => x !== v); else if (it.basket.length < it.list.length) it.basket.push(v); else { fx('try'); return; }
    g.fb = ''; render(); if (!it.basket.includes(v) || !speak(it.shelf.find((x) => x[0] === v)[1])) fx('tap');
  },
  shopPay() {
    const g = S.game; const it = g && !g.lock && g.items[g.idx]; if (!it || it.type !== 'shop') return;
    it.target = it.list.map((x) => GT(x[1])).join(', ');
    if ([...it.basket].sort().join('') === it.ans) { if (g.attempt === 0) record(true, it.heard ? 1 : 0); g.hint = null; g.fb = 'ok'; fx('ok'); speak('Bravo!'); nextItem(1400); return; }
    if (g.attempt === 0) record(false, 2);
    g.attempt++; it.basket = it.basket.filter((e) => it.list.some((x) => x[0] === e)); g.hint = 'miss'; g.fb = 'try'; fx('try'); speak('Provo përsëri'); render();
  },
  artPick(v) { const g = S.game; const it = g && g.items[g.idx]; if (!it || it.type !== 'paint' || !HPH_ART.ART[v]) return; it.art = v; it.prompt = 'Ngjyrose me gisht!'; render(); window.scrollTo(0, 0); sayPrompt(); },
  artCol(v) { const g = S.game; if (!g || g.lock) return; g.items[g.idx].sel = v; if (g.hint === 'col') g.hint = null; fx('tap'); render(); },
  artObj(v) {
    const g = S.game; if (!g || g.lock) return; const it = g.items[g.idx];
    if (!it.sel) { g.hint = 'col'; fx('tap'); speak('Së pari zgjidh një ngjyrë'); render(); return; }
    if (v + '|' + it.sel === it.ans) { if (g.attempt === 0) record(true, 0); it.done = true; g.hint = null; g.fb = 'ok'; fx('ok'); speak('Bravo!'); nextItem(1500); return; }
    if (g.attempt === 0) record(false, 2);
    g.attempt++; g.fb = 'try'; g.hint = 'ans'; it.sel = null; fx('try'); speak('Provo përsëri'); render();
  },
  pairCard(v) {
    const g = S.game; if (!g || g.lock) return; const it = g.items[g.idx]; const c = it.cards[Number(v)]; if (it.type !== 'pairs' || !c || c.st) return;
    const prev = it.cards.find((x) => x.st === 'open'); c.st = 'open'; fx('tap');
    if (!prev) { render(); return; }
    if (prev.e === c.e) { prev.st = c.st = 'ok'; if (it.cards.every((x) => x.st === 'ok')) { record(true, it.miss > it.cards.length ? 1 : 0); g.fb = 'ok'; fx('ok'); speak('Bravo!'); nextItem(1500); } else { fx('ok'); render(); } return; }
    it.miss++; g.lock = true; render(); setTimeout(() => { if (S.game !== g) return; prev.st = c.st = ''; g.lock = false; render(); }, 1100);
  },
  xoCell(v) {
    const g = S.game; if (!g || g.lock) return; const it = g.items[g.idx]; if (it.type !== 'xo' || it.cells[Number(v)] || xoWin(it.cells)) return;
    it.cells[Number(v)] = it.turn; it.turn = it.turn === 'a' ? 'b' : 'a'; fx('tap');
    if (xoWin(it.cells) || it.cells.every(Boolean)) { record(true, 0); g.fb = 'ok'; fx('ok'); speak('Bravo!'); nextItem(2200); } else render();
  },
  gonogo() { onGoNoGo(true); },
  order(v) { onOrder(v); },
  reveal() { const g = S.game; if (!g || g.lock) return; const it = g.items[g.idx]; if (it.type !== 'reveal' || it.open) return; it.open = true; record(true, 0); fx('ok'); speak(it.name); nextItem(2200); },
  async ear() {
    const g = S.game; if (!g || g.lock) return; const it = g.items[g.idx];
    g.ear = 'on'; render();
    let heard = false;
    try { heard = await VOICE.listen((lv) => { const el = document.getElementById('earlvl'); if (el) el.style.width = Math.round(lv * 100) + '%'; }); }
    catch (e) { g.ear = null; render(); toast('Mikrofoni nuk u hap. Lejojeni mikrofonin te cilësimet e shfletuesit.'); return; }
    if (S.game !== g || g.items[g.idx] !== it || g.ear !== 'on') return;
    if (heard) { it.voiced = true; g.ear = 'ok'; fx('win'); render(); setTimeout(() => speak('Bravo!'), 500); }
    else { it.voiced = it.voiced || false; g.ear = 'quiet'; render(); } // numërohet vetëm kur mikrofoni u provua vërtet
  },
  earStop() { VOICE.stopListen(); const g = S.game; if (g) { g.ear = null; render(); } },
  vidPlay() { const g = S.game; if (g) mountVid(g.items[g.idx], true); },
  async vidRec() {
    const g = S.game; if (!g || g.lock) return; const it = g.items[g.idx]; VOICE.stopListen(); VOICE.stop(); g.ear = null;
    g.vrec = true; render();
    try { await VOICE.startVid(vidKeyOf(it), document.getElementById('vprev')); VOICE.onVidAuto = () => A.vidStop(); }
    catch (e) { g.vrec = false; render(); toast('Kamera nuk u hap. Lejojeni kamerën dhe mikrofonin te cilësimet e shfletuesit.'); }
  },
  async vidStop() {
    const g = S.game; if (!g || !g.vrec) return; const it = g.items[g.idx]; g.vrec = false; VOICE.onVidAuto = null;
    toast('Po ruhet videoja…'); render();
    try { await VOICE.stopVid(); const el = document.getElementById('pvid'); if (el) delete el.dataset.k; render(); toast('Videoja u ruajt. Fëmija e sheh tani këtu.'); mountVid(it, true); }
    catch (e) { render(); toast(e && e.message && !/row-level|policy/i.test(e.message) ? e.message : errText(e)); }
  },
  async vidCancel() { const g = S.game; if (g) { g.vrec = false; VOICE.onVidAuto = null; await VOICE.cancelVid(); render(); } },
  async vidDelAll() {
    if (!await ask('Të fshihen të gjitha videot tuaja për këtë fëmijë?', 'Fshi videot')) return;
    try { for (const k of [...VOICE.vids]) await VOICE.delVid(k); toast('Videot u fshinë.'); } catch (e) { toast(errText(e)); } render();
  },
  score(v) { const g = S.game; if (!g || g.lock) return; VOICE.stopListen(); if (g.vrec) return; const p = Number(v); record(p < 3, p); g.fb = g.mode === 'test' ? 'n' : (p === 0 ? 'ok' : ''); if (p === 0 && g.mode !== 'test') fx('ok'); nextItem(500); },
  aac(v) { const m = /^k(\d+)-(\d+)$/.exec(v); const x = m ? D.AAC_CATS[Number(m[1])].items[Number(m[2])] : D.AAC[Number(String(v).replace('c', ''))]; if (!x) return; S.aac = x.f ? [x.t] : [...S.aac, x.t].slice(-6); render(); if (!speak(x.t)) fx('tap'); },
  coachNext(v) { S.coachN = Number(v) || 0; render(); },
  aacCat(v) { S.aacCat = Number(v) || 0; render(); },
  async aacSay() { if (!S.aac.length) return; if ((S.child && S.child.sound_on === false) || !VOICE.hasVoice()) { toast('Ende pa zë. Prindi mund ta regjistrojë te Profili → Zëri në lojëra.'); return; } for (const w of S.aac) { await VOICE.say(GT(w)); await new Promise((r) => setTimeout(r, 150)); } },
  aacClear() { S.aac = []; render(); },
  async reward(v) {
    S.kid.picked = v; render();
    const { data } = await sb.from('tokens').select('id').eq('child_id', S.childId).is('redeemed_at', null).order('earned_at').limit(5);
    const ids = (data || []).map((x) => x.id);
    if (ids.length) { const { error } = await sb.from('tokens').update({ redeemed_at: new Date().toISOString(), reward: v }).in('id', ids); if (error) toast(errText(error)); }
    S.tokens = Math.max(0, S.tokens - 5); setTimeout(() => { if (S.kid.screen === 'shperblime') { S.kid.picked = null; render(); } }, 6000);
  },
  startTest() { startGame(null, 'test'); },
  logoForm() { S.view = 'logoform'; render(); },
  pyetesori() { S.qDraft = {}; S.qNotes = ''; S.view = 'pyetesori'; render(); window.scrollTo(0, 0); },
  qAns(v) { const [id, k] = v.split('|'); const n = document.getElementById('qnotes'); if (n) S.qNotes = n.value; S.qDraft[id] = S.qDraft[id] === k ? undefined : k; if (!S.qDraft[id]) delete S.qDraft[id]; const y = window.scrollY; render(); window.scrollTo(0, y); },
  qBack() { if (S.adminChild) { S.view = 'adminChild'; render(); return; } S.view = 'parent'; S.tab = 'ecuria'; render(); },
  qOpen(v) { S.quest = S.quests.find((x) => x.id === v); if (S.quest) { S.view = 'pyetesoriR'; render(); window.scrollTo(0, 0); } },
  async qSave() {
    const n = document.getElementById('qnotes'); const row = { id: uuid(), child_id: S.childId, band: bandOf(), answers: { ...S.qDraft }, notes: (n ? n.value : S.qNotes || '').trim() || null };
    const { error } = await sb.from('questionnaires').insert(row); if (error) { toast(errText(error)); return; }
    S.quest = { ...row, created_at: new Date().toISOString() }; S.quests.unshift(S.quest); S.view = 'pyetesoriR'; render(); window.scrollTo(0, 0);
  },
  logoBack() { S.view = 'parent'; render(); },
  openReport(id) { const r = S.reports.find((x) => x.id === id); if (r) { S.report = r; S.view = 'report'; render(); window.scrollTo(0, 0); } },
  async closeReport() { if (S.adminChild) { S.view = 'adminChild'; render(); return; } if (S.demo) { S.view = 'demo'; render(); return; } S.view = 'parent'; render(); await flush(); await loadChild(); },
  print() { window.print(); },
  async week(v) { S.week = addDays(S.week, Number(v)); await loadChild(); },
  async mark(v) {
    const [task, day] = v.split('|'); const on = S.marks.some((m) => m.task_id === task && m.day === day);
    if (on) { S.marks = S.marks.filter((m) => !(m.task_id === task && m.day === day)); render(); const { error } = await sb.from('task_marks').delete().eq('task_id', task).eq('day', day); if (error) toast(errText(error)); }
    else { S.marks.push({ task_id: task, day }); render(); const { error } = await sb.from('task_marks').insert({ task_id: task, child_id: S.childId, day }); if (error) toast(errText(error)); }
  },
  async delTask(id) { if (!await ask('Ta fshij këtë detyrë?', 'Fshije')) return; const { error } = await sb.from('tasks').delete().eq('id', id); if (error) toast(errText(error)); await loadChild(); },
  copyInvite() { navigator.clipboard?.writeText(S.invite).then(() => toast('Lidhja u kopjua.'), () => toast('Kopjojeni lidhjen me dorë.')); },
  async export() { await exportData(false); },
  async exportCsv() { await exportData(true); },
  async delChild() {
    const ok = await ask(`Kjo fshin përgjithmonë "${S.child.name}" dhe të gjitha lojërat, raportet dhe detyrat e tij. Shkruani emrin për ta konfirmuar.`, 'Fshi përgjithmonë', S.child.name);
    if (!ok) return;
    // fshi edhe regjistrimet zanore të fëmijës (nuk fshihen vetë me rreshtat e databazës)
    const lst = await sb.storage.from('zeri').list(S.childId, { limit: 1000 });
    if (lst.error) { toast('Regjistrimet zanore nuk u fshinë. Provoni përsëri.'); return; }
    if (lst.data.length) { const rm = await sb.storage.from('zeri').remove(lst.data.map((f) => `${S.childId}/${f.name}`)); if (rm.error) { toast('Regjistrimet zanore nuk u fshinë. Provoni përsëri.'); return; } }
    const lv = await sb.storage.from('video').list(S.childId, { limit: 1000 });
    if (!lv.error && lv.data.length) { const rm = await sb.storage.from('video').remove(lv.data.map((f) => `${S.childId}/${f.name}`)); if (rm.error) { toast('Videot nuk u fshinë. Provoni përsëri.'); return; } }
    const { error } = await sb.from('children').delete().eq('id', S.childId);
    if (error) { toast(errText(error)); return; } toast('Fëmija dhe të dhënat e tij u fshinë.'); store.set('hph-child', null); await loadChildren();
  },
  async leave() { if (!await ask('Të hiqeni nga ky fëmijë? Nuk do t\u2019i shihni më të dhënat e tij.', 'Hiqu')) return; const { error } = await sb.from('child_members').delete().eq('child_id', S.childId).eq('user_id', S.user.id); if (error) toast(errText(error)); else await loadChildren(); },
  cancelNew() { S.view = 'parent'; render(); },
  async zeri() { S.view = 'zeri'; render(); await loadFrazat(); render(); },
  zeriBack() { VOICE.stop(); if (VOICE.recording()) VOICE.stopRec().catch(() => {}); S.view = 'parent'; S.tab = 'profili'; render(); },
  zeriTab(v) { S.zeriTab = v; render(); },
  startRoutine() { if (paywall()) return; S.view = 'kid'; S.kid = { screen: 'orari' }; S.game = null; render(); const n = nowItem(); if (n) speak(n.label); },
  shortGame(v) { S.view = 'kid'; S.kid = { screen: 'lojera' }; const items = GEN[v](bandOf() === 'b1' ? 1 : levelOf(v)).slice(0, 5); startGame(v, 'loje', items); },
  orariEdit() { S.edit = S.sched.map((x) => ({ id: x.id, label: x.label, icon: x.icon })); S.view = 'orariEdit'; render(); },
  edMove(v) { readEdit(); const [n, d] = v.split(':').map(Number); const a = S.edit; const t = a[n]; a[n] = a[n + d]; a[n + d] = t; render(); },
  edDel(v) { readEdit(); S.edit.splice(Number(v), 1); render(); },
  edAdd() { readEdit(); S.edit.push({ id: null, label: '', icon: 'sun' }); render(); const el = document.querySelectorAll('[data-ed=label]'); if (el.length) el[el.length - 1].focus(); },
  edCancel() { S.view = 'parent'; render(); },
  async edSave() {
    readEdit(); const list = S.edit.filter((x) => x.label.trim());
    S.busy = true; render();
    try {
      const keep = new Set(list.filter((x) => x.id).map((x) => x.id));
      const gone = S.sched.filter((x) => !keep.has(x.id)).map((x) => x.id);
      // hapat e hequr çaktivizohen, që historia e ditëve të kaluara të mbetet
      if (gone.length) { const { error } = await sb.from('schedule_items').update({ active: false }).in('id', gone); if (error) throw error; }
      for (const [n, x] of list.entries()) {
        const row = { label: x.label.trim(), icon: x.icon, sort: n };
        const { error } = x.id ? await sb.from('schedule_items').update(row).eq('id', x.id) : await sb.from('schedule_items').insert({ ...row, child_id: S.childId });
        if (error) throw error;
      }
      S.busy = false; S.view = 'parent'; S.tab = 'sot'; await loadChild(); toast('Orari u ruajt.');
    } catch (e) { S.busy = false; render(); toast(errText(e)); }
  },
  async revoke(v) {
    const m = S.members.find((x) => x.id === v); if (!m) return;
    if (!await ask(`T’i hiqet qasja ${m.full_name || m.email || 'këtij përdoruesi'}? Nuk do t’i shohë më ecurinë, raportet dhe regjistrimet zanore të ${S.child.name}.`, 'Hiq qasjen')) return;
    const { error } = await sb.from('child_members').delete().eq('child_id', S.childId).eq('user_id', v);
    if (error) { toast(errText(error)); return; }
    toast('Qasja u hoq.'); await loadMembers(); render();
  },
  async zPlay(v) { const t = S.frazat[Number(v)].t; if (!await VOICE.say(t)) toast('Kjo frazë nuk ka ende zë.'); },
  async zRec(v) {
    const t = S.frazat[Number(v)].t;
    if (VOICE.recording() === t) {
      S.zRec = null; render(); try { await VOICE.stopRec(); toast('U ruajt.'); render(); setTimeout(() => A.zNext(true), 300); } catch (e) { toast(errText(e)); render(); }
      return;
    }
    if (VOICE.recording()) { try { await VOICE.stopRec(); } catch (e) {} }
    try { await VOICE.startRec(t); S.zRec = t; render(); } catch (e) { S.zRec = null; toast(/Permission|NotAllowed/i.test(e.name + e.message) ? 'Lejoni mikrofonin te shfletuesi që të regjistroni.' : errText(e)); render(); }
  },
  async zDel(v) { const t = S.frazat[Number(v)].t; try { await VOICE.remove(t); render(); } catch (e) { toast(errText(e)); } },
  async zNext(auto) { const list = zeriList(); const n = list.find((x) => !VOICE.recorded.has(VOICE.key(x.t))); if (!n) { toast(auto === true ? 'Bravo! I regjistruat të gjitha në këtë listë.' : 'Të gjitha janë regjistruar.'); return; } const el = document.getElementById('z' + n.n); if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
};
async function loadFrazat() {
  if (S.frazat && S.frazatLang === gameLang()) return;
  try { const r = await fetch('frazat.json', { cache: 'no-cache' }); const gl = gameLang(); const all = await r.json();
    S.frazat = (gl === 'sq' ? all : all.filter((x) => window.HPH_I18N.has('g-' + gl, x.t)).map((x) => ({ ...x, t: GT(x.t) }))).map((x, n) => ({ ...x, n })); S.frazatLang = gl; } catch (e) { S.frazat = []; toast('Lista e frazave nuk u hap. Provoni përsëri.'); }
}
const ZTABS = [['kryesoret', 'Më të rëndësishmet'], ['udhezime', 'Udhëzimet'], ['fjale', 'Fjalët'], ['lavderime', 'Lavdërime e orari'], ['aac', 'Fol me figura']];
const ZTOP = 50;
// frazat që fëmija i dëgjon më shpesh në lojërat e moshës së tij, sipas renditjes nga tools/frazat.js
function zeriTop() { const bi = Math.max(0, ['b1', 'b2', 'b3', 'b4'].indexOf(bandOf()));
  return (S.frazat || []).filter((x) => x.p && x.p[bi] > 0).sort((a, b) => b.p[bi] - a.p[bi]).slice(0, ZTOP); }
function zeriList() { const t = S.zeriTab || 'kryesoret'; if (t === 'kryesoret') return zeriTop();
  if (t === 'aac') { const by = new Map((S.frazat || []).map((x) => [x.t, x])); return [...new Set([...D.AAC_CATS[0].items, ...D.AAC, ...D.AAC_CATS.slice(1).flatMap((c) => c.items)].map((x) => GT(x.t)))].map((x) => by.get(x)).filter(Boolean); } // e gjithë tabela, me radhën e saj
  return (S.frazat || []).filter((x) => x.g === t || (t === 'lavderime' && x.g === 'orari')); }
function vZeri() {
  const all = S.frazat || []; const recN = all.filter((x) => VOICE.recorded.has(VOICE.key(x.t))).length;
  const head = `<div class="top"><button class="iconbtn" aria-label="Kthehu" data-a="zeriBack">${icon('back')}</button><b class="spacer" style="font-size:19px">Zëri në lojëra</b></div>`;
  if (!S.frazat) return head + '<div class="content"><p class="muted">Po hapet…</p></div>';
  const src = VOICE.ready.size ? 'Ka zë të gatshëm shqip për frazat që nuk i keni regjistruar.' : VOICE.deviceVoice ? `Kjo pajisje ka zë shqip (${esc(VOICE.deviceVoice.name)}). Përdoret kur nuk ka regjistrim.` : 'Kjo pajisje nuk ka zë shqip. Frazat pa regjistrim do të dalin pa zë, vetëm me tinguj.';
  const intro = `<div class="card stack"><p>Regjistroni me zërin tuaj udhëzimet dhe fjalët. Fëmija i dëgjon gjatë lojës, në çdo pajisje ku hyni me këtë llogari.</p>
    ${(() => { const top = zeriTop(); const tn = top.filter((x) => VOICE.recorded.has(VOICE.key(x.t))).length;
      return `<div class="row"><b class="spacer">Më të rëndësishmet për ${esc(bandInfo().n)}</b><b>${tn}/${top.length}</b></div>
      <div class="bar"><i style="width:${top.length ? Math.round(100 * tn / top.length) : 0}%;background:var(--sun)"></i></div>
      <span class="muted small">Këto ${top.length} fraza fëmija i dëgjon më shpesh. Me to zëri juaj del në shumicën e lojërave, brenda rreth 10 minutash.</span>`; })()}
    <span class="muted small"><b>${recN}</b> nga ${all.length} fraza gjithsej · ${src}</span>
    ${VOICE.canRecord() ? '' : '<p class="err">Ky shfletues nuk lejon regjistrim zëri. Provoni Chrome ose Safari të përditësuar.</p>'}
    ${isParent() ? `<button class="btn btn-s" data-a="zNext">Shko te fraza e parë pa zë</button>` : '<p class="muted small">Zërin e regjistron prindi.</p>'}</div>`;
  const tabs = `<div class="tabs2 ztabs" role="tablist">${ZTABS.map(([k, l]) => `<button role="tab" class="${(S.zeriTab || 'kryesoret') === k ? 'on' : ''}" data-a="zeriTab" data-v="${k}">${l}</button>`).join('')}</div>`;
  const rows = zeriList().map((x) => {
    const has = VOICE.recorded.has(VOICE.key(x.t)); const on = S.zRec === x.t;
    return `<div class="zrow ${on ? 'rec' : ''}" id="z${x.n}"><span class="zdot ${has ? 'ok' : ''}" aria-hidden="true"></span><span class="spacer">${esc(x.t)}</span>
      <button class="iconbtn" aria-label="Dëgjo" data-a="zPlay" data-v="${x.n}">${icon('speaker')}</button>
      ${isParent() ? `<button class="zrec ${on ? 'on' : ''}" aria-label="${on ? 'Ndalo dhe ruaje' : 'Regjistro'}" data-a="zRec" data-v="${x.n}">${on ? '■' : '●'}</button>
      ${has && !on ? `<button class="iconbtn" aria-label="Fshi regjistrimin" data-a="zDel" data-v="${x.n}">✕</button>` : ''}` : ''}</div>`;
  }).join('');
  return `${head}<div class="content stack">${intro}${tabs}<p class="muted small">Prekni ● dhe lexoni frazën qartë e ngadalë. Prekni ■ kur të mbaroni (ndalet vetë pas 8 sekondash).</p><div class="card zlist" data-notr>${rows}</div></div>`;
}
async function loadMembers() {
  const { data: mem } = await sb.from('child_members').select('user_id,role').eq('child_id', S.childId);
  const ids = (mem || []).map((m) => m.user_id);
  const { data: prof } = ids.length ? await sb.from('profiles').select('id,full_name,email').in('id', ids) : { data: [] };
  S.members = (mem || []).map((m) => ({ id: m.user_id, role: m.role, ...(prof || []).find((p) => p.id === m.user_id) }));
  if (S.view === 'parent' && S.tab === 'profili') render();
}
async function exportData(csv) {
  toast('Po përgatiten të dhënat…');
  const id = S.childId;
  const t = ['sessions', 'trials', 'schedule_items', 'schedule_log', 'tasks', 'task_marks', 'tokens', 'reports', 'consents'];
  const res = await Promise.all(t.map((x) => sb.from(x).select('*').eq('child_id', id)));
  const err = res.find((r) => r.error); if (err) { toast(errText(err.error)); return; }
  const name = (S.child.name || 'femija').replace(/[^\p{L}\p{N}]+/gu, '-');
  let blob, file;
  if (csv) {
    const rows = res[1].data; const gm = Object.fromEntries(S.games.map((g) => [g.id, g]));
    const head = ['data', 'loja', 'fusha', 'niveli', 'sakte', 'ndihma', 'koha_ms'];
    const help = ['vetë', 'me gojë', 'pjesore', 'e plotë'];
    const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const body = rows.map((r) => [new Date(r.created_at).toLocaleString('sq'), gm[r.game_id]?.name || r.game_id, gm[r.game_id]?.domain_id || '', r.level, r.correct ? 'po' : 'jo', help[r.prompt_level] || '', r.response_ms ?? ''].map(q).join(','));
    blob = new Blob(['\ufeff' + [head.join(','), ...body].join('\n')], { type: 'text/csv;charset=utf-8' }); file = `hap-pas-hapi-${name}-lojerat-${ymd()}.csv`;
  } else {
    const out = { eksportuar_me: new Date().toISOString(), femija: S.child };
    t.forEach((x, n) => { out[x] = res[n].data; });
    blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }); file = `hap-pas-hapi-${name}-${ymd()}.json`;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function readEdit() { document.querySelectorAll('[data-ed]').forEach((el) => { const x = S.edit[Number(el.dataset.n)]; if (x) x[el.dataset.ed] = el.value; }); }
function ask(text, okLabel, mustType) {
  return new Promise((resolve) => {
    const d = document.createElement('dialog');
    text = TR(text); okLabel = TR(okLabel);
    d.innerHTML = `<form method="dialog" class="stack"><p style="font-weight:800" data-notr>${esc(text)}</p>${mustType ? '<input type="text" name="t" aria-label="Konfirmimi" autocomplete="off">' : ''}<div class="row"><button value="no" class="btn btn-g" style="flex:1">${TR('Anulo')}</button><button value="ok" class="btn btn-d" style="flex:1">${esc(okLabel)}</button></div></form>`;
    document.body.appendChild(d);
    d.addEventListener('close', () => { const ok = d.returnValue === 'ok' && (!mustType || d.querySelector('[name=t]').value.trim() === mustType.trim()); if (d.returnValue === 'ok' && !ok) toast('Teksti nuk përputhet. Asgjë nuk u fshi.'); d.remove(); resolve(ok); });
    d.showModal();
  });
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-a]'); if (!el || el.disabled) return;
  const fn = A[el.dataset.a]; if (fn) { e.preventDefault(); fn(el.dataset.v, el, e); }
});
document.addEventListener('change', async (e) => {
  const t = e.target;
  if (t.matches('.pill input')) t.closest('.pill').classList.toggle('on', t.checked);
  if (t.dataset.ed === 'icon') { readEdit(); render(); return; }
  if (t.dataset.ch === 'abShtet') { A.abShtet(t.value); return; }
  if (t.dataset.ch === 'adminRole') { sb.rpc('admin_set_role', { p_user: t.dataset.id, p_role: t.value }).then(({ error }) => { toast(error ? errText(error) : 'Roli u ndryshua.'); loadAdmin(); }); return; }
  if (t.dataset.ch === 'child') {
    if (t.value === '__new') { S.view = 'newchild'; S.authErr = ''; render(); return; }
    S.childId = t.value; S.tab = 'sot'; await loadChild();
  }
});
// porta e prindit: mbaje shtypur 3 sekonda
let gateT = null;
document.addEventListener('pointerdown', (e) => {
  const g = e.target.closest('[data-gate]'); if (!g) return;
  g.classList.add('hold');
  gateT = setTimeout(() => { S.view = 'parent'; S.tab = 'sot'; S.game = null; render(); loadChild(); }, 3000);
});
['pointerup', 'pointerleave', 'pointercancel'].forEach((x) => document.addEventListener(x, () => { clearTimeout(gateT); document.querySelectorAll('.gate.hold').forEach((g) => g.classList.remove('hold')); }, true));

document.addEventListener('submit', async (e) => {
  const f = e.target.closest('form[data-f]'); if (!f) return;
  e.preventDefault();
  const fd = new FormData(f); const k = f.dataset.f;
  const busy = (b) => { S.busy = b; const btn = f.querySelector('button:not([type=button])'); if (btn) btn.disabled = b; };
  const fail = (m) => { m = TR(m); busy(false); let p = f.querySelector('.err'); if (!p) { p = document.createElement('p'); p.className = 'err'; p.setAttribute('role', 'alert'); const btn = f.querySelector('button:not([type=button])'); btn ? btn.before(p) : f.append(p); } p.textContent = m; };
  S.authErr = '';
  if (S.authMsg && document.getElementById('authmsg')) { S.authMsg = ''; document.getElementById('authmsg').remove(); }  // mesazhi i vjetër të mos rrijë pranë gabimit të ri
  try {
    if (k === 'login' || k === 'signup' || k === 'reset') {
      const email = String(fd.get('email') || '').trim(), password = String(fd.get('password') || '');
      if (!/^\S+@\S+\.\S+$/.test(email)) return fail('Shkruani një email të vlefshëm.');
      if (k !== 'reset' && password.length < 8) return fail('Fjalëkalimi duhet të ketë të paktën 8 shenja.');
      busy(true);
      const redirectTo = location.origin + location.pathname;
      if (k === 'login') {
        const { data, error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error; busy(false); await afterLogin(data.session); return;
      }
      if (k === 'signup') {
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: redirectTo, data: { full_name: String(fd.get('name') || '').trim(), role: fd.get('role') } } });
        if (error) throw error; busy(false);
        if (data.session) { await afterLogin(data.session); return; }
        S.authTab = 'login'; S.authMsg = 'Nëse ky email është i ri, ju dërguam lidhjen për ta konfirmuar llogarinë. Nëse keni pasur llogari më parë, fjalëkalimi nuk ndryshoi: hyni me të vjetrin ose shtypni «Kam harruar fjalëkalimin».'; render(); return;
      }
      const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo }); if (error) throw error;
      busy(false); S.authTab = 'login'; S.authMsg = 'Nëse ky email ka llogari, ju dërguam lidhjen për fjalëkalim të ri. Hapni email-in më të fundit; lidhjet e vjetra nuk vlejnë më.'; render(); return;
    }
    if (k === 'newpass') {
      const password = String(fd.get('password') || ''); if (password.length < 8) return fail('Të paktën 8 shenja.');
      const { data, error } = await sb.auth.updateUser({ password }); if (error) throw error;
      S.recover = false; toast('Fjalëkalimi u ndryshua.'); const { data: s } = await sb.auth.getSession(); await afterLogin(s.session || { user: data.user }); return;
    }
    if (k === 'childNew' || k === 'childEdit') {
      const name = String(fd.get('name') || '').trim(); if (!name) return fail('Shkruani emrin e fëmijës.');
      const row = { name, birth_date: fd.get('birth') || null, track: fd.get('track') || null, communication: fd.getAll('comm'), likes: fd.getAll('likes'), motivators: fd.getAll('motiv') };
      busy(true);
      if (k === 'childNew') {
        if (!fd.get('consent')) return fail('Pa pëlqimin nuk mund t\u2019i ruajmë të dhënat e fëmijës.');
        const id = uuid();
        const { error } = await sb.from('children').insert({ id, ...row }); if (error) throw error;
        const r2 = await sb.from('consents').insert({ child_id: id, version: C.consentVersion }); if (r2.error) throw r2.error;
        const r3 = await sb.from('schedule_items').insert(D.DEFAULT_SCHEDULE.map(([label, ic], n) => ({ child_id: id, label, icon: ic, sort: n }))); if (r3.error) throw r3.error;
        busy(false); S.tab = 'sot'; S.view = 'parent'; await loadChildren(id); toast('Profili u ruajt.'); return;
      }
      row.sound_on = !!fd.get('sound'); row.animations_on = !!fd.get('anim');
      const { error } = await sb.from('children').update(row).eq('id', S.childId); if (error) throw error;
      busy(false); toast('Ndryshimet u ruajtën.'); await loadChildren(S.childId); return;
    }
    if (k === 'consent') {
      const { error } = await sb.from('consents').insert({ child_id: S.childId, version: C.consentVersion }); if (error) throw error;
      S.hasConsent = true; S.view = 'parent'; render(); return;
    }
    if (k === 'logo') {
      const per = fd.get('per'); let from, to = ymd();
      if (per === 'x') { from = String(fd.get('from') || ''); to = String(fd.get('to') || ''); if (!from || !to || from > to) return fail('Zgjidhni datat: "Nga" duhet të jetë para "Deri".'); }
      else from = addDays(to, 1 - Number(per));
      busy(true); await flush();
      const summary = await buildLogo(from, to, String(fd.get('notes') || '').trim(), String(fd.get('qs') || '').trim());
      const rep = { id: uuid(), child_id: S.childId, period_start: from, period_end: to, summary };
      const { error } = await sb.from('reports').insert(rep); busy(false); if (error) throw error;
      S.report = { ...rep, created_at: new Date().toISOString() }; S.reports.unshift(S.report); S.view = 'report'; render(); return;
    }
    if (k === 'task') {
      const game = fd.get('game') || null; const g = S.games.find((x) => x.id === game);
      const title = String(fd.get('title') || '').trim() || (g ? g.name : '');
      if (!title) return fail('Shkruani titullin ose zgjidhni një lojë.');
      busy(true);
      const { error } = await sb.from('tasks').insert({ child_id: S.childId, game_id: game, title, frequency: String(fd.get('freq') || '').trim() || null, week_start: S.week });
      busy(false); if (error) throw error; await loadChild(); toast('Detyra u shtua.'); return;
    }
    if (k === 'region') {
      const v = String(fd.get('region') || ''); const isK = D.RAJONET.some(([, l]) => l.includes(v));
      const set = v ? { region: isK ? v : null, country: isK ? 'Kosovë' : v, region_src: 'dore' } : { region: null, country: tzCountry(), region_src: 'zona' }; busy(true);
      const { error } = await sb.from('profiles').update(set).eq('id', S.user.id);
      if (error) return fail(errText(error));
      S.profile = { ...S.profile, ...set }; busy(false); toast('U ruajt.'); render(); return;
    }
    if (k === 'goal') {
      const title = String(fd.get('title') || '').trim(); if (title.length < 3) return fail('Shkruani synimin.');
      const [game_id, mode] = String(fd.get('game') || '|').split('|');
      const target_pct = Math.min(100, Math.max(50, Number(fd.get('target')) || 80));
      busy(true);
      const { data, error } = await sb.from('goals').insert({ child_id: S.childId, title, game_id: game_id || null, mode: mode || null, target_pct, status: 'aktiv', due_date: fd.get('due') || null }).select().single();
      if (error) return fail(errText(error));
      S.goals = [...(S.goals || []), data]; busy(false); S.view = 'parent'; S.tab = 'ecuria'; await loadGoalTrials(); render(); toast('Synimi u ruajt.'); return;
    }
    if (k === 'invite') {
      const email = String(fd.get('email') || '').trim(); if (!/^\S+@\S+\.\S+$/.test(email)) return fail('Shkruani një email të vlefshëm.');
      busy(true);
      const { data, error } = await sb.from('invitations').insert({ child_id: S.childId, email, role: fd.get('role') }).select('token').single();
      busy(false); if (error) throw error;
      S.invite = `${location.origin}${location.pathname}?ftesa=${data.token}`; render(); return;
    }
  } catch (err) {
    fail(errText(err));
  }
});

noRepeats();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
if (location.hostname === 'localhost') window.__hph = { S, render, loadGoalTrials, startGame, GEN, modesOf, buildLogo, libItems }; // vetëm për provat lokale
boot();
}

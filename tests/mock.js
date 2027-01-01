try { if (!localStorage.getItem('hph-lang')) localStorage.setItem('hph-lang', 'sq'); } catch (e) {}
// Klient i simuluar i Supabase për provë në shfletues (pa internet).
(function () {
  window.__store = {};
  const db = window.__db = { questionnaires: [], profiles: [], children: [], child_members: [], consents: [], domains: [], games: [], sessions: [], trials: [], schedule_items: [], schedule_log: [], tasks: [], task_marks: [], tokens: [], reports: [], invitations: [], support_grants: [], goals: [], domain_progress: [], skill_progress: [] };
  const doms = [['imitimi','Imitimi'],['kuptimi','Të kuptuarit'],['konceptet','Konceptet'],['kategorite','Kategoritë dhe radha'],['folurit','Të folurit'],['artikulimi','Artikulimi'],['emocionet','Emocionet'],['aac','Komunikimi me figura'],['ekzekutive','Vëmendja dhe vetëkontrolli'],['fonologjia','Tingujt e fjalëve'],['vemendja','Vëmendja e përbashkët'],['kujtesa','Kujtesa dhe dëgjimi'],['motorika','Motorika fine'],['tregimi','Tregimi'],['gramatika','Gramatika'],['leximi','Shkronjat dhe leximi'],['fjalori','Fjalori'],['vetekujdesi','Vetëkujdesi']];
  db.domains = doms.map(([id, name], i) => ({ id, name, sort: i + 1 }));
  const g = [['bej-si-une','imitimi','Bëj si unë',1],['imitim-objekte','imitimi','Imitimi me objekte',1],['zerat-kafsheve','imitimi','Zërat e kafshëve',1],['me-trego','kuptimi','Më trego',0],['foljet','kuptimi','Foljet',0],['udhezimet','kuptimi','Udhëzime me 1–2 hapa',0],['pjeset-trupit','kuptimi','Pjesët e trupit',0],['madh-vogel','konceptet','I madh / i vogël, brenda / jashtë',0],['ngjyrat-format','konceptet','Ngjyrat dhe format',0],['pak-shume','konceptet','Pak / shumë',0],['loja-motit','kategorite','Loja e motit',0],['cka-nuk-shkon','kategorite','Çka nuk shkon?',0],['radhit-hapat','kategorite','Radhit hapat',0],['foto-absurde','kategorite','Çka nuk shkon në foto?',1],['emerto','folurit','Emërto',1],['ploteso-fjaline','folurit','Plotëso fjalinë',1],['pyetjet-ku-kush-cka','folurit','Pyetjet KU / KUSH / ÇKA',1],['ciftet-fjaleve','artikulimi','Çiftet e fjalëve',0],['tingulli-javes','artikulimi','Tingulli i javës',1],['si-ndihet','emocionet','Si ndihet?',0],['tabela-ime','aac','Tabela ime',0],['kerko-me-figure','aac','Kërko me figurë',1],['rendit-dy-here','ekzekutive','Rendit dy herë',0],['bej-te-kunderten','ekzekutive','Bëj të kundërtën',1],['prit-sinjalin','ekzekutive','Prit sinjalin',0],['rrokjet','fonologjia','Duartrokit rrokjet',0],['rimat','fonologjia','Cila rimon?',0],['tingulli-pare','fonologjia','Me çka fillon?',0],['ku-po-shikon','vemendja','Ku po tregon?',0],['tregoja-mamit','vemendja','Tregoja prindit',1],['perserit','kujtesa','Përsërit pas meje',1],['cfare-u-zhduk','kujtesa','Çfarë u zhduk?',0],['dyqani','kujtesa','Dyqani',0],['fjalet-para','folurit','Fjalët e para',1],['tregimi-im','tregimi','Tregimi im',1],['degjo-zerin','kujtesa','Dëgjo zërin',0],['ndiq-vijen','motorika','Ndiq vijën',0],['vendose-ne-kuti','motorika','Vendose në kuti',0],['flluskat','motorika','Plas flluskat',0],['ngjyros','motorika','Ngjyros',0],['degjo-ngjyros','kuptimi','Dëgjo dhe ngjyros',0],['trego-historine','tregimi','Trego historinë',1],['prek-e-shiko','vemendja','Prek dhe shiko',0],['nje-shume','gramatika','Një apo shumë?',0],['tingulli-fundit','fonologjia','Me çka mbaron?',0],['bashko-tingujt','fonologjia','Bashko tingujt',0],['shkronja-e-pare','leximi','Shkronja e parë',0],['cfare-eshte','kuptimi','Çfarë është?',0],['kupto-tregimin','tregimi','Kupto tregimin',0],['shprehjet','folurit','Shprehjet',0],['p-objektet','fjalori','Objektet dhe ushqimet',0],['p-veprimet','fjalori','Veprimet',0],['p-ngjyrat','konceptet','Ngjyrat',0],['p-konceptet','konceptet','Konceptet',0],['p-emocionet','emocionet','Emocionet',0],['p-kategorite','kategorite','Kategoritë',0],['p-dhomat','kategorite','Dhomat e shtëpisë',0],['p-profesionet','fjalori','Profesionet',0],['l-imitimi','imitimi','Imitimi motorik',0],['l-imitimi-obj','imitimi','Imitimi me objekte',0],['l-instruksionet','kuptimi','Instruksionet me 2 hapa',0],['l-vemendja','vemendja','Vëmendja dhe pritja',0],['l-imitimi-verbal','folurit','Imitimi i zërave',0],['l-trupi','kuptimi','Pjesët e trupit',0],['l-funksioni','kategorite','Të menduarit logjik',0],['l-bashke','kategorite','Çka shkon bashkë?',0],['l-konceptet2','konceptet','Konceptet dhe orientimi',0],['l-pojo','konceptet','Po / Jo dhe «Nuk e di»',0],['l-klasifiko','kategorite','Klasifikimi',0],['l-gabim','kategorite','Çka ka gabim?',0],['l-lojerat','vemendja','Lojërat me radhë',0],['l-nuk-shkon','kategorite','Cili nuk shkon?',0],['l-thuaj','kategorite','Thuaj diçka që…',0],['l-vendet','fjalori','Vendet',0],['l-pyetjet','kuptimi','Pyetjet KUSH? KU? ÇKA?',0],['l-rreth-meje','folurit','Rreth meje',0],['l-tregimet','tregimi','Tregimet në figura',0],['l-aktivitetet','tregimi','Aktivitetet hap pas hapi',0],['l-pershkruaj','folurit','Përshkruaj dhe lidh',0],['l-peremrat','gramatika','Përemrat',0],['l-kerkesat','kuptimi','Kërkesat dhe mesazhet',0],['l-vizuale','kategorite','Aftësitë vizuale',0],['l-motorika-fine','motorika','Motorika fine (seanca)',0],['l-motorika-globale','motorika','Motorika globale (seanca)',0],['l-vetekujdesi','vetekujdesi','Vetëkujdesi (seanca)',0]];
  db.games = g.map(([id, domain_id, name, ps]) => ({ id, domain_id, name, parent_scored: !!ps, active: true }));
  const uid = 'u-1';
  let session = null;
  window.__db = db; window.__log = [];
  function q(t) {
    let rng = null, rows = null, filters = [], op = 'select', payload = null, opts = {}, ord = null, lim = null, single = 0;
    const api = {
      select(_c, o) { if (op === 'select') op = 'select'; opts = o || {}; return api; },
      insert(p) { op = 'insert'; payload = Array.isArray(p) ? p : [p]; return api; },
      update(p) { op = 'update'; payload = p; return api; },
      delete() { op = 'delete'; return api; },
      eq(c, v) { filters.push((r) => r[c] === v); return api; },
      is(c, v) { filters.push((r) => (r[c] ?? null) === v); return api; },
      like(c, v) { const re = new RegExp('^' + v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*') + '$'); filters.push((r) => re.test(String(r[c] ?? ''))); return api; },
      gt(c, v) { filters.push((r) => r[c] > v); return api; },
      gte(c, v) { filters.push((r) => r[c] >= v); return api; },
      lt(c, v) { filters.push((r) => r[c] < v); return api; },
      lte(c, v) { filters.push((r) => r[c] <= v); return api; },
      range(a, b) { rng = [a, b]; return api; },
      in(c, v) { filters.push((r) => v.includes(r[c])); return api; },
      order(c, o) { ord = [c, o && o.ascending === false]; return api; },
      limit(n) { lim = n; return api; },
      maybeSingle() { single = 1; return api; },
      single() { single = 2; return api; },
      then(res, rej) { return Promise.resolve(run()).then(res, rej); }
    };
    function run() {
      window.__log.push(op + ' ' + t);
      const T = db[t];
      if (op === 'insert') {
        payload.forEach((r) => {
          const row = { id: r.id || 'id-' + Math.random().toString(36).slice(2), created_at: new Date().toISOString(), earned_at: new Date().toISOString(), started_at: new Date().toISOString(), token: 'tok-123', ...(t === 'schedule_items' ? { active: true } : {}), ...r };
          T.push(row);
          if (t === 'children') db.child_members.push({ child_id: row.id, user_id: uid, role: 'parent' });
          if (t === 'trials') { const sp = db.skill_progress.find((x) => x.game_id === row.game_id); if (!sp) db.skill_progress.push({ child_id: row.child_id, game_id: row.game_id, recent_pct: 60, mastered: false }); }
        });
        return { data: single ? payload[0] && T[T.length - 1] : null, error: null };
      }
      let out = T.filter((r) => filters.every((f) => f(r)));
      if (op === 'update') { out.forEach((r) => Object.assign(r, payload)); return { data: null, error: null }; }
      if (op === 'delete') { db[t] = T.filter((r) => !out.includes(r)); return { data: null, error: null }; }
      if (ord) out = out.slice().sort((a, b) => (a[ord[0]] > b[ord[0]] ? 1 : -1) * (ord[1] ? -1 : 1));
      if (lim) out = out.slice(0, lim);
      if (rng) out = out.slice(rng[0], rng[1] + 1);
      if (opts.head) return { data: null, count: out.length, error: null };
      if (single) return { data: out[0] || null, error: null };
      return { data: out, error: null };
    }
    return api;
  }
  window.supabase = {
    createClient() {
      const listeners = [];
      return {
        from: q,
        rpc: async (fn) => fn === 'admin_overview' ? { data: { users: 3, parents: 2, therapists: 1, admins: 1, unconfirmed: 0, children: 2, children_with_therapist: 1, new_users_7d: 2, new_users_30d: 3, active_children_7d: 1, active_children_30d: 2, sessions_7d: 5, sessions_30d: 9, trials_total: 120, trials_30d: 120, tests_total: 1, reports_total: 2, questionnaires_total: 1, voice_clips: 4, top_games_30d: [{ name: 'Ngjyrat', n: 40, solo: 72 }, { name: 'Më trego', n: 30, solo: 80 }], weekly: [{ w: '2026-11-02', users: 0, sessions: 0 }, { w: '2026-12-07', users: 1, sessions: 3 }, { w: '2026-12-14', users: 2, sessions: 6 }] }, error: null }
          : fn === 'admin_users' ? { data: [{ id: 'a1', email: 'admin@x.test', full_name: 'Admin', role: 'admin', created_at: '2026-12-19T18:00:00Z', confirmed: true, children: 0 }, { id: 'p1', email: 'prind@x.test', full_name: 'Prind Test', role: 'parent', created_at: '2026-12-18T18:00:00Z', confirmed: true, children: 1, last_activity: '2026-12-19T10:00:00Z' }, { id: 't1', email: 'logo@x.test', full_name: 'Logopede', role: 'therapist', created_at: '2026-12-18T19:00:00Z', confirmed: false, children: 1 }], error: null }
          : fn === 'admin_people' ? { data: [{ id: 'a1', email: 'admin@x.test', full_name: 'Admin', role: 'admin', created_at: '2026-12-19T18:00:00Z', confirmed: true, children: 0, kids: [] },
              { id: 'p1', email: 'prind@x.test', full_name: 'Prind Test', role: 'parent', created_at: new Date(Date.now() - 2 * 864e5).toISOString(), last_sign_in_at: '2026-12-22T18:05:00Z', confirmed: true, children: 1, last_activity: '2026-12-19T10:00:00Z', country: 'Kosovë', region: 'Prizren', ui_lang: 'sq', sub_status: 'trialing', trial_ends_at: new Date(Date.now() + 3 * 864e5).toISOString(), sessions: 9, sessions_30d: 9, days: 5, trials: 120, tests: 1, reports: 2, invites: 1, invites_ok: 1, errors_7d: 0, kids: [{ id: 'c1', role: 'parent', code: 'F-AB12CD' }] },
              { id: 't1', email: 'logo@x.test', full_name: 'Logopede', role: 'therapist', created_at: '2026-10-18T19:00:00Z', confirmed: false, children: 1, kids: [{ id: 'c1', role: 'therapist', code: 'F-AB12CD' }] }], error: null }
          : fn === 'my_access' ? { data: window.__acc || { access: true, sub: { status: 'trialing', trial_ends_at: new Date(Date.now() + 10 * 864e5).toISOString() } }, error: null }
          : fn === 'child_access' ? { data: window.__acc ? window.__acc.access : true, error: null }
          : fn === 'admin_subs' ? { data: { trial: 12, trial_ended: 3, active: 7, past_due: 1, canceled: 2, month: 4, year: 3, ending_7d: 5, by_country: { XK: 4, DE: 3 } }, error: null }
          : fn === 'admin_regions' ? { data: { rajonet: [{ name: 'Prishtinë', parents: 6, therapists: 2, kids: 7, small: false, active: 5, solo: 68 }, { name: 'Prizren', parents: 2, therapists: 0, kids: null, small: true, active: null, solo: null }, { name: 'Jashtë Kosovës', parents: 1, therapists: 0, kids: null, small: true, active: null, solo: null }],
              vendet: [{ name: 'Kosovë', parents: 8, therapists: 2, kids: 9, small: false, active: 6, solo: 66 }, { name: 'Gjermani', parents: 3, therapists: 0, kids: null, small: true }, { name: 'Zvicër', parents: 1, therapists: 0, kids: null, small: true }], burimi: { gps: 6, zona: 5, dore: 1 }, komunat: [{ name: 'Prishtinë', rajoni: 'Prishtinë', parents: 5, therapists: 2, kids: 6, small: false, active: 4, solo: 70 }, { name: 'Mamushë', rajoni: 'Prizren', parents: 1, therapists: 0, kids: null, small: true, active: null, solo: null }, { name: 'Gjermani', rajoni: 'Jashtë Kosovës', parents: 1, therapists: 0, kids: null, small: true, active: null, solo: null }] }, error: null }
          : fn === 'admin_insights' ? { data: { funnel: { signed_up: 10, confirmed: 9, added_child: 7, played: 6, second_week: 4, regular: 2 }, retention: { kids: 6, w1: 4, kids2: 5, w2: 3, kids4: 3, w4: 1 },
              avg_days_per_kid_30d: 6.5, avg_trials_per_session: 11.2, weekday: [{ d: 1, n: 5 }, { d: 3, n: 8 }, { d: 6, n: 12 }, { d: 7, n: 9 }], hours: [{ h: 8, n: 2 }, { h: 17, n: 6 }, { h: 18, n: 9 }, { h: 19, n: 7 }],
              features: { children: 7, played: 6, test: 4, voice: 2, schedule: 3, tasks: 2, goals: 2, quest: 3, logo: 2, therapist: 2, invites: 3, invites_accepted: 2, rewards: 55, grants: 1 },
              domains: [{ name: 'Fjalori', sort: 1, n: 80, kids: 5, solo: 72 }, { name: 'Konceptet', sort: 2, n: 50, kids: 4, solo: 58 }], modes: [{ mode: 'r', n: 90, solo: 78 }, { mode: 'e', n: 40, solo: 45 }, { mode: 'g', n: 20, solo: 60 }],
              progress: { kids: 3, first: 48, last: 66, better: 2 }, help_levels: [{ p: 0, n: 70 }, { p: 1, n: 20 }, { p: 2, n: 8 }, { p: 3, n: 2 }], roles: {} }, error: null }
          : fn === 'admin_stats' ? { data: { db_bytes: 13014707, storage_bytes: 4200000, avg_session_min_30d: 7.4, goals: { total: 3, active: 2, achieved: 1 }, grants_active: 1,
              bands: [{ band: '1½–3 vjeç', children: 1, active_30d: 1, solo: 55 }, { band: '3–5 vjeç', children: 1, active_30d: 1, solo: 71 }],
              hard_games_30d: [{ name: 'Rimat', n: 44, kids: 2, solo: 31 }], weekly_active: [{ w: '2026-11-30', children: 0 }, { w: '2026-12-07', children: 1 }, { w: '2026-12-14', children: 2 }],
              monthly: [{ m: '2026-11', new_users: 0, new_children: 0, active_children: 0, sessions: 0, trials: 0, solo: null, logo_reports: 0 }, { m: '2026-12', new_users: 3, new_children: 2, active_children: 2, sessions: 9, trials: 120, solo: 66, logo_reports: 1 }] }, error: null }
          : fn === 'admin_children' ? { data: [{ id: 'c1', code: 'F-AB12CD', age_months: 41, track: 'standard', has_therapist: true, parent_emails: 'prind@x.test', trials: 120, sessions: 9, solo_pct: 68, last_activity: '2026-12-19T10:00:00Z', grant_until: '2026-12-26T10:00:00Z' }, { id: 'c2', code: 'F-99EE01', age_months: 20, track: 'standard', has_therapist: false, parent_emails: 'tjeter@x.test', trials: 0, sessions: 0, solo_pct: null, last_activity: null, grant_until: null }], error: null }
          : { data: null, error: null },
        storage: { from: () => ({
          async list(dir) { return { data: Object.keys(window.__store).filter((k) => k.startsWith(dir + '/')).map((k) => ({ name: k.split('/')[1] })), error: null }; },
          async upload(id, blob) { window.__store[id] = blob; return { data: {}, error: null }; },
          async download(id) { return { data: window.__store[id] || null, error: window.__store[id] ? null : { message: 'not found' } }; },
          async remove(ids) { ids.forEach((i) => delete window.__store[i]); return { data: {}, error: null }; }
        }) },
        auth: {
          onAuthStateChange(fn) { listeners.push(fn); },
          async getSession() {
            // si klienti i vërtetë: lexon lidhjen nga email-i, e pastron adresën dhe njofton pak më vonë
            const h = new URLSearchParams(location.hash.slice(1));
            if (h.get('access_token')) { history.replaceState(null, '', location.pathname); if (h.get('access_token') === 'mire') { session = { user: { id: uid, email: 'prind@prove.test' } }; db.profiles.push({ id: uid, full_name: 'Prind Provë', role: 'parent', email: 'prind@prove.test' }); if (h.get('type') === 'recovery') setTimeout(() => listeners.forEach((f) => f('PASSWORD_RECOVERY', session)), 0); } }
            return { data: { session } };
          },
          async signInWithPassword({ email, password }) { if (password !== 'fjalekalim1') return { data: {}, error: { message: 'Invalid login credentials' } }; session = { user: { id: uid, email } }; db.profiles.push({ id: uid, full_name: 'Prind Provë', role: 'parent', email }); return { data: { session }, error: null }; },
          async signUp() { return { data: { session: null }, error: null }; },
          async resetPasswordForEmail() { return { error: null }; },
          async updateUser(p) { window.__newpass = p.password; return { data: {}, error: null }; },
          async signOut() { session = null; listeners.forEach((f) => f('SIGNED_OUT', null)); }
        }
      };
    }
  };
})();

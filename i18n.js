/* Hap pas Hapi — gjuhët e ndërfaqes.
   Teksti burimor i app-it është shqip. Pas çdo vizatimi, përkthyesi kalon nëpër tekstet e faqes dhe i zëvendëson
   me gjuhën e zgjedhur. Numrat dhe datat ruhen siç janë ({0}, {1}…); emrat e fëmijëve dhe fjalët e lirë mbeten ({s}).
   Pjesët me atributin data-notr (lojërat e fëmijës, fjalët e lojërave) nuk përkthehen: ato ndjekin gjuhën e lojërave. */
(function () {
  const LANGS = [['sq', 'Shqip'], ['en', 'English'], ['de', 'Deutsch']];
  const NUM = /\d+(?:[.,:]\d+)*/g;
  // 'en','de' = ndërfaqja; 'g-en','g-de' = lojërat dhe ekranet e fëmijës (gjuha e lojërave)
  const dict = { en: {}, de: {}, 'g-en': {}, 'g-de': {} };
  const pats = { en: [], de: [], 'g-en': [], 'g-de': [] };
  let lang = 'sq';

  const norm = (t) => { const nums = []; const key = t.replace(NUM, (m) => { nums.push(m); return `{${nums.length - 1}}`; }); return { key, nums }; };
  const fill = (tpl, nums, rest) => tpl.replace(/\{(\d+)\}/g, (_, i) => nums[i] ?? '').replace(/\{s(\d*)\}/g, (_, i) => rest[Number(i || 0)] ?? '');
  const esc = (s) => s.replace(/[.*+?^$()|[\]\\]/g, '\\$&');

  function add(l, entries) {
    Object.assign(dict[l], entries);
    for (const [k, v] of Object.entries(entries)) {
      if (!/\{s\d*\}/.test(k)) continue;
      const order = []; const src = esc(k).replace(/\\?\{(s\d*|\d+)\\?\}/g, (_, n) => { order.push(n); return n.startsWith('s') ? '(.+?)' : '(\\d+(?:[.,:]\\d+)*)'; });
      pats[l].push({ re: new RegExp('^' + src + '$'), order, v });
    }
  }
  function t(text, L = lang) {
    if (L === 'sq' || text == null || !dict[L]) return text;
    const s = String(text); const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/); const core = m[2];
    if (!core || !/\p{L}/u.test(core)) return s;
    const d = dict[L];
    if (d[core] != null) return m[1] + d[core] + m[3];
    const { key, nums } = norm(core);
    if (d[key] != null) return m[1] + fill(d[key], nums, []) + m[3];
    for (const p of pats[L]) {
      const r = core.match(p.re); if (!r) continue;
      const nn = [], ss = []; p.order.forEach((n, i) => { if (n.startsWith('s')) ss[Number(n.slice(1) || 0)] = r[i + 1]; else nn[Number(n)] = r[i + 1]; });
      return m[1] + fill(p.v, nn, ss) + m[3];
    }
    // tekste të përbëra «A · B · C»: përkthehet secila pjesë më vete
    if (core.includes(' · ')) { const parts = core.split(' · '); const tr = parts.map((x) => t(x, L)); return m[1] + tr.join(' · ') + m[3]; }
    if (/^\(.*\)$/.test(core)) return m[1] + '(' + t(core.slice(1, -1), L) + ')' + m[3];
    if (window.HPH_I18N_MISS) window.HPH_I18N_MISS.add(L + '|' + key);
    return s;
  }
  const ATTR = ['aria-label', 'placeholder', 'title', 'alt'];
  function apply(root, L = lang) {
    if (L === 'sq' || !root) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement && n.parentElement.closest('[data-notr],script,style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    for (const n of nodes) { const v = t(n.nodeValue, L); if (v !== n.nodeValue) n.nodeValue = v; }
    root.querySelectorAll('[aria-label],[placeholder],[title],[alt]').forEach((el) => {
      if (el.closest('[data-notr]')) return;
      for (const a of ATTR) if (el.hasAttribute(a)) { const v = t(el.getAttribute(a), L); if (v !== el.getAttribute(a)) el.setAttribute(a, v); }
    });
    root.querySelectorAll('input[type=submit],input[type=button]').forEach((el) => { el.value = t(el.value, L); });
  }
  function setLang(l) {
    lang = LANGS.some(([k]) => k === l) ? l : 'sq';
    document.documentElement.lang = lang;
    try { localStorage.setItem('hph-lang', lang); } catch (e) {}
  }
  function guess() {
    try { const s = localStorage.getItem('hph-lang'); if (s) return s; } catch (e) {}
    let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (/^Europe\/(Belgrade|Tirane|Skopje|Podgorica)$/.test(tz)) return 'sq';
    const nl = (navigator.languages || [navigator.language || '']).map((x) => String(x).slice(0, 2).toLowerCase());
    for (const x of nl) { if (x === 'sq') return 'sq'; if (x === 'de') return 'de'; if (x === 'en') return 'en'; }
    return 'sq';
  }
  const has = (L, text) => { const c = String(text || '').trim(); if (!dict[L]) return false; if (dict[L][c] != null) return true; return dict[L][norm(c).key] != null; };
  window.HPH_I18N = { LANGS, add, has, t, apply, setLang, guess, norm, get lang() { return lang; } };
  setLang(guess());
})();

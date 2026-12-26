// Nxjerr tekstet e programit të librit (njësitë p-* dhe modulet l-*) për përkthim në gjuhë të tjera.
// Përdorimi: node tools/i18n/programi.js <dosja e app-it> <dalja.json> [modulet e përjashtuara, me presje]
const fs = require('fs'), vm = require('vm');
const [dir, out, skipArg] = process.argv.slice(2); const skip = new Set((skipArg || '').split(',').filter(Boolean));
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['data.js', 'mosha.js', 'programi.js', 'foto/foto.js', 'libri.js']) vm.runInContext(fs.readFileSync(dir + '/' + f, 'utf8'), ctx);
const src = fs.readFileSync(dir + '/app.js', 'utf8'); const lines = src.split('\n');
const s = lines.findIndex((l) => l.startsWith('/* ---------- lojërat')); const e = lines.findIndex((l, i) => i > s && l.startsWith('});'));
const a = lines.findIndex((l) => l.startsWith('/* ---------- programi sipas')); const b = lines.findIndex((l) => l.startsWith('// vizatimi i figurave'));
vm.runInContext(`const D=window.HPH_DATA;const S={sp:[]};
const shuffle=${src.match(/const shuffle = (.*);\n/)[1]};
const pickN=${src.match(/const pickN = (.*);\n/)[1]};
${lines.slice(s, e + 1).join('\n')}
${lines.slice(a, b).join('\n')}
window.GEN=GEN; window.S=S; window.UNITS=[...P.UNITS,...L.M].map(u=>u.id); window.MODES=Object.fromEntries([...P.UNITS,...L.M].map(u=>[u.id,modesOf(u.id).map(x=>x[0])]));
window.META=[...P.UNITS.map(u=>[u.n]),...L.M.map(u=>[u.n,...Object.values(u.modes).flatMap(m=>[m.n,m.note,m.v])])];`, ctx);
const set = new Set(); let add = (t) => { if (typeof t === 'string' && /\p{L}/u.test(t) && !/^[a-z][a-zA-Z]*$/.test(t.trim())) set.add(t.trim()); };
const walk = (it) => { if (!it) return; ['prompt', 'say', 'ask', 'hint', 'name', 'story', 'label', 'txt', 'title', 'target', 'cap'].forEach((k) => add(it[k]));
  ['opts', 'steps', 'shown', 'left', 'bins', 'items'].forEach((k) => (it[k] || []).forEach((o) => { if (typeof o === 'string') add(o); else if (o) { add(o.label); add(o.txt); add(o.n); add(o.cap); if (o.vis && typeof o.vis === 'object') add(o.vis.cap); } }));
  if (it.show) { add(it.show.label); add(it.show.txt); } if (it.obj) add(it.obj.label); if (it.vis && typeof it.vis === 'object') { add(it.vis.cap); } };
const per = {}; const lists = {};
for (const g of ctx.window.UNITS) { if (skip.has(g)) continue; const before = set.size; const mine = new Set(); const add0 = add;
  const addM = (t) => { if (typeof t === 'string' && /\p{L}/u.test(t) && !/^[a-z][a-zA-Z]*$/.test(t.trim())) { mine.add(t.trim()); set.add(t.trim()); } };
  add = addM;
  for (const pm of ctx.window.MODES[g]) for (let r = 0; r < 60; r++) for (const lvl of [1, 2, 3]) { ctx.window.S.pmode = pm; (ctx.window.GEN[g](lvl) || []).forEach(walk); }
  add = add0; per[g] = set.size - before; lists[g] = [...mine].sort(); }
ctx.window.META.forEach((m) => m.forEach(add));
fs.writeFileSync(out, JSON.stringify({ all: [...set].sort(), modules: lists }, null, 0));
console.log(set.size, 'tekste'); console.log(JSON.stringify(per));

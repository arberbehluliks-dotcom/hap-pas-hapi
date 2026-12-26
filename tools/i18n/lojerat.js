// Nxjerr të gjitha tekstet e lojërave që janë gati në gjuhë të tjera (GL_GAMES): udhëzimet, emrat e figurave, këshillat për prindin.
// Përdorimi: node tools/i18n/lojerat.js <dosja e app-it> <dalja.json>
const fs = require('fs'), vm = require('vm');
const dir = process.argv[2], out = process.argv[3];
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ['data.js', 'mosha.js', 'programi.js', 'foto/foto.js', 'libri.js']) vm.runInContext(fs.readFileSync(dir + '/' + f, 'utf8'), ctx);
const src = fs.readFileSync(dir + '/app.js', 'utf8'); const lines = src.split('\n');
const s = lines.findIndex((l) => l.startsWith('/* ---------- lojërat')); const e = lines.findIndex((l, i) => i > s && l.startsWith('});'));
const gl = src.match(/const GL_GAMES = (\[[\s\S]*?\]);/)[1];
vm.runInContext(`const D=window.HPH_DATA;const S={sp:[]};
const shuffle=${src.match(/const shuffle = (.*);\n/)[1]};
const pickN=${src.match(/const pickN = (.*);\n/)[1]};
${lines.slice(s, e + 1).join('\n')}
window.GEN=GEN; window.GL=${gl};`, ctx);
const set = new Set(); const add = (t) => { if (typeof t === 'string' && /\p{L}/u.test(t)) set.add(t.trim()); };
const walk = (it) => { if (!it) return; ['prompt', 'say', 'ask', 'hint', 'name', 'story', 'label', 'txt', 'title', 'target'].forEach((k) => add(it[k]));
  ['opts', 'steps', 'shown', 'left'].forEach((k) => (it[k] || []).forEach((o) => { add(o.label); add(o.txt); if (Array.isArray(o)) o.forEach(add); }));
  if (it.show) { add(it.show.label); add(it.show.txt); } if (it.obj) add(it.obj.label); };
for (const g of ctx.window.GL) for (let r = 0; r < 300; r++) for (const lvl of [1, 2, 3]) (ctx.window.GEN[g](lvl) || []).forEach(walk);
fs.writeFileSync(out, JSON.stringify([...set].sort(), null, 0));
console.log(set.size, 'tekste');

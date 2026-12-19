// Nxjerr të gjitha frazat që app-i mund t'i thotë me zë: node tools/frazat.js . frazat.json
const fs=require('fs'),vm=require('vm');
const dir=process.argv[2];
const ctx={window:{}};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(dir+'/data.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(dir+'/mosha.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(dir+'/programi.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(dir+'/libri.js','utf8'),ctx);
const src=fs.readFileSync(dir+'/app.js','utf8');
const lines=src.split('\n');
const s=lines.findIndex(l=>l.startsWith('/* ---------- lojërat'));
const e=lines.findIndex((l,i)=>i>s&&l.startsWith('});'));
const code=`const D=window.HPH_DATA;const S={sp:[]};
const shuffle=${src.match(/const shuffle = (.*);\n/)[1]};
const pickN=${src.match(/const pickN = (.*);\n/)[1]};
${lines.slice(s,e+1).join('\n')}
${lines.slice(lines.findIndex(l=>l.startsWith('/* ---------- programi sipas')), lines.findIndex(l=>l.startsWith('// vizatimi i figurave'))).join('\n')}
window.GEN=GEN;window.S=S;window.HPH_MODES=Object.fromEntries([...P.UNITS,...L.M].map(u=>[u.id,modesOf(u.id).map(x=>x[0])]));`;
vm.runInContext(code,ctx);
const D=ctx.window.HPH_DATA, GEN=ctx.window.GEN, S=ctx.window.S, set=new Map();
const add=(t,g)=>{t=String(t).trim(); if(t&&!set.has(t)) set.set(t,g);};
for(const g in GEN) for(const pm of (ctx.window.HPH_MODES[g]||['r'])) for(let r=0;r<(/^[pl]-/.test(g)?60:400);r++) for(const lvl of [1,2,3]) for(const it of (S.pmode=pm, GEN[g](lvl))){
  if(it.type!=='parent'){ add(it.prompt,'udhezime'); if(it.say) add(it.say,'udhezime'); if(it.name) add(it.name,'fjale'); if(it.ask) add(it.ask,'udhezime'); }
  for(const o of (it.opts||[])) if(o.label&&it.type!=='parent') add(o.label,'fjale');
}
for(const o of D.OBJ) add(o.n,'fjale'); for(const o of D.BODY) add(o.n,'fjale'); for(const o of D.FEEL) add(o.n,'fjale');
for(const a of D.AAC) add(a.t,'aac');
['Bravo!','Provo përsëri','Faleminderit!','E përfundove lojën dhe fitove një fytyrë','Provo përsëri, deri në fund!'].forEach(t=>add(t,'lavderime'));
const out=[...set].map(([t,g])=>({t,g}));
console.log(out.length, out.reduce((a,b)=>a+b.t.length,0));
const by={};out.forEach(x=>by[x.g]=(by[x.g]||0)+1);console.log(by);
const order={udhezime:0,fjale:1,lavderime:2,aac:3};out.sort((a,b)=>order[a.g]-order[b.g]);fs.writeFileSync(process.argv[3],JSON.stringify(out));

/* Ngjyrosja: figurat me vija (të vizatuara nga ne), fleta ku ngjyroset me gisht dhe paletat.
   d = pjesët që ngjyrosen (nga poshtë lart), v = vija pa mbushje, p = pika të zeza, m = pjesët që marrin ngjyrën te «Dëgjo dhe ngjyros». */
(function () {
  const C = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const E = (x, y, a, b) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${2 * a} 0a${a} ${b} 0 1 0 ${-2 * a} 0Z`;
  const R = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
  const ring = (n, f) => Array.from({ length: n }, (_, k) => f(2 * Math.PI * k / n));
  const q = (x) => Math.round(x * 10) / 10;
  const ART = {
    topi: { n: 'Topi', d: ['M150 40A110 110 0 0 0 150 260C80 200 80 100 150 40Z', 'M150 40C80 100 80 200 150 260C220 200 220 100 150 40Z', 'M150 40A110 110 0 0 1 150 260C220 200 220 100 150 40Z', C(150, 48, 17), C(150, 252, 17)], m: [0, 1, 2], c: ['#D93A32', '#F2C21B', '#2F6FD0', '#fff', '#fff'] },
    molla: { n: 'Molla', d: ['M144 98C142 72 148 54 162 42L174 50C160 62 156 78 156 98Z', 'M150 95C120 65 50 75 50 150C50 215 100 262 130 258C142 256 146 252 150 252C154 252 158 256 170 258C200 262 250 215 250 150C250 75 180 65 150 95Z', 'M164 68C182 34 222 34 240 44C228 76 192 86 164 68Z'], v: ['M172 66Q200 60 226 50', 'M76 140Q80 112 102 104'], m: [1], c: ['#8A5A33', '#D93A32', '#2E9E48'] },
    shtepia: { n: 'Shtëpia', d: [R(198, 58, 28, 60), R(62, 140, 176, 126), 'M36 146L150 44L264 146Z', R(130, 190, 46, 76), R(80, 166, 34, 36), R(192, 166, 32, 36), C(150, 108, 17)], v: ['M97 166v36M80 184h34M208 166v36M192 184h32'], p: [[166, 230, 4]], m: [1], c: ['#8A5A33', '#F2C21B', '#D93A32', '#2F6FD0', '#fff', '#fff', '#fff'] },
    makina: { n: 'Makina', d: ['M26 200L26 166Q28 150 48 148L84 142L112 98Q118 90 130 90L196 90Q207 90 213 99L240 142L258 148Q275 152 275 170L275 200Q275 210 264 210L37 210Q26 210 26 200Z', 'M102 142L124 106L152 106L152 142Z', 'M164 142L164 106L195 106L216 142Z', C(88, 210, 32), C(214, 210, 32), C(88, 210, 13), C(214, 210, 13), E(264, 172, 9, 11)], v: ['M158 148v56', 'M168 160h16'], m: [0], c: ['#D93A32', '#CFE6F7', '#CFE6F7', '#444', '#444', '#ddd', '#ddd', '#F2C21B'] },
    peshku: { n: 'Peshku', d: ['M216 150L278 94Q262 150 278 206Z', 'M104 98Q150 36 190 102Z', 'M118 205Q142 258 168 203Z', E(135, 150, 102, 66), 'M132 84Q158 150 132 216L162 214Q188 150 162 86Z'], v: ['M44 170Q60 180 76 168', 'M100 124Q114 150 100 176'], p: [[74, 136, 9]], m: [3], c: ['#F08A24', '#F08A24', '#F08A24', '#2F6FD0', '#F2C21B'] },
    flutura: { n: 'Flutura', d: ['M148 132C122 46 38 36 32 94C28 142 92 162 148 150Z', 'M152 132C178 46 262 36 268 94C272 142 208 162 152 150Z', 'M148 154C94 154 52 190 74 232C100 266 142 216 148 176Z', 'M152 154C206 154 248 190 226 232C200 266 158 216 152 176Z', C(80, 98, 20), C(220, 98, 20), C(104, 206, 15), C(196, 206, 15), E(150, 160, 12, 56), C(150, 94, 16)], v: ['M144 80Q134 50 114 46', 'M156 80Q166 50 186 46'], p: [[144, 92, 2.5], [156, 92, 2.5]], m: [0, 1, 2, 3], c: ['#8E44AD', '#8E44AD', '#E87CA8', '#E87CA8', '#F2C21B', '#F2C21B', '#F2C21B', '#F2C21B', '#8A5A33', '#8A5A33'] },
    lulja: { n: 'Lulja', d: [R(143, 160, 14, 124), 'M150 246C112 200 74 214 60 236C92 268 128 266 150 246Z', 'M150 226C188 180 226 194 240 216C208 248 172 246 150 226Z', ...ring(6, (a) => C(q(150 + 56 * Math.sin(a)), q(112 - 56 * Math.cos(a)), 35)), C(150, 112, 32)], p: [[140, 106, 3.5], [160, 106, 3.5]], v: ['M138 120Q150 132 162 120'], m: [3, 4, 5, 6, 7, 8], c: ['#2E9E48', '#2E9E48', '#2E9E48', '#E87CA8', '#E87CA8', '#E87CA8', '#E87CA8', '#E87CA8', '#E87CA8', '#F2C21B'] },
    varka: { n: 'Varka', d: [R(145, 50, 10, 158), 'M150 50L150 22L192 36Z', 'M164 62L240 192L164 192Z', 'M136 84L136 192L70 192Z', 'M36 206L264 206L228 262L72 262Z', 'M8 250Q31 234 54 250T100 250T146 250T192 250T238 250T292 250L292 292L8 292Z'], p: [], m: [4], c: ['#8A5A33', '#D93A32', '#F2C21B', '#fff', '#D93A32', '#2F6FD0'] },
    dielli: { n: 'Dielli', d: [...ring(8, (a) => { const P = (r, b) => `${q(150 + r * Math.sin(a + b))} ${q(150 - r * Math.cos(a + b))}`; return `M${P(80, -0.24)}L${P(134, 0)}L${P(80, 0.24)}Z`; }), C(150, 150, 66), C(114, 166, 11), C(186, 166, 11)], p: [[128, 140, 6], [172, 140, 6]], v: ['M122 172Q150 200 178 172'], c: [...Array(8).fill('#F08A24'), '#F2C21B', '#E87CA8', '#E87CA8'] },
    macja: { n: 'Macja', d: ['M206 244C270 250 284 190 256 160C246 150 232 160 240 172C254 196 236 214 204 212Z', E(150, 222, 66, 60), 'M96 84L92 28L140 58Z', 'M204 84L208 28L160 58Z', E(150, 112, 70, 60), 'M104 66L102 44L122 56Z', 'M196 66L198 44L178 56Z', E(150, 232, 34, 38), E(118, 278, 24, 13), E(182, 278, 24, 13), 'M141 122L159 122L150 133Z'], p: [[124, 104, 7], [176, 104, 7]], v: ['M150 133Q148 146 134 143M150 133Q152 146 166 143', 'M108 126L66 120M108 134L68 142M192 126L234 120M192 134L232 142'], c: ['#F08A24', '#F08A24', '#F08A24', '#F08A24', '#F08A24', '#E87CA8', '#E87CA8', '#fff', '#fff', '#fff', '#E87CA8'] },
    akullorja: { n: 'Akullorja', d: ['M96 152L204 152L150 284Z', C(112, 122, 42), C(188, 122, 42), C(150, 78, 44), C(150, 28, 15)], v: ['M120 166L168 238M150 166L180 210M180 166L132 238M150 166L120 210', 'M152 14Q158 4 170 6'], c: ['#D9A05B', '#E87CA8', '#F2C21B', '#8A5A33', '#D93A32'] },
    pema: { n: 'Pema', d: ['M130 180L170 180L180 284L120 284Z', 'M88 196C40 196 34 142 68 128C54 82 104 54 132 72C152 34 210 46 212 86C258 88 266 146 230 162C228 196 186 206 166 190C146 206 112 206 88 196Z', C(100, 114, 14), C(152, 92, 14), C(200, 124, 14), C(112, 164, 14), C(168, 152, 14)], c: ['#8A5A33', '#2E9E48', '#D93A32', '#D93A32', '#D93A32', '#D93A32', '#D93A32'] }
  };
  const COLORS = [['E kuqe', '#D93A32'], ['E portokalltë', '#F08A24'], ['E verdhë', '#F2C21B'], ['E gjelbër', '#2E9E48'], ['E kaltër', '#2F6FD0'], ['Vjollcë', '#8E44AD'], ['E pembë', '#E87CA8'], ['E kaftë', '#8A5A33'], ['E zezë', '#2B2B2B'], ['E bardhë', '#FFFFFF']];
  const INK = '#1E2B3A';
  const lines = (a) => `${(a.v || []).map((d) => `<path d="${d}" fill="none"/>`).join('')}${(a.p || []).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="none"/>`).join('')}`;
  // figura si SVG: fills = ngjyrat e pjesëve, ose një ngjyrë për pjesët kryesore (m)
  function svg(id, fills, cls) {
    const a = ART[id]; const f = (k) => Array.isArray(fills) ? fills[k] || '#fff' : fills && (a.m || []).includes(k) ? fills : '#fff';
    return `<svg class="art ${cls || ''}" viewBox="0 0 300 300" aria-hidden="true"><g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">${a.d.map((d, k) => `<path d="${d}" fill="${f(k)}"/>`).join('')}${lines(a)}</g></svg>`;
  }
  const overlay = (id) => `<svg class="artline" viewBox="0 0 300 300" aria-hidden="true"><g fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${visible(ART[id])}${lines(ART[id])}</g></svg>`;
  // vijat e një pjese nuk shihen nën pjesët që e mbulojnë: çdo pjesë maskohet nga ato sipër saj
  let uid = 0;
  function visible(a) {
    const u = 'am' + (++uid);
    return a.d.map((d, k) => { const up = a.d.slice(k + 1); if (!up.length) return `<path d="${d}"/>`;
      return `<mask id="${u}-${k}" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="300"><rect width="300" height="300" fill="#fff" stroke="none"/><g fill="#000" stroke="none">${up.map((x) => `<path d="${x}"/>`).join('')}</g></mask><g mask="url(#${u}-${k})"><path d="${d}"/></g>`; }).join('');
  }

  /* fleta: it mban gjendjen (figura, ngjyra, pikturimi), prandaj mbetet edhe kur ekrani rivizatohet */
  const ICO = { brush: 'M31 6l11 11-19 19-11-11zM12 25l11 11c-4 7-11 7-18 6 4-3 2-11 7-17z', fill: 'M20 6l20 20-16 16L6 24zM20 6v14M42 32c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8z', rub: 'M28 8l13 13-19 19H13l-7-7zM17 19l13 13M13 41h28', undo: 'M14 8L5 17l9 9M5 17h23a13 13 0 0 1 0 26H14' };
  const ib = (k) => `<svg class="ic" viewBox="0 0 48 48" aria-hidden="true"><path d="${ICO[k]}"/></svg>`;
  function mount(host, it, o) {
    if (!host || host.dataset.ready) return; host.dataset.ready = '1';
    const a = ART[it.art]; const SZ = 720, K = SZ / 300;
    if (!it.cv || it.cvArt !== it.art) { it.cv = document.createElement('canvas'); it.cv.width = it.cv.height = SZ; it.cv.className = 'artcv'; it.cvArt = it.art; it.undo = []; it.used = false; it.cv.setAttribute('role', 'img'); }
    it.col = it.col || COLORS[0][1]; it.tool = it.tool || 'brush';
    const cv = it.cv, cx = cv.getContext('2d', { willReadFrequently: true }); const regs = a.d.map((d) => new Path2D(d));
    cv.setAttribute('aria-label', o.t('Fleta për ngjyrosje'));
    host.innerHTML = `<div class="artsheet">${overlay(it.art)}</div>
      <div class="arttools">${[['brush', 'Furça'], ['fill', 'Mbush'], ['rub', 'Goma'], ['undo', 'Kthe']].map(([k, n]) => `<button type="button" data-t="${k}">${ib(k)}<span>${o.t(n)}</span></button>`).join('')}</div>
      <div class="artpal">${COLORS.map(([n, c]) => `<button type="button" data-c="${c}" aria-label="${o.t(n)}" style="background:${c}"></button>`).join('')}</div>
      <button type="button" class="btn btn-p btn-big artdone">${o.t('Mbarova')}</button>`;
    host.querySelector('.artsheet').prepend(cv);
    const ui = () => {
      host.querySelectorAll('[data-c]').forEach((b) => b.setAttribute('aria-pressed', String(it.tool !== 'rub' && b.dataset.c === it.col)));
      host.querySelectorAll('[data-t]').forEach((b) => { if (b.dataset.t === 'undo') b.disabled = !it.undo.length; else b.setAttribute('aria-pressed', String(b.dataset.t === it.tool)); });
      host.querySelector('.artdone').disabled = !it.used;
    };
    const snap = () => { const c = document.createElement('canvas'); c.width = c.height = SZ; c.getContext('2d').drawImage(cv, 0, 0); it.undo.push(c); if (it.undo.length > 8) it.undo.shift(); };
    const at = (p) => { cx.setTransform(1, 0, 0, 1, 0, 0); for (let k = regs.length - 1; k >= 0; k--) if (cx.isPointInPath(regs[k], p.x, p.y)) return k; return -1; };
    // kufizon vizatimin te pjesa k (ose te sfondi, k = -1), pa pjesët që janë sipër saj
    const inside = (k) => { cx.setTransform(K, 0, 0, K, 0, 0); if (k >= 0) cx.clip(regs[k]); for (let j = k + 1; j < regs.length; j++) { const out = new Path2D(); out.rect(-5, -5, 310, 310); out.addPath(regs[j]); cx.clip(out, 'evenodd'); } };
    const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * 300 / r.width, y: (e.clientY - r.top) * 300 / r.height }; };
    let id = null, last = null, reg = -1;
    const stroke = (p0, p1) => {
      cx.save(); if (it.clip) inside(reg); else cx.setTransform(K, 0, 0, K, 0, 0);
      cx.globalCompositeOperation = it.tool === 'rub' ? 'destination-out' : 'source-over'; cx.strokeStyle = it.col; cx.lineCap = cx.lineJoin = 'round'; cx.lineWidth = it.tool === 'rub' ? 30 : it.clip ? 26 : 16;
      cx.beginPath(); cx.moveTo(p0.x, p0.y); cx.lineTo(p1.x + 0.01, p1.y); cx.stroke(); cx.restore();
    };
    cv.onpointerdown = (e) => {
      if (id !== null || o.locked()) return; e.preventDefault(); const p = pos(e); reg = at(p); snap(); it.used = it.used || it.tool !== 'rub';
      if (it.tool === 'fill') { cx.save(); inside(reg); cx.fillStyle = it.col; cx.fillRect(0, 0, 300, 300); cx.restore(); o.tap(); ui(); return; }
      id = e.pointerId; try { cv.setPointerCapture(id); } catch (x) { /* pa kapje */ } last = p; stroke(p, p); ui();
    };
    cv.onpointermove = (e) => { if (e.pointerId !== id) return; (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach((x) => { const p = pos(x); stroke(last, p); last = p; }); };
    cv.onpointerup = cv.onpointercancel = (e) => { if (e.pointerId === id) id = null; };
    host.onclick = (e) => {
      const b = e.target.closest('button'); if (!b || b.disabled || o.locked()) return;
      if (b.dataset.c) { it.col = b.dataset.c; if (it.tool === 'rub') it.tool = 'brush'; o.say(COLORS.find((x) => x[1] === it.col)[0]); }
      else if (b.dataset.t === 'undo') { const c = it.undo.pop(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, SZ, SZ); if (c) cx.drawImage(c, 0, 0); if (!it.undo.length) it.used = false; o.tap(); }
      else if (b.dataset.t) { it.tool = b.dataset.t; o.tap(); }
      else if (b.classList.contains('artdone')) { o.done(); return; }
      ui();
    };
    ui();
  }
  window.HPH_ART = { ART, COLORS, svg, mount, ids: Object.keys(ART) };
})();

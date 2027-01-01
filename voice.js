// Zëri i app-it. Radha: 1) zëri i regjistruar nga prindi, 2) zëri i gatshëm shqip (skedarët audio/),
// 3) zëri shqip i pajisjes, nëse ka. Tingujt e shkurtër (bravo, provo përsëri) dalin gjithmonë.
(function () {
  const norm = (t) => String(t || '').trim().replace(/\s+/g, ' ');
  const key = (t) => { // FNV-1a, i njëjti edhe në tools/zeri.js
    t = norm(t); let h = 0x811c9dc5;
    for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  };

  /* ---- ruajtja lokale (IndexedDB) ---- */
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((ok, no) => {
    const r = indexedDB.open('hph-zeri', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('clips');
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  }));
  const idb = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const tx = d.transaction('clips', mode); const q = fn(tx.objectStore('clips')); tx.oncomplete = () => ok(q && q.result); tx.onerror = () => no(tx.error); }); };
  const local = { get: (k) => idb('readonly', (s) => s.get(k)).catch(() => null), put: (k, v) => idb('readwrite', (s) => s.put(v, k)).catch(() => {}), del: (k) => idb('readwrite', (s) => s.delete(k)).catch(() => {}) };

  /* ---- gjendja ---- */
  const V = {
    childId: null, sb: null, enabled: true,
    recorded: new Set(),   // çelësat që ka regjistruar prindi për këtë fëmijë
    ready: new Set(),      // çelësat e zërit të gatshëm (audio/index.json)
    deviceVoice: null,
    key, norm
  };
  let audio = null, ctx = null;

  fetch('audio/index.json', { cache: 'no-cache' }).then((r) => r.ok ? r.json() : null).then((j) => { if (j && j.keys) j.keys.forEach((k) => V.ready.add(k)); }).catch(() => {});
  V.lang = 'sq';
  const pickVoice = () => { if (!('speechSynthesis' in window)) return; const vs = speechSynthesis.getVoices(); const re = new RegExp('^' + V.lang, 'i');
    V.deviceVoice = vs.find((x) => re.test(x.lang) && /google|enhanced|premium|natural/i.test(x.name)) || vs.find((x) => re.test(x.lang)) || null; };
  // gjuha e lojërave: zëri i pajisjes ndërrohet; zëri i gatshëm (audio/) është vetëm shqip
  V.setLang = (l) => { V.lang = l || 'sq'; pickVoice(); };
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

  /* ---- tingujt (pa skedarë) ---- */
  function tone(notes) {
    if (!V.enabled) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      let t = ctx.currentTime + 0.02;
      for (const [f, d, type = 'sine', vol = 0.18] of notes) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + d + 0.05); t += d * 0.8;
      }
    } catch (e) { /* pa audio */ }
  }
  V.fx = {
    ok: () => tone([[660, 0.12], [880, 0.12], [1320, 0.22]]),
    try: () => tone([[392, 0.16, 'triangle', 0.14], [330, 0.22, 'triangle', 0.12]]),
    tap: () => tone([[740, 0.06, 'sine', 0.08]]),
    win: () => tone([[523, 0.12], [659, 0.12], [784, 0.12], [1047, 0.3], [784, 0.1], [1047, 0.4]])
  };
  // iPhone e lejon zërin vetëm pas prekjes së parë
  const unlock = () => { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } catch (e) {} document.removeEventListener('pointerdown', unlock, true); };
  document.addEventListener('pointerdown', unlock, true);

  /* ---- regjistrimet në Supabase Storage ---- */
  V.setChild = async (sb, childId, enabled) => {
    V.sb = sb; V.enabled = enabled !== false;
    if (V.childId === childId) return; V.childId = childId; V.recorded = new Set(); V.vids = new Set();
    if (!childId) return;
    const { data } = await sb.storage.from('zeri').list(childId, { limit: 1000 });
    if (V.childId !== childId) return;
    (data || []).forEach((f) => V.recorded.add(f.name));
    // shkarko paraprakisht ato që mungojnë, që loja të mos presë
    for (const k of V.recorded) { if (!(await local.get(childId + '/' + k))) fetchClip(k); }
    V.loadVids().catch(() => {});
  };
  async function fetchClip(k) {
    const id = V.childId + '/' + k;
    const hit = await local.get(id); if (hit) return hit;
    if (!V.sb) return null;
    const { data } = await V.sb.storage.from('zeri').download(id);
    if (data) await local.put(id, data);
    return data || null;
  }

  function stop() { if (audio) { audio.pause(); audio = null; } if ('speechSynthesis' in window) speechSynthesis.cancel(); }
  function playUrl(url, revoke) {
    return new Promise((ok) => {
      stop(); const a = new Audio(url); audio = a;
      const done = (r) => { if (revoke) URL.revokeObjectURL(url); ok(r); };
      a.onended = () => done(true); a.onerror = () => done(false);
      a.play().then(() => {}, () => done(false));
    });
  }
  V.source = (t) => { const k = key(t); return V.recorded.has(k) ? 'prindi' : V.lang === 'sq' && V.ready.has(k) ? 'gati' : V.deviceVoice ? 'pajisja' : null; };
  V.hasVoice = () => V.recorded.size > 0 || V.ready.size > 0 || !!V.deviceVoice;

  // Thotë tekstin. Kthen true nëse u dëgjua diçka.
  let turn = 0;
  V.say = (t) => { turn++; return say1(t); };
  // disa fjalë radhazi (lista e blerjeve); ndalet kur kërkohet tekst tjetër
  V.sayAll = async (list) => {
    const my = ++turn; const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
    for (const t of list) { if (my !== turn) return; await say1(t); for (let n = 0; n < 60 && 'speechSynthesis' in window && speechSynthesis.speaking; n++) await wait(100); await wait(250); }
  };
  const say1 = async (t) => {
    if (!V.enabled || !norm(t)) return false;
    const k = key(t);
    if (V.recorded.has(k)) { const b = await fetchClip(k); if (b) return playUrl(URL.createObjectURL(b), true); }
    if (V.lang === 'sq' && V.ready.has(k)) return playUrl('audio/' + k + '.mp3');
    if (V.deviceVoice) {
      stop(); const u = new SpeechSynthesisUtterance(norm(t)); u.voice = V.deviceVoice; u.lang = V.deviceVoice.lang; u.rate = 0.9;
      speechSynthesis.speak(u); return true;
    }
    return false;
  };
  V.stop = () => { turn++; stop(); };

  /* ---- regjistrimi nga prindi ---- */
  let rec = null;
  const mime = () => ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
  V.canRecord = () => !!(navigator.mediaDevices && window.MediaRecorder);
  V.recording = () => rec && rec.text;
  V.startRec = async (t) => {
    if (rec) await V.stopRec();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    const m = mime(); const mr = new MediaRecorder(stream, m ? { mimeType: m } : undefined); const parts = [];
    mr.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
    const done = new Promise((ok) => { mr.onstop = () => { stream.getTracks().forEach((x) => x.stop()); ok(new Blob(parts, { type: (mr.mimeType || m || 'audio/webm').split(';')[0] })); }; });
    rec = { text: t, mr, done, timer: setTimeout(() => V.stopRec(), 8000) };
    mr.start(); return true;
  };
  V.stopRec = async () => {
    if (!rec) return null; const r = rec; rec = null; clearTimeout(r.timer);
    if (r.mr.state !== 'inactive') r.mr.stop();
    const blob = await r.done; if (blob.size < 1500) throw new Error('Regjistrimi doli bosh. Provoni përsëri dhe flisni pak më fort.');
    const k = key(r.text), id = V.childId + '/' + k;
    const { error } = await V.sb.storage.from('zeri').upload(id, blob, { upsert: true, contentType: blob.type });
    if (error) throw error;
    await local.put(id, blob); V.recorded.add(k);
    return k;
  };
  V.remove = async (t) => {
    const k = key(t), id = V.childId + '/' + k;
    const { error } = await V.sb.storage.from('zeri').remove([id]); if (error) throw error;
    await local.del(id); V.recorded.delete(k);
  };

  /* ---- videot e prindit (fëmija e sheh prindin dhe e imiton) ---- */
  V.vids = new Set();
  const vmime = () => ['video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp8,opus', 'video/webm'].find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
  V.canVideo = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  V.vidKey = (t) => 'v' + key(t);
  V.loadVids = async () => {
    V.vids = new Set(); const id = V.childId; if (!id || !V.sb) return;
    const { data } = await V.sb.storage.from('video').list(id, { limit: 1000 });
    if (V.childId !== id) return; (data || []).forEach((f) => V.vids.add(f.name));
  };
  V.getVid = async (k) => {
    const id = 'video/' + V.childId + '/' + k;
    const hit = await local.get(id); if (hit) return hit;
    if (!V.sb) return null;
    const { data } = await V.sb.storage.from('video').download(V.childId + '/' + k);
    if (data) await local.put(id, data);
    return data || null;
  };
  let vrec = null;
  V.vidRecording = () => vrec && vrec.k;
  V.startVid = async (k, previewEl) => {
    if (vrec) await V.cancelVid();
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: { echoCancellation: true, noiseSuppression: true } });
    if (previewEl) { previewEl.srcObject = stream; previewEl.muted = true; previewEl.play().catch(() => {}); }
    const m = vmime(); const mr = new MediaRecorder(stream, { ...(m ? { mimeType: m } : {}), videoBitsPerSecond: 700000, audioBitsPerSecond: 64000 }); const parts = [];
    mr.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
    const done = new Promise((ok) => { mr.onstop = () => { stream.getTracks().forEach((x) => x.stop()); ok(new Blob(parts, { type: (mr.mimeType || m || 'video/webm').split(';')[0] })); }; });
    vrec = { k, mr, done, timer: setTimeout(() => { if (V.onVidAuto) V.onVidAuto(); }, 8000) };
    mr.start(); return true;
  };
  V.cancelVid = async () => { if (!vrec) return; const r = vrec; vrec = null; clearTimeout(r.timer); if (r.mr.state !== 'inactive') r.mr.stop(); await r.done; };
  V.stopVid = async () => {
    if (!vrec) return null; const r = vrec; vrec = null; clearTimeout(r.timer);
    if (r.mr.state !== 'inactive') r.mr.stop();
    const blob = await r.done; if (blob.size < 20000) throw new Error('Videoja doli shumë e shkurtër. Provoni përsëri.');
    const type = blob.type.startsWith('video/mp4') ? 'video/mp4' : 'video/webm';
    const { error } = await V.sb.storage.from('video').upload(V.childId + '/' + r.k, blob, { upsert: true, contentType: type });
    if (error) throw error;
    await local.put('video/' + V.childId + '/' + r.k, blob); V.vids.add(r.k);
    return r.k;
  };
  V.delVid = async (k) => {
    const { error } = await V.sb.storage.from('video').remove([V.childId + '/' + k]); if (error) throw error;
    await local.del('video/' + V.childId + '/' + k); V.vids.delete(k);
  };

  /* ---- mikrofoni: a nxori fëmija zë? Gjithçka ndodh në pajisje; asgjë nuk regjistrohet ---- */
  let ear = null;
  V.canListen = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext));
  V.listening = () => !!ear;
  V.stopListen = () => { if (!ear) return; const e = ear; ear = null; cancelAnimationFrame(e.raf); clearTimeout(e.tmo); e.stream.getTracks().forEach((x) => x.stop()); try { e.src.disconnect(); } catch (x) {} if (e.resolve) e.resolve(false); };
  // onLevel(0..1) thirret gjatë dëgjimit; kthen true kur dëgjon zë mbi zhurmën e dhomës
  V.listen = async (onLevel, maxMs = 7000) => {
    V.stopListen(); stop();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') await ctx.resume();
    const src = ctx.createMediaStreamSource(stream); const an = ctx.createAnalyser(); an.fftSize = 1024; src.connect(an);
    const buf = new Float32Array(an.fftSize); const t0 = performance.now();
    return new Promise((resolve) => {
      const e = { stream, src, resolve, raf: 0, tmo: 0 }; ear = e;
      let base = 0, nBase = 0, above = 0, last = t0;
      const tick = () => {
        if (ear !== e) return;
        an.getFloatTimeDomainData(buf); let sum = 0; for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length); const now = performance.now(); const dt = now - last; last = now;
        if (now - t0 < 350) { base += rms; nBase++; }
        else {
          const floor = nBase ? base / nBase : 0.005; const thr = Math.max(floor * 3, 0.012);
          if (onLevel) onLevel(Math.min(1, rms / (thr * 2.5)));
          above = rms > thr ? above + dt : Math.max(0, above - dt / 2);
          if (above > 180) { e.resolve = null; V.stopListen(); resolve(true); return; }
        }
        e.raf = requestAnimationFrame(tick);
      };
      e.tmo = setTimeout(() => { if (ear === e) { e.resolve = null; V.stopListen(); resolve(false); } }, maxMs);
      tick();
    });
  };

  window.HPH_VOICE = V;
})();

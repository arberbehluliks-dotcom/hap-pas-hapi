// Krijon zërin e gatshëm shqip (audio/*.mp3) nga frazat.json me Azure Speech (zëri sq-AL).
// Punon vetëm kur në GitHub janë vendosur sekretet AZURE_SPEECH_KEY dhe AZURE_SPEECH_REGION.
const fs = require('fs');
const KEY = process.env.AZURE_SPEECH_KEY, REGION = process.env.AZURE_SPEECH_REGION || 'westeurope';
const VOICE = process.env.AZURE_SPEECH_VOICE || 'sq-AL-AnilaNeural';
const norm = (t) => String(t || '').trim().replace(/\s+/g, ' ');
const key = (t) => { t = norm(t); let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
(async () => {
  fs.mkdirSync('audio', { recursive: true });
  const list = JSON.parse(fs.readFileSync('frazat.json', 'utf8'));
  const keys = [];
  if (!KEY) { console.log('Pa AZURE_SPEECH_KEY: zëri i gatshëm anashkalohet.'); fs.writeFileSync('audio/index.json', JSON.stringify({ keys: [] })); return; }
  let made = 0, fail = 0;
  for (const { t } of list) {
    const k = key(t), f = `audio/${k}.mp3`;
    if (!fs.existsSync(f)) {
      const ssml = `<speak version="1.0" xml:lang="sq-AL"><voice name="${VOICE}"><prosody rate="-10%">${esc(norm(t))}</prosody></voice></speak>`;
      const r = await fetch(`https://${REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, { method: 'POST', headers: { 'Ocp-Apim-Subscription-Key': KEY, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'hap-pas-hapi' }, body: ssml });
      if (!r.ok) { fail++; console.log('Dështoi:', t, r.status); continue; }
      fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); made++;
      await new Promise((ok) => setTimeout(ok, 120));
    }
    keys.push(k);
  }
  fs.writeFileSync('audio/index.json', JSON.stringify({ voice: VOICE, keys }));
  console.log(`Zëri: ${keys.length} fraza gati (${made} të reja, ${fail} dështime).`);
  if (fail && !keys.length) process.exit(1);
})();

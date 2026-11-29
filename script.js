// للموقع المنشور على الإنترنت (GitHub Pages): استخدم WORKER_URL (انظر ملف worker.js) واترك API_KEY فاضي.
// للتجربة على جهازك فقط: ضع مفتاح Anthropic في API_KEY (حروف إنجليزي فقط).
const WORKER_URL = "";   // مثال: "https://sara-chat.your-name.workers.dev"
const store = {
  get: k => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};
// لو عايز الموقع يشتغل من غير ما يطلب مفتاح من أي حد: حط مفتاحك هنا (هيبقى ظاهر لأي حد يفتح الملف!)
const EMBEDDED_KEY = "";   // مثال: "sk-ant-api03-..."
const GEMINI_MODEL = "gemini-flash-lite-latest";   // موديل سريع وخفيف
let GEMINI_KEY = store.get("nour_gemini");
let API_KEY = EMBEDDED_KEY || store.get("nour_anthropic");
let ELEVEN_KEY = store.get("nour_eleven"), ELEVEN_VOICE = store.get("nour_voice");
const MODEL = "claude-sonnet-5-5";
const SYS = "أنت نور، شخصية افتراضية خيالية ودودة ومرحة (مش شخص حقيقي). بتتكلمي مع المستخدم بصوتك، فخلي ردودك قصيرة (جملة لثلاثة) وبالعامية المصرية، من غير رموز أو إيموجي أو قوائم.";

const msgs = document.getElementById('msgs'), inp = document.getElementById('in');
const btn = document.getElementById('send'), micBtn = document.getElementById('mic'), muteBtn = document.getElementById('mute');
const charEl = document.getElementById('char'), status = document.getElementById('status');
let history = [], muted = false, voices = [];

function add(t, c) {
  const d = document.createElement('div');
  d.className = 'm ' + c; d.textContent = t;
  msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
  return d;
}

// ---- الصوت (كلام الشخصية) ----
// الصوت الطبيعي الحقيقي: بيتجاب من ElevenLabs عن طريق الـ Worker (لو WORKER_URL موجود).
// لو مش متاح، بنستخدم أحسن صوت في المتصفح (في Edge فيه أصوات عربي طبيعية جداً).
let currentAudio = null;

function loadVoices() { voices = speechSynthesis.getVoices(); }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

function stopSpeaking() {
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  charEl.classList.remove('speaking');
}
function speakingUI(on) {
  charEl.classList.toggle('speaking', on);
  status.textContent = on ? 'بتتكلم...' : 'جاهزة نتكلم 🎙️';
}
function cleanForSpeech(t) {
  return t.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').replace(/[*_#`~>]/g, '').replace(/\s+/g, ' ').trim();
}
function pickVoice() {
  const ar = voices.filter(v => v.lang.toLowerCase().startsWith('ar'));
  const score = v => (/natural|online/i.test(v.name) ? 4 : 0) + (v.lang === 'ar-EG' ? 2 : 0) + (/salma|hoda|female|laila|zariyah/i.test(v.name) ? 1 : 0);
  return ar.sort((a, b) => score(b) - score(a))[0];
}
function speakBrowser(text) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice();
  u.lang = v ? v.lang : 'ar-EG'; if (v) u.voice = v;
  u.rate = 0.97; u.pitch = 1;
  u.onstart = () => speakingUI(true);
  u.onend = u.onerror = () => speakingUI(false);
  speechSynthesis.speak(u);
}
async function speak(raw) {
  if (muted) return;
  stopSpeaking();
  const text = cleanForSpeech(raw);
  if (!text) return;
  if (WORKER_URL) {
    try {
      const r = await fetch(WORKER_URL.replace(/\/$/, '') + '/tts', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text })
      });
      if (!r.ok) throw new Error(r.status);
      const url = URL.createObjectURL(await r.blob());
      currentAudio = new Audio(url);
      currentAudio.onplay = () => speakingUI(true);
      currentAudio.onended = currentAudio.onerror = () => speakingUI(false);
      await currentAudio.play();
      return;
    } catch (e) { /* نرجع للصوت العادي */ }
  } else if (ELEVEN_KEY && ELEVEN_VOICE) {
    try {
      const r = await fetch("https://api.elevenlabs.io/v1/text-to-speech/" + encodeURIComponent(ELEVEN_VOICE) + "?output_format=mp3_44100_128", {
        method: 'POST',
        headers: { 'xi-api-key': ELEVEN_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text.slice(0, 600), model_id: "eleven_multilingual_v2", voice_settings: { stability: 0.45, similarity_boost: 0.75, style: 0.3 } })
      });
      if (!r.ok) throw new Error(r.status);
      currentAudio = new Audio(URL.createObjectURL(await r.blob()));
      currentAudio.onplay = () => speakingUI(true);
      currentAudio.onended = currentAudio.onerror = () => speakingUI(false);
      await currentAudio.play();
      return;
    } catch (e) { /* نرجع للصوت العادي */ }
  }
  speakBrowser(text);
}

muteBtn.onclick = () => {
  muted = !muted; muteBtn.textContent = muted ? '🔇' : '🔊';
  if (muted) stopSpeaking();
};

// ---- المايك (كلامك) ----
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null, listening = false;
if (SR) {
  rec = new SR(); rec.lang = 'ar-EG'; rec.interimResults = false;
  rec.onresult = e => { inp.value = e.results[0][0].transcript; go(); };
  rec.onend = () => { listening = false; micBtn.classList.remove('on'); };
  rec.onerror = () => { listening = false; micBtn.classList.remove('on'); };
} else { micBtn.style.display = 'none'; }

micBtn.onclick = () => {
  if (!rec) return;
  stopSpeaking();
  if (listening) { rec.stop(); return; }
  listening = true; micBtn.classList.add('on'); status.textContent = 'سامعاك...';
  rec.start();
};

// ---- الشات ----
add("أهلاً! أنا نور 👋 اضغط على المايك وكلمني.", 'b');

async function go() {
  const t = inp.value.trim();
  if (!t) return;
  inp.value = '';
  add(t, 'u'); history.push({ role: 'user', content: t });
  const b = add('...', 'b');
  btn.disabled = true; status.textContent = 'بتفكر...';
  try {
    if (!WORKER_URL && !API_KEY && GEMINI_KEY) {
      const payload = extra => JSON.stringify({
        systemInstruction: { parts: [{ text: SYS }] },
        contents: history.slice(-12).map(m => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
        generationConfig: Object.assign({ maxOutputTokens: 300 }, extra)
      });
      // نجرب موديلات وإعدادات تفكير أقل، ونرجع لأبسط واحد لو أي حاجة مش مدعومة
      const models = [GEMINI_MODEL, "gemini-4-hydrogen", "gemini-flash-latest"];
      const configs = [{ thinkingConfig: { thinkingLevel: "low" } }, { thinkingConfig: { thinkingBudget: 0 } }, {}];
      let r = null, lastErr = "";
      outer: for (const m of models) for (const c of configs) {
        r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + m + ":streamGenerateContent?alt=sse&key=" + encodeURIComponent(GEMINI_KEY), {
          method: "POST", headers: { "Content-Type": "application/json" }, body: payload(c)
        });
        if (r.ok) break outer;
        let d = {}; try { d = await r.json(); } catch (e) {}
        lastErr = (d.error && d.error.message) || r.status;
        if (r.status !== 400 && r.status !== 404) throw new Error(lastErr);
        r = null;
      }
      if (!r) throw new Error(lastErr || "Gemini مش متاح");
      const reader = r.body.getReader(), dec = new TextDecoder();
      let buf = "", text = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split("\n"); buf = lines.pop();
        for (const ln of lines) {
          if (!ln.startsWith("data:")) continue;
          try {
            const j = JSON.parse(ln.slice(5));
            text += (j.candidates?.[0]?.content?.parts || []).map(p => p.thought ? "" : (p.text || "")).join("");
            if (text) { b.textContent = text; msgs.scrollTop = msgs.scrollHeight; }
          } catch (e) {}
        }
      }
      text = text.trim();
      if (!text) throw new Error("رد فاضي من Gemini");
      b.textContent = text; history.push({ role: 'assistant', content: text });
      speak(text);
      return;
    }
    if (!WORKER_URL && !API_KEY) {
      // من غير أي مفتاح: خدمة مجانية خارجية (Pollinations)
      const r = await fetch("https://text.pollinations.ai/openai", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "openai", messages: [{ role: "system", content: SYS }, ...history.slice(-12)] })
      });
      if (!r.ok) throw new Error("الخدمة المجانية مش متاحة دلوقتي (" + r.status + ")");
      const d = await r.json();
      const text = (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content || "").trim();
      if (!text) throw new Error("رد فاضي من الخدمة");
      b.textContent = text; history.push({ role: 'assistant', content: text });
      speak(text);
      return;
    }
    const url = WORKER_URL || "https://api.anthropic.com/v1/messages";
    const headers = { "Content-Type": "application/json" };
    if (!WORKER_URL) {
      headers["x-api-key"] = API_KEY;
      headers["anthropic-version"] = "2023-06-01";
      headers["anthropic-dangerous-direct-browser-access"] = "true";
    }
    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({ model: MODEL, max_tokens: 400, system: SYS, messages: history })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || res.status);
    const text = data.content.map(i => i.text || "").join("");
    b.textContent = text; history.push({ role: 'assistant', content: text });
    speak(text);
  } catch (e) {
    console.error(e);
    b.textContent = 'نور مشغولة دلوقتي ⏳ جرّب كمان شوية.'; history.pop(); status.textContent = 'جاهزة نتكلم 🎙️';
  } finally { btn.disabled = false; }
}
btn.onclick = go;
inp.onkeydown = e => { if (e.key === 'Enter') go(); };

// ---- الإعدادات ----
const dlg = document.getElementById('dlg');
if (dlg) {
  const kG = document.getElementById('kG'), kA = document.getElementById('kA'), kE = document.getElementById('kE'), kV = document.getElementById('kV');
  const open = () => { kG.value = GEMINI_KEY; kA.value = API_KEY; kE.value = ELEVEN_KEY; kV.value = ELEVEN_VOICE; dlg.showModal(); };
  document.getElementById('settings').onclick = open;
  document.getElementById('closeDlg').onclick = () => dlg.close();
  document.getElementById('saveKeys').onclick = () => {
    GEMINI_KEY = kG.value.trim(); store.set("nour_gemini", GEMINI_KEY); API_KEY = kA.value.trim(); ELEVEN_KEY = kE.value.trim(); ELEVEN_VOICE = kV.value.trim();
    store.set("nour_anthropic", API_KEY); store.set("nour_eleven", ELEVEN_KEY); store.set("nour_voice", ELEVEN_VOICE);
    dlg.close();
  };
  if (WORKER_URL || EMBEDDED_KEY) document.getElementById('settings').style.display = 'none';  // النافذة بتفتح بس لما تدوس ⚙️
}

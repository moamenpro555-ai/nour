// ضع مفتاح Anthropic API هنا (من console.anthropic.com) - للتجربة الشخصية بس
const API_KEY = "ضع_المفتاح_هنا";
const MODEL = "claude-sonnet-5-5";
const SYS = "أنت سارة، شخصية افتراضية خيالية ودودة ومرحة (مش شخص حقيقي). بتتكلمي مع المستخدم بصوتك، فخلي ردودك قصيرة (جملة لثلاثة) وبالعامية المصرية، من غير رموز أو إيموجي أو قوائم.";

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
function loadVoices() { voices = speechSynthesis.getVoices(); }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

function speak(text) {
  if (muted || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ar-EG';
  const v = voices.find(v => v.lang === 'ar-EG') || voices.find(v => v.lang.startsWith('ar'));
  if (v) u.voice = v;
  u.rate = 1; u.pitch = 1.1;
  u.onstart = () => { charEl.classList.add('speaking'); status.textContent = 'بتتكلم...'; };
  u.onend = u.onerror = () => { charEl.classList.remove('speaking'); status.textContent = 'جاهزة نتكلم 🎙️'; };
  speechSynthesis.speak(u);
}

muteBtn.onclick = () => {
  muted = !muted; muteBtn.textContent = muted ? '🔇' : '🔊';
  if (muted) { speechSynthesis.cancel(); charEl.classList.remove('speaking'); }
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
  speechSynthesis.cancel(); charEl.classList.remove('speaking');
  if (listening) { rec.stop(); return; }
  listening = true; micBtn.classList.add('on'); status.textContent = 'سامعاك...';
  rec.start();
};

// ---- الشات ----
add("أهلاً! أنا سارة 👋 اضغط على المايك وكلمني.", 'b');

async function go() {
  const t = inp.value.trim();
  if (!t) return;
  inp.value = '';
  add(t, 'u'); history.push({ role: 'user', content: t });
  const b = add('...', 'b');
  btn.disabled = true; status.textContent = 'بتفكر...';
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({ model: MODEL, max_tokens: 400, system: SYS, messages: history })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || res.status);
    const text = data.content.map(i => i.text || "").join("");
    b.textContent = text; history.push({ role: 'assistant', content: text });
    speak(text);
  } catch (e) {
    b.textContent = 'حصلت مشكلة: ' + e.message; history.pop(); status.textContent = 'جاهزة نتكلم 🎙️';
  } finally { btn.disabled = false; }
}
btn.onclick = go;
inp.onkeydown = e => { if (e.key === 'Enter') go(); };

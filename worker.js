// Cloudflare Worker: بيخبي المفاتيح، وكل اللي يفتح الرابط يقدر يتكلم مع نور من غير مفتاح
// Secrets المطلوبة (Settings > Variables and Secrets): ANTHROPIC_KEY
// واختياري للصوت الطبيعي: ELEVEN_KEY و ELEVEN_VOICE_ID
const ALLOWED = "https://moamenpro555-ai.github.io";
const MODEL = "claude-sonnet-5-5";

export default {
  async fetch(req, env) {
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST" || req.headers.get("Origin") !== ALLOWED) return new Response("Forbidden", { status: 403 });
    let body;
    try { body = await req.json(); } catch (e) { return new Response("Bad request", { status: 400, headers: cors }); }

    if (new URL(req.url).pathname.endsWith("/tts")) {
      if (!env.ELEVEN_KEY || !env.ELEVEN_VOICE_ID) return new Response("No TTS", { status: 404, headers: cors });
      const t = await fetch("https://api.elevenlabs.io/v1/text-to-speech/" + env.ELEVEN_VOICE_ID + "?output_format=mp3_44100_128", {
        method: "POST",
        headers: { "xi-api-key": env.ELEVEN_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ text: String(body.text || "").slice(0, 500), model_id: "eleven_multilingual_v2",
          voice_settings: { stability: 0.45, similarity_boost: 0.75, style: 0.3 } })
      });
      return new Response(t.body, { status: t.status, headers: { ...cors, "Content-Type": "audio/mpeg" } });
    }

    // حماية من الاستخدام الزايد: نموذج ثابت، ردود قصيرة، ومحادثة محدودة الطول
    const messages = (Array.isArray(body.messages) ? body.messages : []).slice(-12)
      .map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content || "").slice(0, 1000) }));
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": env.ANTHROPIC_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: MODEL, max_tokens: 400, system: String(body.system || "").slice(0, 1500), messages })
    });
    return new Response(await r.text(), { status: r.status, headers: { ...cors, "Content-Type": "application/json" } });
  }
};

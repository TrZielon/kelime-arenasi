// api/claude.js — Vercel Serverless Function
// Ortam değişkenleri (Vercel → Settings → Environment Variables):
//   GEMINI_API_KEY          (zorunlu)
//   GEMINI_MODEL_QUALITY    (isteğe bağlı; varsayılan: gemini-3.5-flash-lite)
//   GEMINI_MODEL_FAST       (isteğe bağlı; varsayılan: gemini-3.5-flash-lite)
//   GEMINI_THINKING_BUDGET  (isteğe bağlı; yalnızca model destekliyorsa, ör. 0)
//   ALLOWED_ORIGINS         (isteğe bağlı, virgülle ayrılmış; boşsa herkes kullanabilir)
//   GROQ_API_KEY            (isteğe bağlı ama önerilir: metin istekleri çok daha hızlı Groq'ta çalışır,
//                            Groq dolarsa ya da hata verirse otomatik Gemini'ye geçilir; fotoğraflar hep Gemini'de)
//   GROQ_MODEL              (isteğe bağlı; varsayılan: openai/gpt-oss-120b)
//   GROQ_MODEL_FAST         (isteğe bağlı; varsayılan: openai/gpt-oss-20b)

const MODEL_QUALITY = process.env.GEMINI_MODEL_QUALITY || 'gemini-3.5-flash-lite';
const MODEL_FAST = process.env.GEMINI_MODEL_FAST || 'gemini-3.5-flash-lite';
const FALLBACK_MODELS = ['gemini-flash-latest', 'gemini-flash-lite-latest'];
const MAX_PROMPT = 60000;
const GROQ_MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
const GROQ_MODEL_FAST = process.env.GROQ_MODEL_FAST || 'openai/gpt-oss-20b';

// Groq (OpenAI uyumlu). Düşünmeyi düşük tutar, JSON istenirse JSON modunu açar.
async function groq(model, key, prompt, maxTokens, wantJson, deadline) {
  const left = deadline - Date.now();
  if (left < 4000) return { status: 504, text: '' };
  const body = { model, messages: [{ role: 'user', content: prompt }], temperature: wantJson ? 0.4 : 0.7, max_completion_tokens: Math.min(maxTokens, 16000), reasoning_effort: 'low' };
  if (wantJson && /json/i.test(prompt)) body.response_format = { type: 'json_object' };
  const go = async b => {
    const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), Math.min(left - 1500, 30000));
    try {
      const r = await fetch('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + key }, body: JSON.stringify(b), signal: ac.signal });
      const j = await r.json().catch(() => ({}));
      const text = (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || '';
      return { status: r.status, text, msg: (j.error && j.error.message) || '', trunc: !!(j.choices && j.choices[0] && j.choices[0].finish_reason === 'length') };
    } catch (e) { return { status: 504, text: '' }; } finally { clearTimeout(tm); }
  };
  let r = await go(body);
  // JSON modu ya da düşünme ayarı reddedilirse sade istekle bir kez daha
  if (r.status === 400) { delete body.response_format; delete body.reasoning_effort; r = await go(body); }
  return r;
}

function send(res, code, obj) { res.status(code).json(obj); }

function originOk(req) {
  // Yalnızca bu sitenin sayfalarından gelen isteklere izin ver (tarayıcılar POST isteğinde Origin gönderir).
  const list = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  const origin = req.headers.origin;
  if (!origin) return false;
  return list.includes(origin) || origin === 'https://' + req.headers.host;
}

const hits = new Map(), daily = new Map();
// Aynı IP'den dakikada ve günde en fazla bu kadar istek (sunucu örneği başına; kötüye kullanıma karşı ilk set).
function limited(ip, perMin, perDay) {
  const now = Date.now(), day = new Date().toISOString().slice(0, 10);
  const arr = (hits.get(ip) || []).filter(t => now - t < 60000);
  arr.push(now); hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  const d = daily.get(ip); const n = d && d.day === day ? d.n + 1 : 1; daily.set(ip, { day, n });
  if (daily.size > 20000) daily.clear();
  return arr.length > perMin || n > perDay;
}
const ipOf = req => String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'local';


// Günlük ücretsiz hak: Upstash Redis bağlıysa sunucuda sayılır (cihaz başına 10; liste hazırlama ayrı kotada 40; IP başına toplam 250).
// Ortam değişkenleri Vercel → Storage → Upstash bağlanınca kendiliğinden eklenir. Yoksa ya da hata verirse sınır uygulanmaz.
const FREE_PER_DEVICE = 10, LIST_PER_DEVICE = 40, FREE_PER_IP = 250;
const RURL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const RTOK = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
async function quota(dev, ip, kind) {
  if (!RURL || !RTOK) return { ok: true, left: null };
  const day = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10); // Türkiye günü
  const lst = kind === 'liste', kd = (lst ? 'q:l:' : 'q:d:') + day + ':' + dev, ki = 'q:i:' + day + ':' + ip, cap = lst ? LIST_PER_DEVICE : FREE_PER_DEVICE;
  try {
    const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), 2500);
    const r = await fetch(RURL.replace(/\/$/, '') + '/pipeline', { method: 'POST', headers: { authorization: 'Bearer ' + RTOK, 'content-type': 'application/json' },
      body: JSON.stringify([['INCR', kd], ['EXPIRE', kd, 172800], ['INCR', ki], ['EXPIRE', ki, 172800]]), signal: ac.signal });
    clearTimeout(tm);
    const j = await r.json();
    const nd = Number(j && j[0] && j[0].result), ni = Number(j && j[2] && j[2].result);
    if (!Number.isFinite(nd) || !Number.isFinite(ni)) return { ok: true, left: null };
    return { ok: nd <= cap && ni <= FREE_PER_IP, left: Math.max(0, cap - nd) };
  } catch (e) { return { ok: true, left: null }; }
}

// Vercel fonksiyonu 60 sn'de kesilir; tarayıcı (özellikle Safari) bağlantıyı "Load failed" diye düşürür.
// Bu yüzden toplam süreyi 50 sn'de tutuyoruz ve süre kalmadıysa yeni deneme başlatmıyoruz.
const BUDGET_MS = 50000;
async function gemini(model, key, prompt, maxTokens, image, ocr, wantJson, plain, deadline, scan, search) {
  const gen = { temperature: ocr ? 0 : wantJson ? 0.4 : 0.7, maxOutputTokens: maxTokens };
  const tb = process.env.GEMINI_THINKING_BUDGET;
  if (!plain) {
    // Düşünme süresini kısa tut: cümle ve paragraf üretimi çok daha hızlı biter
    if (tb !== undefined && tb !== '') gen.thinkingConfig = { thinkingBudget: Number(tb) };
    else if (/gemini-3/.test(model)) gen.thinkingConfig = { thinkingLevel: 'low' };
    else if (/2\.5-flash/.test(model)) gen.thinkingConfig = { thinkingBudget: 0 };
    if (ocr && image) gen.mediaResolution = scan ? 'MEDIA_RESOLUTION_MEDIUM' : 'MEDIA_RESOLUTION_HIGH';
    if (wantJson && !search) gen.responseMimeType = 'application/json';
  }
  const parts = image ? [{ inline_data: { mime_type: image.mime, data: image.data } }, { text: prompt }] : [{ text: prompt }];
  const body = { contents: [{ role: 'user', parts }], generationConfig: gen };
  // Güncel bilgi istenirse Google araması (kaynaklar yanıtla birlikte döner)
  if (search && !plain) body.tools = [{ google_search: {} }];
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  let status = 0, j = {};
  for (let attempt = 0; attempt < 3; attempt++) {
    const left = deadline - Date.now();
    if (left < 4000) return { status: status || 504, json: j, timeout: true };
    const ac = new AbortController();
    const tm = setTimeout(() => ac.abort(), left - 1500);
    try {
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify(body),
        signal: ac.signal,
      });
      status = r.status;
      j = await r.json().catch(() => ({}));
    } catch (e) {
      status = 504; j = {}; // zaman aşımı ya da bağlantı hatası
    } finally { clearTimeout(tm); }
    if (((status === 429 && !(search && !plain)) || status >= 500) && attempt < 2 && deadline - Date.now() > 15000) {
      await new Promise(res => setTimeout(res, 1200 * (attempt + 1)));
      continue;
    }
    break;
  }
  return { status, json: j };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return send(res, 405, { error: 'method' });
  if (!originOk(req)) return send(res, 403, { error: 'origin' });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return send(res, 500, { error: 'server_config' });
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'local';
  if (limited(ip, 40, 400)) return send(res, 429, { error: 'rate' });
  const dev = String(req.headers['x-ka-dev'] || '').replace(/[^\w-]/g, '').slice(0, 64) || 'ip-' + ip;
  const q = await quota(dev, ip, String(req.headers['x-ka-kind'] || ''));
  if (!q.ok) return send(res, 429, { error: 'quota' });
  if (q.left !== null) res.setHeader('x-ka-left', String(q.left));

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  body = body || {};
  const prompt = body.prompt;
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > MAX_PROMPT) {
    return send(res, 400, { error: 'prompt' });
  }

  let image = null;
  if (body.image) {
    const im = body.image;
    if (!im || typeof im.data !== 'string' || !/^image\/(jpeg|png|webp)$/.test(im.mime || '') || im.data.length > 4200000) {
      return send(res, 400, { error: 'image' });
    }
    image = { mime: im.mime, data: im.data };
  }
  const quick = body.tier === 'quick';
  const scan = body.mode === 'scan';
  const ocr = body.mode === 'ocr' || scan;
  const wantJson = !!body.json;
  const long = body.tier === 'long';
  // 'quality': Türkçe çeviri ve doğruluk gerektiren içerik. Önce Gemini (Türkçede daha güçlü), Groq yalnızca yedek.
  const quality = body.tier === 'quality';
  const search = !!body.search && !image;
  const maxTokens = scan ? 8192 : ocr ? 24000 : quick ? 4096 : long ? 16000 : 8192;
  const models = [...new Set(quick
    ? [MODEL_FAST, MODEL_QUALITY, ...FALLBACK_MODELS]
    : quality ? [MODEL_QUALITY, ...FALLBACK_MODELS, MODEL_FAST]
    : [MODEL_QUALITY, MODEL_FAST, ...FALLBACK_MODELS])];

  const deadline = Date.now() + BUDGET_MS;
  // 1) Hızlı yol: Groq (fotoğraf yoksa)
  const gk = process.env.GROQ_API_KEY;
  if (gk && !image && !quality && !search) {
    for (const gm of [...new Set(quick ? [GROQ_MODEL_FAST, GROQ_MODEL] : [GROQ_MODEL, GROQ_MODEL_FAST])]) {
      const r = await groq(gm, gk, prompt, maxTokens, wantJson, deadline);
      if (r.status === 200 && r.text.trim()) return send(res, 200, { text: r.text, truncated: r.trunc, via: 'groq' });
      if (deadline - Date.now() < 12000) break;
    }
  }
  // 2) Gemini (fotoğraflar ve Groq yedeği)
  let last = null, usedModel = '';
  const errs = [];
  for (const model of models) {
    if (last && deadline - Date.now() < 8000) break;
    let { status, json } = await gemini(model, key, prompt, maxTokens, image, ocr, wantJson, false, deadline, scan, search);
    let msg = (json && json.error && json.error.message) || '';
    // Model ek ayarları (çözünürlük, düşünme, JSON) desteklemiyorsa sade istekle tekrar dene
    if (status === 400 && (ocr || wantJson || search) && !/model/i.test(msg)) {
      ({ status, json } = await gemini(model, key, prompt, maxTokens, image, ocr, false, true, deadline, scan));
      msg = (json && json.error && json.error.message) || '';
    }
    usedModel = model;
    last = { status, json };
    if (status !== 200) errs.push(model + ' ' + status + ': ' + String(msg).slice(0, 90));
    if (status === 200) break;
    if (search && status === 429) break; // arama kotası yok: diğer modelleri boşuna yorma, aşağıda aramasız yazılır
    const modelProblem = status === 404 || (status === 400 && /model/i.test(msg));
    const busy = status === 429 || status >= 500; // kota dolduysa ya da model yoğunsa sıradaki modele geç
    if (!modelProblem && !busy) break;
  }

  let noSearch = false;
  if (search && last && last.status !== 200 && deadline - Date.now() > 10000) {
    // Google araması kotası yoksa ya da desteklenmiyorsa aramasız yaz (istemci bunu "genel bilgiyle" diye gösterir)
    const r = await gemini(MODEL_QUALITY, key, prompt, maxTokens, null, false, wantJson, false, deadline, false, false);
    if (r.status === 200) { last = r; noSearch = true; usedModel = MODEL_QUALITY; }
  }
  if (quality && gk && last && last.status !== 200 && deadline - Date.now() > 8000) {
    const r = await groq(GROQ_MODEL, gk, prompt, maxTokens, wantJson, deadline);
    if (r.status === 200 && r.text.trim()) return send(res, 200, { text: r.text, truncated: r.trunc, via: 'groq' });
  }
  const { status, json } = last;
  if (status === 429) return send(res, 429, { error: 'rate' });
  if (status === 504) return send(res, 503, { error: 'busy', detail: `${usedModel}: süre doldu` });
  if (status !== 200) {
    const emsg = String((json && json.error && json.error.message) || 'bilinmeyen hata').slice(0, 300);
    return send(res, 502, { error: 'upstream', detail: errs.length > 1 ? errs.join(' | ').slice(0, 600) : `${usedModel} (${status}): ${emsg}` });
  }

  const cand = json.candidates && json.candidates[0];
  const text = cand && cand.content && Array.isArray(cand.content.parts)
    ? cand.content.parts.filter(p => !p.thought).map(p => p.text || '').join('')
    : '';
  if (!text.trim()) {
    const why = (cand && cand.finishReason) || (json.promptFeedback && json.promptFeedback.blockReason) || 'boş yanıt';
    return send(res, 502, { error: 'upstream', detail: `${usedModel}: boş yanıt (${why})` });
  }
  const out = { text, truncated: !!(cand && cand.finishReason === 'MAX_TOKENS') };
  const g = search && cand && cand.groundingMetadata;
  if (g) out.ground = { groundingChunks: (g.groundingChunks || []).slice(0, 12), searchEntryPoint: g.searchEntryPoint ? { renderedContent: String(g.searchEntryPoint.renderedContent || '').slice(0, 20000) } : undefined };
  return send(res, 200, out);
}

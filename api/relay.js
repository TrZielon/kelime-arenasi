// Kullanıcının kendi yapay zekâ kodunu (API anahtarı) tarayıcıdan doğrudan bağlanmaya izin vermeyen
// servislere iletir. Kod hiçbir yere yazılmaz ve günlüğe kaydedilmez; yalnızca bu tek isteği iletmek için kullanılır.
// Açık bir vekil (proxy) olmasın diye yalnızca aşağıdaki adreslere ve yollara izin verilir.
const BASES = {
  openai: 'https://api.openai.com/v1',
  deepseek: 'https://api.deepseek.com',
  xai: 'https://api.x.ai/v1',
  mistral: 'https://api.mistral.ai/v1',
  openrouter: 'https://openrouter.ai/api/v1',
  groq: 'https://api.groq.com/openai/v1',
  cohere: 'https://api.cohere.ai/compatibility/v1',
  sambanova: 'https://api.sambanova.ai/v1',
  nvidia: 'https://integrate.api.nvidia.com/v1',
  cerebras: 'https://api.cerebras.ai/v1',
  anthropic: 'https://api.anthropic.com/v1'
};
const PATHS = new Set(['/chat/completions', '/models', '/messages']);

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

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.statusCode = 405; return res.end('{}'); }
  if (!originOk(req)) { res.statusCode = 403; return res.end(JSON.stringify({ error: { message: 'origin' } })); }
  if (limited(ipOf(req), 60, 2000)) { res.statusCode = 429; return res.end(JSON.stringify({ error: { message: 'Çok sık istek gönderildi, biraz bekle.' } })); }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = null; } }
  if (!body || typeof body !== 'object') { res.statusCode = 400; return res.end(JSON.stringify({ error: { message: 'bad request' } })); }
  const { prov, key, path, payload } = body;
  const base = BASES[prov];
  if (!base || !PATHS.has(path) || typeof key !== 'string' || key.length < 8 || key.length > 400 || /\s/.test(key)) {
    res.statusCode = 400; return res.end(JSON.stringify({ error: { message: 'bad request' } }));
  }
  const get = path === '/models';
  if (!get && (!payload || JSON.stringify(payload).length > 600000)) { res.statusCode = 413; return res.end(JSON.stringify({ error: { message: 'too large' } })); }
  const headers = { 'content-type': 'application/json' };
  if (prov === 'anthropic') { headers['x-api-key'] = key; headers['anthropic-version'] = '2023-06-01'; }
  else headers.authorization = 'Bearer ' + key;
  if (prov === 'openrouter') { headers['HTTP-Referer'] = 'https://pharosapp.vercel.app'; headers['X-Title'] = 'Pharos'; }
  const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), 55000);
  try {
    const r = await fetch(base + path, { method: get ? 'GET' : 'POST', headers, body: get ? undefined : JSON.stringify(payload), signal: ac.signal });
    const text = await r.text();
    res.statusCode = r.status; res.setHeader('content-type', 'application/json');
    return res.end(text || '{}');
  } catch (e) {
    res.statusCode = e.name === 'AbortError' ? 504 : 502;
    return res.end(JSON.stringify({ error: { message: e.name === 'AbortError' ? 'timeout' : 'upstream unreachable' } }));
  } finally { clearTimeout(tm); }
}

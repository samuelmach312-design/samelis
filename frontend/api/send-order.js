export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { return res.status(200).end(); }
  if (req.method !== 'POST') { return res.status(405).json({ error: 'Method not allowed' }); }
  try {
    let body = req.body;
    if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
    if (!body || typeof body !== 'object') body = {};
    let textToSend = body.message || body.text || '';
    if (!textToSend) textToSend = 'NEW SAMELIS ORDER - (empty message)';
    if (textToSend.length > 900) textToSend = textToSend.slice(0, 900) + '...';
    const cbUrl = 'https://api.callmebot.com/whatsapp.php?phone=254748440035&text=' + encodeURIComponent(textToSend) + '&apikey=2032902';
    let r = await fetch(cbUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    let t = await r.text();
    console.log('Direct CallMeBot:', r.status, t.slice(0, 200));
    if (r.status === 403) {
      const proxyUrl = 'https://api.allorigins.win/raw?url=' + encodeURIComponent(cbUrl);
      r = await fetch(proxyUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      t = await r.text();
      console.log('Proxy CallMeBot:', r.status, t.slice(0, 200));
    }
    if (r.status === 200) { return res.status(200).json({ ok: true, viaProxy: t.includes('Message queued') }); }
    else { return res.status(500).json({ ok: false, callmebotStatus: r.status, callmebotBody: t.slice(0, 500) }); }
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
}

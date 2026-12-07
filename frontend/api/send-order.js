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
    if (!textToSend) textToSend = 'NEW SAMELIS ORDER - (empty)';
    if (textToSend.length > 900) textToSend = textToSend.slice(0, 900) + '...';
    const cbUrl = 'https://api.callmebot.com/whatsapp.php?phone=254748440035&text=' + encodeURIComponent(textToSend) + '&apikey=2032902';
    const attempts = [
      cbUrl,
      'https://corsproxy.io/?url=' + encodeURIComponent(cbUrl),
      'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(cbUrl)
    ];
    let lastStatus = 0; let lastBody = '';
    for (let i = 0; i < attempts.length; i++) {
      try {
        const r = await fetch(attempts[i], { headers: { 'User-Agent': 'Mozilla/5.0' } });
        const t = await r.text();
        console.log('Attempt ' + i + ':', r.status, t.slice(0, 200));
        lastStatus = r.status; lastBody = t;
        if (r.status === 200 && (t.includes('Message queued') || t.includes('queued') || t.includes('Message to'))) {
          return res.status(200).json({ ok: true, attempt: i });
        }
        if (r.status === 200) {
          return res.status(200).json({ ok: true, attempt: i, note: t.slice(0, 200) });
        }
      } catch (e) { console.log('Attempt ' + i + ' error:', e.message); lastBody = e.message; }
    }
    return res.status(500).json({ ok: false, callmebotStatus: lastStatus, callmebotBody: lastBody.slice(0, 500) });
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
}

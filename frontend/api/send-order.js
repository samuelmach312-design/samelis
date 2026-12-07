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
    if (!textToSend) {
      textToSend = 'NEW SAMELIS ORDER - (empty message from Checkout)';
    }
    // CallMeBot URL limit - keep under 900 chars, keep TOTAL + order number
    if (textToSend.length > 900) {
      textToSend = textToSend.slice(0, 900) + '... (truncated)';
    }
    const url = 'https://api.callmebot.com/whatsapp.php?phone=254748440035&text=' + encodeURIComponent(textToSend) + '&apikey=2032902';
    const r = await fetch(url);
    const t = await r.text();
    console.log('CallMeBot status:', r.status, t.slice(0, 500));
    if (r.status === 200) { return res.status(200).json({ ok: true }); }
    else { return res.status(500).json({ ok: false, callmebotStatus: r.status, callmebotBody: t.slice(0, 500), sentLength: textToSend.length }); }
  } catch (e) {
    console.error('send-order error:', e);
    return res.status(500).json({ ok: false, error: e.message, stack: String(e.stack).slice(0, 500) });
  }
}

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
    let textToSend = '';
    if (body.message && typeof body.message === 'string' && body.message.trim() !== '') {
      textToSend = body.message;
    } else if (body.text && typeof body.text === 'string') {
      textToSend = body.text;
    } else {
      const o = body.order || {};
      const c = body.customer || {};
      const pick = (...keys) => {
        for (const k of keys) {
          if (body[k] !== undefined && body[k] !== '') return body[k];
          if (o[k] !== undefined && o[k] !== '') return o[k];
          if (c[k] !== undefined && c[k] !== '') return c[k];
        }
        return '';
      };
      const orderNumber = pick('orderNumber', 'orderId', 'id');
      const total = pick('total', 'amount');
      const name = pick('name', 'customerName');
      const phone = pick('phone', 'customerPhone');
      const location = pick('location', 'deliveryLocation');
      const items = body.items || o.items || [];
      const lines = ['NEW SAMELIS ORDER', ''];
      if (orderNumber) lines.push('Order: ' + orderNumber);
      if (total) lines.push('Total: KES ' + total);
      lines.push('');
      if (name) lines.push('Name: ' + name);
      if (phone) lines.push('Phone: ' + phone);
      if (location) lines.push('Location: ' + location);
      lines.push('', 'Items:');
      if (Array.isArray(items)) items.forEach((it) => { lines.push('- ' + (it.name || it.title || 'Item') + ' x' + (it.qty || it.quantity || 1)); });
      lines.push('', 'Payment: M-Pesa Till 6880156 - Customer tapped I Have Paid');
      textToSend = lines.join('\n');
    }
    const url = 'https://api.callmebot.com/whatsapp.php?phone=254748440035&text=' + encodeURIComponent(textToSend) + '&apikey=2032902';
    const r = await fetch(url);
    const t = await r.text();
    if (r.status === 200) { return res.status(200).json({ ok: true }); }
    else { return res.status(500).json({ ok: false, error: 'CallMeBot returned ' + r.status }); }
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
}

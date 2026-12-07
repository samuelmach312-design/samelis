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
    const order = body.order || body || {};
    const customer = body.customer || order.customer || {};
    const items = body.items || order.items || [];
    const total = body.total || order.total || '';
    const lines = [];
    lines.push('NEW SAMELIS ORDER');
    lines.push('');
    if (order.orderNumber) lines.push('Order: ' + order.orderNumber);
    if (total) lines.push('Total: KES ' + total);
    lines.push('');
    if (customer.name) lines.push('Name: ' + customer.name);
    if (customer.phone) lines.push('Phone: ' + customer.phone);
    if (customer.location) lines.push('Location: ' + customer.location);
    if (customer.address) lines.push('Address: ' + customer.address);
    lines.push('');
    lines.push('Items:');
    if (Array.isArray(items)) {
      items.forEach((it) => {
        const name = it.name || it.title || 'Item';
        const qty = it.qty || it.quantity || 1;
        const price = it.price || '';
        lines.push('- ' + name + ' x' + qty + (price ? ' - KES ' + price : ''));
      });
    }
    lines.push('');
    lines.push('Payment: M-Pesa Till 6880156 - Customer tapped I Have Paid');
    const text = encodeURIComponent(lines.join('\n'));
    const url = 'https://api.callmebot.com/whatsapp.php?phone=254748440035&text=' + text + '&apikey=2032902';
    const r = await fetch(url);
    const t = await r.text();
    if (r.status === 200) { return res.status(200).json({ ok: true }); }
    else { return res.status(500).json({ ok: false, error: 'CallMeBot returned ' + r.status }); }
  } catch (e) {
    return res.status(500).json({ ok: false, error: e.message });
  }
}

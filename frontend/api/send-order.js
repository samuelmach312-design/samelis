export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  try {
    const { message } = req.body || {}
    if (!message) return res.status(400).json({ error: 'Missing message' })
    const phone = '254748440035'
    const apikey = '2032902'
    const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${encodeURIComponent(message)}&apikey=${apikey}`
    const r = await fetch(url)
    const text = await r.text().catch(() => '')
    console.log('CallMeBot status:', r.status, text.slice(0, 200))
    if (!r.ok) {
      return res.status(502).json({ error: 'CallMeBot failed', status: r.status, detail: text.slice(0, 500) })
    }
    return res.status(200).json({ ok: true, detail: text.slice(0, 500) })
  } catch (e) {
    console.error('send-order error:', e)
    return res.status(500).json({ error: e.message || 'Server error' })
  }
}

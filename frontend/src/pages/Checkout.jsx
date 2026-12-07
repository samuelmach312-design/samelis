import { useState, useMemo } from "react"
import { Link, useNavigate } from "react-router-dom"

// === CALLMEBOT SETUP ===
// 1. On YOUR phone (0748 440 035), send this WhatsApp message to +34 644 10 55 84:
//    "I allow callmebot to send me messages"
// 2. CallMeBot will reply with your apikey, e.g. 1234567
// 3. Keep the phone as 254748440035 (no + , no 0 at start)
const CALLMEBOT_PHONE = "254748440035"
const CALLMEBOT_APIKEY = "2032902"

function getCart() {
  try { return JSON.parse(localStorage.getItem('samelis_cart') || '[]') } catch { return [] }
}
function getPrice(p) {
  return Number(p.price ?? p.amount ?? 0) || 0
}
function getQty(p) {
  return Number(p.qty ?? p.quantity ?? 1) || 1
}

export default function CheckoutPage() {
  const navigate = useNavigate()
  const [cart] = useState(getCart())
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [location, setLocation] = useState('')
  const [delivery, setDelivery] = useState('nairobi')
  const [payment, setPayment] = useState('mpesa')
  const [note, setNote] = useState('')
  const [placed, setPlaced] = useState(null)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const subtotal = useMemo(() => cart.reduce((s, p) => s + getPrice(p) * getQty(p), 0), [cart])
  const deliveryFee = delivery === 'nairobi' ? 0 : delivery === 'outside' ? 300 : 0
  const total = subtotal + deliveryFee
  const orderCode = useMemo(() => 'ORD-' + Date.now(), [])

  const placeOrder = (e) => {
    e.preventDefault()
    if (!name.trim()) return setError('Please enter your full name.')
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) return setError('Please enter a valid phone number, e.g. 0748 440 035.')
    if (!location.trim()) return setError('Please enter your delivery location / estate.')
    setError('')
    const order = { code: orderCode, name: name.trim(), phone: phone.trim(), location: location.trim(), delivery, payment, note, items: cart, total, date: new Date().toISOString() }
    const orders = JSON.parse(localStorage.getItem('samelis_orders') || '[]')
    localStorage.setItem('samelis_orders', JSON.stringify([...orders, order]))
    setPlaced(order)
  }

  // FIXED: Send via Vercel server function first, fall back to wa.me if CallMeBot is blocked from Vercel IP
  const sendViaCallMeBot = async () => {
    if (!placed) return
    if (!CALLMEBOT_APIKEY || CALLMEBOT_APIKEY === "PASTE_YOUR_APIKEY_HERE") {
      setError('CallMeBot apikey not set yet. Send "I allow callmebot to send me messages" to +34 644 10 55 84 on WhatsApp, copy the apikey, and paste it in Checkout.jsx.')
      return
    }
    setSending(true)
    setError('')
    const msg = `NEW SAMELIS ORDER ${placed.code}\nName: ${placed.name}\nPhone: ${placed.phone}\nLocation: ${placed.location}\nDelivery: ${placed.delivery === 'nairobi' ? 'Nairobi Same-Day (Free)' : placed.delivery === 'outside' ? 'Outside Nairobi (KES 300)' : 'Pickup in Chuka (Free)'}\nPayment: ${placed.payment === 'mpesa' ? 'M-Pesa Till 6880156' : 'Cash on Delivery'}\nNote: ${placed.note || '-'}\nItems:\n${placed.items.map(p => `- ${p.name} x${getQty(p)} - KES ${(getPrice(p) * getQty(p)).toLocaleString()}`).join('\n')}\nSubtotal: KES ${subtotal.toLocaleString()}\nDelivery: KES ${deliveryFee.toLocaleString()}\nTOTAL: KES ${placed.total.toLocaleString()}\nCustomer says: I have paid via M-Pesa. Please confirm.`
    try {
      // 1) Try server function - server calls CallMeBot, browser never touches CallMeBot directly
      const r = await fetch(`/api/send-order`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: msg }) })
      if (!r.ok) throw new Error(`Server send failed: ${r.status}`)
      // Clear cart only AFTER server confirms
      localStorage.setItem('samelis_cart', JSON.stringify([]))
      window.dispatchEvent(new Event('samelis-cart-updated'))
      setSent(true)
    } catch (err) {
      // 2) Fallback - CallMeBot blocked from Vercel IP (403) or proxy down: open wa.me with order pre-filled
      // Customer taps Send in WhatsApp, order still arrives. No order is lost.
      const waUrl = `https://wa.me/${CALLMEBOT_PHONE}?text=${encodeURIComponent(msg)}`
      window.open(waUrl, '_blank')
      localStorage.setItem('samelis_cart', JSON.stringify([]))
      window.dispatchEvent(new Event('samelis-cart-updated'))
      setSent(true)
      setError('')
    } finally {
      setSending(false)
    }
  }

  if (cart.length === 0 && !placed) {
    return (
      <div className="legit-page">
        <div className="section" style={{ textAlign: 'center', padding: '48px 0' }}>
          <h2>Checkout</h2>
          <p>Your cart is empty.</p>
          <Link to="/products" className="btn-black" style={{ display: 'inline-block', marginTop: 12 }}>Continue Shopping</Link>
        </div>
      </div>
    )
  }

  if (placed) {
    return (
      <div className="legit-page">
        <div className="section" style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontSize: 48 }}>✓</div>
          <h2>Order Placed - {placed.code}</h2>
          {!sent ? (
            <>
              <p>Thank you, {placed.name}. We received your order.</p>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16, textAlign: 'left', marginTop: 16 }}>
                <p><b>Total to pay: KES {placed.total.toLocaleString()}</b></p>
                <p>{placed.payment === 'mpesa' ? 'Pay via M-Pesa Buy Goods - Till 6880156, then tap I Have Paid below.' : 'Pay cash on delivery. Please have KES ' + placed.total.toLocaleString() + ' ready.'}</p>
                <p>Delivery: {placed.location} - {placed.delivery === 'nairobi' ? 'Same-day, Free' : placed.delivery === 'outside' ? 'KES 300' : 'Pickup in Chuka, Free'}</p>
                <p>We will call / WhatsApp you on {placed.phone} to confirm.</p>
                <p style={{ fontSize: 12, color: '#64748b' }}>Go to M-Pesa &gt; Lipa Na M-Pesa &gt; Buy Goods &gt; Till 6880156 &gt; Amount {placed.total.toLocaleString()} &gt; PIN</p>
              </div>
              {error && <p style={{ color: '#dc2626', background: '#fef2f2', border: '1px solid #fecaca', padding: 10, borderRadius: 8, marginTop: 12 }}>{error}</p>}
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 16, flexWrap: 'wrap' }}>
                <button onClick={sendViaCallMeBot} disabled={sending} className="btn-black">{sending ? 'Sending...' : "I've Paid - Notify SAMELIS"}</button>
                <Link to="/" className="btn-white">Back to Home</Link>
              </div>
              <p style={{ fontSize: 12, color: '#64748b', marginTop: 8 }}>Tapping I Have Paid sends the order to SAMELIS on WhatsApp. If automatic send is blocked, WhatsApp will open with your order pre-filled — just tap Send.</p>
            </>
          ) : (
            <>
              <p>Thank you, {placed.name}. Your payment notification was sent to SAMELIS on WhatsApp.</p>
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 12, padding: 16, marginTop: 16 }}>
                <p><b>Order {placed.code} - KES {placed.total.toLocaleString()}</b></p>
                <p>SAMELIS will confirm your M-Pesa payment and arrange delivery to {placed.location}.</p>
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 16 }}>
                <button onClick={() => navigate('/')} className="btn-black">Back to Home</button>
              </div>
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="legit-page">
      <div className="section">
        <div className="section-head"><h2>Checkout</h2><span>Step 1 of 1 - Delivery &amp; Payment</span></div>
        <form onSubmit={placeOrder} style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20, alignItems: 'start' }} className="checkout-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
              <h3 style={{ margin: '0 0 12px' }}>1. Your Details</h3>
              <label style={{ display: 'block', fontSize: 13, marginBottom: 4 }}>Full Name *</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Samuel Macharia" style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: 8, marginBottom: 12 }} />
              <label style={{ display: 'block', fontSize: 13, marginBottom: 4 }}>Phone Number *</label>
              <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g. 0748 440 035" inputMode="tel" style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: 8, marginBottom: 12 }} />
              <label style={{ display: 'block', fontSize: 13, marginBottom: 4 }}>Delivery Location / Estate *</label>
              <input value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Roysambu, Nairobi / Chuka Town" style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: 8 }} />
            </div>

            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
              <h3 style={{ margin: '0 0 12px' }}>2. Delivery Method</h3>
              {[
                ['nairobi', 'Nairobi Same-Day', 'Free - Delivered today'],
                ['outside', 'Outside Nairobi', 'KES 300 - 1-2 days'],
                ['pickup', 'Pickup in Chuka', 'Free - Chuka Town, behind Coop Bank'],
              ].map(([val, title, sub]) => (
                <label key={val} style={{ display: 'flex', gap: 10, padding: '10px 0', borderBottom: '1px solid #f1f5f9', cursor: 'pointer' }}>
                  <input type="radio" name="delivery" checked={delivery === val} onChange={() => setDelivery(val)} />
                  <span><b>{title}</b><br /><span style={{ color: '#64748b', fontSize: 13 }}>{sub}</span></span>
                </label>
              ))}
            </div>

            <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16 }}>
              <h3 style={{ margin: '0 0 12px' }}>3. Payment Method</h3>
              <label style={{ display: 'flex', gap: 10, padding: '10px 0', borderBottom: '1px solid #f1f5f9', cursor: 'pointer' }}>
                <input type="radio" name="payment" checked={payment === 'mpesa'} onChange={() => setPayment('mpesa')} />
                <span><b>M-Pesa - Till 6880156 (Buy Goods)</b><br /><span style={{ color: '#64748b', fontSize: 13 }}>Pay after placing order. We confirm on WhatsApp.</span></span>
              </label>
              <label style={{ display: 'flex', gap: 10, padding: '10px 0', cursor: 'pointer' }}>
                <input type="radio" name="payment" checked={payment === 'cod'} onChange={() => setPayment('cod')} />
                <span><b>Cash on Delivery</b><br /><span style={{ color: '#64748b', fontSize: 13 }}>Pay when your order arrives. Nairobi only.</span></span>
              </label>
              <label style={{ display: 'block', fontSize: 13, marginTop: 12, marginBottom: 4 }}>Order Note (optional)</label>
              <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="e.g. Call on arrival, size 42, etc." rows={2} style={{ width: '100%', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: 8 }} />
            </div>
            {error && <p style={{ color: '#dc2626', background: '#fef2f2', border: '1px solid #fecaca', padding: 10, borderRadius: 8 }}>{error}</p>}
          </div>

          <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 16, position: 'sticky', top: 90 }}>
            <h3 style={{ margin: '0 0 12px' }}>Order Summary ({cart.length} items)</h3>
            {cart.map((p, i) => (
              <div key={`${p.id}-${i}`} style={{ display: 'flex', gap: 10, padding: '8px 0', borderBottom: '1px solid #f1f5f9' }}>
                <img src={p.img || p.image || p.image_url} alt={p.name} style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 8 }} />
                <div style={{ flex: 1 }}><div style={{ fontSize: 13, fontWeight: 600 }}>{p.name} x {getQty(p)}</div><div style={{ color: '#64748b', fontSize: 12 }}>{p.cat}</div></div>
                <div style={{ fontWeight: 700 }}>KES {(getPrice(p) * getQty(p)).toLocaleString()}</div>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', fontSize: 14 }}><span>Subtotal</span><span>KES {subtotal.toLocaleString()}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', fontSize: 14, borderTop: '1px solid #f1f5f9' }}><span>Delivery</span><span>{deliveryFee === 0 ? 'FREE' : `KES ${deliveryFee.toLocaleString()}`}</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', fontSize: 16, fontWeight: 800, borderTop: '1px solid #e2e8f0' }}><span>Total</span><span>KES {total.toLocaleString()}</span></div>
            <button type="submit" className="btn-black" style={{ width: '100%', marginTop: 8 }}>Place Order - KES {total.toLocaleString()}</button>
            <Link to="/cart" className="btn-white" style={{ display: 'block', textAlign: 'center', marginTop: 8 }}>Back to Cart</Link>
            <p style={{ fontSize: 12, color: '#64748b', textAlign: 'center', marginTop: 10 }}>Secure checkout | Trusted Like Family | WhatsApp 0748 440 035</p>
          </div>
        </form>
      </div>
    </div>
  )
}

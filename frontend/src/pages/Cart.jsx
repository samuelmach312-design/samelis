import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"

function getCart() {
  try { return JSON.parse(localStorage.getItem('samelis_cart') || '[]') } catch { return [] }
}

export default function Cart() {
  const navigate = useNavigate()
  const [cart, setCart] = useState(getCart())

  useEffect(() => {
    const sync = () => setCart(getCart())
    window.addEventListener('samelis-cart-updated', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('samelis-cart-updated', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const save = (next) => {
    localStorage.setItem('samelis_cart', JSON.stringify(next))
    setCart(next)
    window.dispatchEvent(new Event('samelis-cart-updated'))
  }

  const changeQty = (index, delta) => {
    const next = cart.map((item, i) => {
      if (i !== index) return item
      const qty = Math.max(1, (item.qty || 1) + delta)
      return { ...item, qty }
    })
    save(next)
  }

  const removeItem = (index) => save(cart.filter((_, i) => i !== index))
  const clearCart = () => save([])

  const count = cart.reduce((s, i) => s + (i.qty || 1), 0)
  const total = cart.reduce((s, i) => s + (Number(i.price) || 0) * (i.qty || 1), 0)

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto p-10 text-center py-20">
        <p className="text-6xl mb-4">Cart</p>
        <h2 className="font-black text-2xl">Cart empty</h2>
        <p className="text-gray-500 mt-2">Add some products to get started.</p>
        <Link to="/products" className="mt-4 inline-block bg-black text-white px-6 py-2.5 rounded-full font-bold">Continue Shopping</Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 grid md:grid-cols-3 gap-4 bg-gray-50 min-h-screen">
      <div className="md:col-span-2 space-y-3">
        {cart.map((item, i) => {
          const qty = item.qty || 1
          const img = item.img || item.image || item.image_url || '/logo.png'
          return (
            <div key={`${item.id || item.name}-${i}`} className="bg-white rounded-xl border border-gray-100 p-4 flex gap-4 items-center">
              <img src={img} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
              <div className="flex-1">
                <h3 className="font-semibold text-base leading-tight">{item.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{item.cat || 'SAMELIS'} | Genuine</p>
                <div className="flex items-center gap-2 mt-3">
                  <button onClick={() => changeQty(i, -1)} className="w-8 h-8 rounded-lg border flex items-center justify-center">-</button>
                  <span className="w-6 text-center text-sm">{qty}</span>
                  <button onClick={() => changeQty(i, 1)} className="w-8 h-8 rounded-lg border flex items-center justify-center">+</button>
                </div>
              </div>
              <div className="text-right">
                <button onClick={() => removeItem(i)} className="text-gray-400 hover:text-red-500 ml-auto block mb-2 text-sm">Remove</button>
                <div className="font-bold text-base">KSh {(item.price * qty).toLocaleString()}</div>
                <div className="text-sm text-gray-500">KSh {Number(item.price).toLocaleString()} each</div>
              </div>
            </div>
          )
        })}
        <button onClick={clearCart} className="text-sm text-gray-500 underline">Clear cart</button>
      </div>

      <div className="bg-white rounded-xl border p-5 h-fit sticky top-24">
        <h3 className="font-black text-lg mb-4">Order Summary</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between text-gray-600"><span>Subtotal ({count} item{count === 1 ? '' : 's'})</span><span className="text-black font-medium">KSh {total.toLocaleString()}</span></div>
          <div className="flex justify-between text-gray-600"><span>Shipping</span><span className="text-green-600 font-medium">Free in Nairobi</span></div>
          <div className="flex justify-between text-gray-600"><span>Delivery</span><span>Same-day Nairobi</span></div>
        </div>
        <div className="border-t my-4"></div>
        <div className="flex justify-between font-black text-lg mb-5"><span>Total</span><span>KSh {total.toLocaleString()}</span></div>
        <button onClick={() => navigate('/checkout')} className="w-full bg-gray-900 text-white py-3.5 rounded-xl font-bold text-sm">Proceed to Checkout</button>
        <Link to="/products" className="block text-center mt-3 text-sm text-gray-600">Continue Shopping</Link>
        <div className="mt-4 bg-orange-50 text-center py-2 rounded-lg text-sm">Till <b className="text-orange-600">6880156</b> SAMELIS</div>
      </div>
    </div>
  )
}

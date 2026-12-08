import { useState } from "react"
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import CheckoutPage from "./pages/Checkout"; import LoginPage from "./pages/Login"; import SignupPage from "./pages/Signup"; import CartPage from "./pages/Cart"; import Header from "./components/Header"; import Preloader from "./components/Preloader"; import { AuthProvider } from "./context/AuthContext";
import "./App.css"

const PRODUCTS = [
  { id: 1, name: "【entity-Nike¦canonical_name=Nike】 Air Zoom Flyknit - Maroon", price: 3999, oldPrice: 5499, cat: "Sneakers", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80&auto=format&fit=crop" },
  { id: 2, name: "【entity-Adidas¦canonical_name=Adidas】 UltraBoost - Black", price: 4499, oldPrice: 5999, cat: "Sneakers", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80&auto=format&fit=crop" },
  { id: 3, name: "Air Max Sneaker - White", price: 3799, oldPrice: 4999, cat: "Sneakers", img: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&q=80&auto=format&fit=crop" },
  { id: 4, name: "Official Leather Chelsea Boot", price: 5500, oldPrice: 7000, cat: "Boots", img: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&q=80&auto=format&fit=crop" },
  { id: 5, name: "Classic Slides - Comfort", price: 1499, oldPrice: 1999, cat: "Slides", img: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=800&q=80&auto=format&fit=crop" },
  { id: 6, name: "Leather Belt - Genuine", price: 999, oldPrice: 1499, cat: "Belts", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80&auto=format&fit=crop" },
  { id: 7, name: "Mens Casual Shirt - White", price: 1999, oldPrice: 2999, cat: "Shirts", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80&auto=format&fit=crop" },
  { id: 8, name: "Mens Denim Jacket - Blue", price: 3499, oldPrice: 4999, cat: "Jackets", img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80&auto=format&fit=crop" },
  { id: 9, name: "Non-Stick Cookware Set - 5pc", price: 4999, oldPrice: 6999, cat: "Cookware", img: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&q=80&auto=format&fit=crop" },
  { id: 10, name: "Kitchen Knife Set - 6pc", price: 2499, oldPrice: 3499, cat: "Utensils", img: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=800&q=80&auto=format&fit=crop" },
  { id: 11, name: "Food Storage Containers - 8pc", price: 1799, oldPrice: 2499, cat: "Storage", img: "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=800&q=80&auto=format&fit=crop" },
  { id: 12, name: "Electric Kettle - 1.7L", price: 2999, oldPrice: 3999, cat: "Appliances", img: "https://images.unsplash.com/photo-1594213114663-d94db9b17125?w=800&q=80&auto=format&fit=crop" },
  { id: 13, name: "Wireless Earbuds - Black", price: 2499, oldPrice: 3499, cat: "Audio", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80&auto=format&fit=crop" },
  { id: 14, name: "Bluetooth Speaker - Portable", price: 3299, oldPrice: 4499, cat: "Audio", img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80&auto=format&fit=crop" },
  { id: 15, name: "Smart Watch - Fitness", price: 4999, oldPrice: 6999, cat: "Accessories", img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80&auto=format&fit=crop" },
  { id: 16, name: "Phone Charger - Fast 25W", price: 1299, oldPrice: 1999, cat: "Accessories", img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&q=80&auto=format&fit=crop" },
  { id: 17, name: "Wireless Headphones - Over Ear", price: 3999, oldPrice: 5499, cat: "Audio", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop" },
  { id: 18, name: "LED Desk Lamp - USB", price: 1499, oldPrice: 2199, cat: "Home", img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80&auto=format&fit=crop" },
]

function Home() {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter)
  const addToCart = (p) => {
    const cart = JSON.parse(localStorage.getItem('samelis_cart') || '[]')
    localStorage.setItem('samelis_cart', JSON.stringify([...cart, p]))
    window.dispatchEvent(new Event('samelis-cart-updated'))
  }

  return (
    <div className="legit-page">
      {/* Hero */}
      <div className="hero">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-badge">🔥 NEW DROP • SAMELIS VERIFIED</div>
            <h1 className="hero-title">SAMELIS<br/>COLLECTION</h1>
            <p className="hero-sub">Trusted Like Family - Till 6880156<br/>100% Genuine Shoes • Same-day Nairobi</p>
            <div className="hero-ctas">
              <Link to="/products" className="btn-black">Shop Now →</Link>
              <a href="https://wa.me/254748440035" className="btn-white">WhatsApp Us</a>
            </div>
            <div className="hero-trust">
              <span>✓ M-Pesa Till 6880156</span><span>✓ Free Delivery Nairobi</span><span>✓ Easy Returns</span>
            </div>
          </div>
          
        </div>
      </div>

      {/* Categories */}
      <div className="section">
        <div className="section-head"><h2>Shop by Category</h2><span>Tap a category to see sub-categories</span></div><div className="cat-grid"><div className="cat" style={{ display: 'block' }}><b>Menswear</b><div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>{['Sneakers','Boots','Slides','Belts','Shirts','Jackets'].map(s => <button key={s} onClick={() => { setFilter(s); document.getElementById('products').scrollIntoView({ behavior: 'smooth' }) }} style={{ background: '#fff', color: '#0f172a', padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 700, border: 'none', cursor: 'pointer' }}>{s}</button>)}</div></div><div className="cat" style={{ display: 'block' }}><b>Kitchenware</b><div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>{['Cookware','Utensils','Storage','Kettles','Plates'].map(s => <button key={s} onClick={() => { setFilter(s); document.getElementById('products').scrollIntoView({ behavior: 'smooth' }) }} style={{ background: '#fff', color: '#0f172a', padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 700, border: 'none', cursor: 'pointer' }}>{s}</button>)}</div></div><div className="cat" style={{ display: 'block' }}><b>Electronics</b><div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>{['Phones','Audio','Earbuds','Chargers','TVs'].map(s => <button key={s} onClick={() => { setFilter(s); document.getElementById('products').scrollIntoView({ behavior: 'smooth' }) }} style={{ background: '#fff', color: '#0f172a', padding: '4px 10px', borderRadius: 999, fontSize: 12, fontWeight: 700, border: 'none', cursor: 'pointer' }}>{s}</button>)}</div></div></div>
        <div className="cat-grid">
        </div>
      </div>

      {/* Products */}
      <div className="section">
        <div id="products" className="section-head"><h2>Best Sellers • SAMELIS Picks</h2><Link to="/products" className="view-all">View all →</Link></div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}><span style={{ fontSize: 13, fontWeight: 700 }}>Showing: {filter}</span>{filter !== 'All' && <button onClick={() => setFilter('All')} style={{ padding: '4px 12px', borderRadius: 999, border: 'none', background: '#0f172a', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Show All ×</button>}</div><div className="product-grid">
          {shown.map(p => (
            <div key={p.id} className="product-card">
              <div className="p-img-wrap">
                <img src={p.img} alt={p.name} className="p-img" />
                <div className="p-badge">- {Math.round((1 - p.price/p.oldPrice)*100)}%</div>
                <div className="p-verified">✓ SAMELIS Verified</div>
              </div>
              <div className="p-info">
                <div className="p-cat">{p.cat} • Genuine</div>
                <div className="p-name">{p.name}</div>
                <div className="p-prices"><span className="p-price">KES {p.price.toLocaleString()}</span><span className="p-old">KES {p.oldPrice.toLocaleString()}</span></div>
                <button onClick={()=>addToCart(p)} className="p-btn">Add to Cart </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust Footer */}
      <div className="trust-footer"><div>SAMELIS Verified | 100% Genuine</div><div>Free Delivery in Nairobi | Same-day</div><div>Lipa na M-Pesa | Till 6880156</div><div>Easy Returns | WhatsApp 0748440035</div></div><footer className="main-footer"><div className="footer-inner"><div><b>SAMELIS</b><p>Trusted Like Family. Quality menswear, kitchenware and electronics. Same-day delivery in Nairobi.</p></div><div><b>Shop</b><p>Sneakers<br/>Boots<br/>Menswear<br/>Kitchenware<br/>Electronics</p></div><div><b>Help</b><p>Track Order<br/>Delivery Info<br/>Returns<br/>Contact Us</p></div><div><b>Contact</b><p>Chuka Town, behind Coop Bank<br/>WhatsApp: 0748 440 035<br/>M-Pesa Till 6880156 - Buy Goods<br/>Mon - Sat: 8am - 7pm</p></div></div><div className="footer-bottom">Copyright 2026 SAMELIS. All rights reserved. | Privacy | Terms | Returns</div></footer>
    </div>
  )
}

export default function App(){
  return (
    <AuthProvider><BrowserRouter>
      <Preloader /><Header />
      <Routes><Route path="/" element={<Home />} /><Route path="/products" element={<Home />} /><Route path="/cart" element={<CartPage />} /><Route path="/checkout" element={<CheckoutPage />} /><Route path="/orders" element={<CartPage />} /><Route path="/contact" element={<Home />} /><Route path="/login" element={<LoginPage />} /><Route path="/signup" element={<SignupPage />} /><Route path="*" element={<Home />} /></Routes>
    </BrowserRouter></AuthProvider>
  )
}





























import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import CheckoutPage from "./pages/Checkout"; import LoginPage from "./pages/Login"; import SignupPage from "./pages/Signup"; import CartPage from "./pages/Cart"; import Header from "./components/Header"; import Preloader from "./components/Preloader"; import { AuthProvider } from "./context/AuthContext";
import "./App.css"

const PRODUCTS = [
  { id: 1, name: "Nike Air Zoom Flyknit - Maroon", price: 3999, oldPrice: 5499, cat: "Sneakers", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80&auto=format&fit=crop" },
  { id: 2, name: "Adidas UltraBoost - Black", price: 4499, oldPrice: 5999, cat: "Running", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80&auto=format&fit=crop" },
  { id: 3, name: "Official Leather Chelsea Boot", price: 5500, oldPrice: 7000, cat: "Boots", img: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&q=80&auto=format&fit=crop" },
  { id: 4, name: "Classic Slides - Comfort", price: 1499, oldPrice: 1999, cat: "Slides", img: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=800&q=80&auto=format&fit=crop" },
  { id: 5, name: "Leather Belt - Genuine", price: 999, oldPrice: 1499, cat: "Belts", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80&auto=format&fit=crop" },
  { id: 6, name: "Air Max Sneaker - White", price: 3799, oldPrice: 4999, cat: "Sneakers", img: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&q=80&auto=format&fit=crop" }, { id: 7, name: "Mens Casual Shirt", price: 1999, oldPrice: 2999, cat: "Menswear", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab" }, { id: 8, name: "Non-Stick Cookware Set", price: 4999, oldPrice: 6999, cat: "Kitchenware", img: "https://images.unsplash.com/photo-1585515320310-259814833e62" }, { id: 9, name: "Wireless Earbuds", price: 2499, oldPrice: 3499, cat: "Electronics", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df" },
]

function Home() {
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
        <div className="section-head"><h2>Shop by Category</h2><span>Tap a category to see sub-categories</span></div><div className="cat-grid"><details className="cat"><summary>Menswear</summary><p>Sneakers | Boots | Slides | Belts | Shirts | Jackets</p></details><details className="cat"><summary>Kitchenware</summary><p>Cookware | Utensils | Storage | Kettles | Plates</p></details><details className="cat"><summary>Electronics</summary><p>Phones | Audio | Earbuds | Chargers | TVs</p></details></div>
        <div className="cat-grid">
        </div>
      </div>

      {/* Products */}
      <div className="section">
        <div className="section-head"><h2>Best Sellers • SAMELIS Picks</h2><Link to="/products" className="view-all">View all →</Link></div>
        <div className="product-grid">
          {PRODUCTS.map(p => (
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




















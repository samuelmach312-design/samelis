import { useState } from "react"
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import CheckoutPage from "./pages/Checkout"; import LoginPage from "./pages/Login"; import SignupPage from "./pages/Signup"; import CartPage from "./pages/Cart"; import Header from "./components/Header"; import Preloader from "./components/Preloader"; import { AuthProvider } from "./context/AuthContext";
import "./App.css"

const PRODUCTS = [
  { id: 1, name: "Air Zoom Flyknit Maroon", price: 3999, oldPrice: 5499, cat: "Sneakers", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80&auto=format&fit=crop" },
  { id: 2, name: "UltraBoost Black", price: 4499, oldPrice: 5999, cat: "Sneakers", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80&auto=format&fit=crop" },
  { id: 3, name: "Air Max Sneaker White", price: 3799, oldPrice: 4999, cat: "Sneakers", img: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&q=80&auto=format&fit=crop" },
  { id: 4, name: "Runner Grey Orange", price: 3299, oldPrice: 4499, cat: "Sneakers", img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80&auto=format&fit=crop" },
  { id: 5, name: "Balance 550 Cream", price: 4199, oldPrice: 5599, cat: "Sneakers", img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80&auto=format&fit=crop" },
  { id: 6, name: "Leather Chelsea Boot", price: 5500, oldPrice: 7000, cat: "Boots", img: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&q=80&auto=format&fit=crop" },
  { id: 7, name: "Timber Style Boot Brown", price: 6800, oldPrice: 8500, cat: "Boots", img: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800&q=80&auto=format&fit=crop" },
  { id: 8, name: "Desert Chukka Boot Sand", price: 4999, oldPrice: 6499, cat: "Boots", img: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=800&q=80&auto=format&fit=crop" },
  { id: 9, name: "Leather Ankle Boot Black", price: 5999, oldPrice: 7499, cat: "Boots", img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80&auto=format&fit=crop" },
  { id: 10, name: "Hiking Boot Waterproof", price: 5499, oldPrice: 6999, cat: "Boots", img: "https://images.unsplash.com/photo-1520219306100-ec7afb1a5c7c?w=800&q=80&auto=format&fit=crop" },
  { id: 11, name: "Classic Slides Black", price: 1499, oldPrice: 1999, cat: "Slides", img: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=800&q=80&auto=format&fit=crop" },
  { id: 12, name: "Adilette Slide White", price: 1899, oldPrice: 2599, cat: "Slides", img: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&q=80&auto=format&fit=crop" },
  { id: 13, name: "Victori Slide Navy", price: 1799, oldPrice: 2499, cat: "Slides", img: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&q=80&auto=format&fit=crop" },
  { id: 14, name: "Leather Slide Brown", price: 2199, oldPrice: 2999, cat: "Slides", img: "https://images.unsplash.com/photo-1582897085656-c636d006a246?w=800&q=80&auto=format&fit=crop" },
  { id: 15, name: "Foam Slide Grey", price: 1299, oldPrice: 1899, cat: "Slides", img: "https://images.unsplash.com/photo-1604004555489-723a93d6ce74?w=800&q=80&auto=format&fit=crop" },
  { id: 16, name: "Leather Belt Black", price: 999, oldPrice: 1499, cat: "Belts", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80&auto=format&fit=crop" },
  { id: 17, name: "Leather Belt Brown", price: 999, oldPrice: 1499, cat: "Belts", img: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&q=80&auto=format&fit=crop" },
  { id: 18, name: "Woven Belt Casual", price: 899, oldPrice: 1399, cat: "Belts", img: "https://images.unsplash.com/photo-1553531880-e6cf4d692b1b?w=800&q=80&auto=format&fit=crop" },
  { id: 19, name: "Formal Belt Silver Buckle", price: 1199, oldPrice: 1799, cat: "Belts", img: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800&q=80&auto=format&fit=crop" },
  { id: 20, name: "Canvas Belt Khaki", price: 799, oldPrice: 1299, cat: "Belts", img: "https://images.unsplash.com/photo-1553531880-e6cf4d692b1b?w=800&q=80&auto=format&fit=crop" },
  { id: 21, name: "Casual Shirt White", price: 1999, oldPrice: 2999, cat: "Shirts", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80&auto=format&fit=crop" },
  { id: 22, name: "Oxford Shirt Light Blue", price: 2299, oldPrice: 3299, cat: "Shirts", img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80&auto=format&fit=crop" },
  { id: 23, name: "Flannel Shirt Checked", price: 2499, oldPrice: 3499, cat: "Shirts", img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80&auto=format&fit=crop" },
  { id: 24, name: "Linen Shirt Beige", price: 2699, oldPrice: 3699, cat: "Shirts", img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80&auto=format&fit=crop" },
  { id: 25, name: "Polo Shirt Navy", price: 1799, oldPrice: 2599, cat: "Shirts", img: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=800&q=80&auto=format&fit=crop" },
  { id: 26, name: "Denim Jacket Blue", price: 3499, oldPrice: 4999, cat: "Jackets", img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80&auto=format&fit=crop" },
  { id: 27, name: "Bomber Jacket Black", price: 3999, oldPrice: 5499, cat: "Jackets", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80&auto=format&fit=crop" },
  { id: 28, name: "Leather Jacket Brown", price: 6999, oldPrice: 8999, cat: "Jackets", img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80&auto=format&fit=crop" },
  { id: 29, name: "Hooded Jacket Grey", price: 3299, oldPrice: 4499, cat: "Jackets", img: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=800&q=80&auto=format&fit=crop" },
  { id: 30, name: "Windbreaker Jacket Green", price: 2799, oldPrice: 3899, cat: "Jackets", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80&auto=format&fit=crop" },
  { id: 31, name: "Non-Stick Cookware Set 5pc", price: 4999, oldPrice: 6999, cat: "Cookware", img: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&q=80&auto=format&fit=crop" },
  { id: 32, name: "Sufuria Set 3pc Aluminium", price: 3499, oldPrice: 4999, cat: "Cookware", img: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&q=80&auto=format&fit=crop" },
  { id: 33, name: "Cast Iron Frying Pan 28cm", price: 2999, oldPrice: 4199, cat: "Cookware", img: "https://images.unsplash.com/photo-1583778176475-29a8a4a1a3c2?w=800&q=80&auto=format&fit=crop" },
  { id: 34, name: "Pressure Cooker 6L", price: 5499, oldPrice: 7499, cat: "Cookware", img: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&q=80&auto=format&fit=crop" },
  { id: 35, name: "Stainless Pot Set 4pc", price: 4499, oldPrice: 5999, cat: "Cookware", img: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&q=80&auto=format&fit=crop" },
  { id: 36, name: "Kitchen Knife Set 6pc", price: 2499, oldPrice: 3499, cat: "Utensils", img: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=800&q=80&auto=format&fit=crop" },
  { id: 37, name: "Wooden Spoon Set 5pc", price: 999, oldPrice: 1499, cat: "Utensils", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80&auto=format&fit=crop" },
  { id: 38, name: "Spatula Ladle Set", price: 1299, oldPrice: 1899, cat: "Utensils", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80&auto=format&fit=crop" },
  { id: 39, name: "Cutlery Set 24pc Stainless", price: 3299, oldPrice: 4499, cat: "Utensils", img: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=800&q=80&auto=format&fit=crop" },
  { id: 40, name: "Chopping Board Bamboo", price: 899, oldPrice: 1399, cat: "Utensils", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80&auto=format&fit=crop" },
  { id: 41, name: "Food Storage Containers 8pc", price: 1799, oldPrice: 2499, cat: "Storage", img: "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=800&q=80&auto=format&fit=crop" },
  { id: 42, name: "Spice Jars Set 6pc Glass", price: 1499, oldPrice: 2199, cat: "Storage", img: "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=800&q=80&auto=format&fit=crop" },
  { id: 43, name: "Water Bottle 2L", price: 899, oldPrice: 1399, cat: "Storage", img: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80&auto=format&fit=crop" },
  { id: 44, name: "Lunch Box 3 Compartment", price: 1199, oldPrice: 1799, cat: "Storage", img: "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=800&q=80&auto=format&fit=crop" },
  { id: 45, name: "Storage Basket Woven Large", price: 1399, oldPrice: 1999, cat: "Storage", img: "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=800&q=80&auto=format&fit=crop" },
  { id: 46, name: "Electric Kettle 1.7L Stainless", price: 2999, oldPrice: 3999, cat: "Kettles", img: "https://images.unsplash.com/photo-1594213114663-d94db9b17125?w=800&q=80&auto=format&fit=crop" },
  { id: 47, name: "Electric Kettle 1.8L Black", price: 2799, oldPrice: 3799, cat: "Kettles", img: "https://images.unsplash.com/photo-1594213114663-d94db9b17125?w=800&q=80&auto=format&fit=crop" },
  { id: 48, name: "Whistling Kettle 2L Steel", price: 2499, oldPrice: 3499, cat: "Kettles", img: "https://images.unsplash.com/photo-1594213114663-d94db9b17125?w=800&q=80&auto=format&fit=crop" },
  { id: 49, name: "Glass Kettle 1.7L LED", price: 3499, oldPrice: 4699, cat: "Kettles", img: "https://images.unsplash.com/photo-1594213114663-d94db9b17125?w=800&q=80&auto=format&fit=crop" },
  { id: 50, name: "Travel Kettle 0.5L", price: 1999, oldPrice: 2799, cat: "Kettles", img: "https://images.unsplash.com/photo-1594213114663-d94db9b17125?w=800&q=80&auto=format&fit=crop" },
  { id: 51, name: "Dinner Plates 6pc Ceramic White", price: 2299, oldPrice: 3199, cat: "Plates", img: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800&q=80&auto=format&fit=crop" },
  { id: 52, name: "Plates Set 6pc Melamine", price: 1799, oldPrice: 2499, cat: "Plates", img: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800&q=80&auto=format&fit=crop" },
  { id: 53, name: "Side Plates 6pc", price: 1499, oldPrice: 2199, cat: "Plates", img: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800&q=80&auto=format&fit=crop" },
  { id: 54, name: "Serving Bowls Set 4pc", price: 1999, oldPrice: 2799, cat: "Plates", img: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=800&q=80&auto=format&fit=crop" },
  { id: 55, name: "Mugs Set 6pc Ceramic", price: 1599, oldPrice: 2299, cat: "Plates", img: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80&auto=format&fit=crop" },
  { id: 56, name: "Smartphone 128GB Dual SIM", price: 18999, oldPrice: 23999, cat: "Phones", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80&auto=format&fit=crop" },
  { id: 57, name: "Smartphone 64GB", price: 13999, oldPrice: 17999, cat: "Phones", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80&auto=format&fit=crop" },
  { id: 58, name: "Smartphone 256GB 5G", price: 26999, oldPrice: 32999, cat: "Phones", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80&auto=format&fit=crop" },
  { id: 59, name: "Feature Phone Dual SIM", price: 2999, oldPrice: 3999, cat: "Phones", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80&auto=format&fit=crop" },
  { id: 60, name: "Tablet 10 inch 64GB", price: 21999, oldPrice: 27999, cat: "Phones", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80&auto=format&fit=crop" },
  { id: 61, name: "Bluetooth Speaker Portable", price: 3299, oldPrice: 4499, cat: "Audio", img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80&auto=format&fit=crop" },
  { id: 62, name: "Wireless Headphones Over Ear", price: 3999, oldPrice: 5499, cat: "Audio", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop" },
  { id: 63, name: "Home Speaker Bass", price: 5999, oldPrice: 7999, cat: "Audio", img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80&auto=format&fit=crop" },
  { id: 64, name: "Soundbar 2.1 Channel", price: 8999, oldPrice: 11999, cat: "Audio", img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80&auto=format&fit=crop" },
  { id: 65, name: "Car Bluetooth FM Transmitter", price: 1499, oldPrice: 2199, cat: "Audio", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop" },
  { id: 66, name: "Wireless Earbuds Pro", price: 2499, oldPrice: 3499, cat: "Earbuds", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80&auto=format&fit=crop" },
  { id: 67, name: "Style Earbuds", price: 1999, oldPrice: 2999, cat: "Earbuds", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80&auto=format&fit=crop" },
  { id: 68, name: "Earbuds Noise Cancelling", price: 3499, oldPrice: 4799, cat: "Earbuds", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80&auto=format&fit=crop" },
  { id: 69, name: "Earbuds Sport Waterproof", price: 2799, oldPrice: 3799, cat: "Earbuds", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80&auto=format&fit=crop" },
  { id: 70, name: "Wired Earphones Type-C", price: 799, oldPrice: 1299, cat: "Earbuds", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80&auto=format&fit=crop" },
  { id: 71, name: "Fast Charger 25W Type-C", price: 1299, oldPrice: 1999, cat: "Chargers", img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&q=80&auto=format&fit=crop" },
  { id: 72, name: "Charger 45W Dual Port", price: 1999, oldPrice: 2799, cat: "Chargers", img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&q=80&auto=format&fit=crop" },
  { id: 73, name: "Power Bank 20000mAh", price: 3499, oldPrice: 4799, cat: "Chargers", img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80&auto=format&fit=crop" },
  { id: 74, name: "Power Bank 10000mAh", price: 2199, oldPrice: 2999, cat: "Chargers", img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=80&auto=format&fit=crop" },
  { id: 75, name: "Charging Cable Type-C 1m", price: 499, oldPrice: 899, cat: "Chargers", img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&q=80&auto=format&fit=crop" },
  { id: 76, name: "Smart TV 43 inch 4K", price: 34999, oldPrice: 42999, cat: "TVs", img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80&auto=format&fit=crop" },
  { id: 77, name: "Smart TV 32 inch HD", price: 21999, oldPrice: 27999, cat: "TVs", img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80&auto=format&fit=crop" },
  { id: 78, name: "Smart TV 55 inch 4K", price: 59999, oldPrice: 72999, cat: "TVs", img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80&auto=format&fit=crop" },
  { id: 79, name: "TV Wall Mount Universal", price: 1499, oldPrice: 2299, cat: "TVs", img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80&auto=format&fit=crop" },
  { id: 80, name: "TV Antenna Digital", price: 1299, oldPrice: 1999, cat: "TVs", img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80&auto=format&fit=crop" },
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

































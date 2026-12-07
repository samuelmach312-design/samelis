import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import CheckoutPage from "./pages/Checkout"; import CartPage from "./pages/Cart"; import Header from "./components/Header"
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
    }

















import { createContext, useContext, useState, useEffect } from 'react'
const AuthContext = createContext()
export function useAuth() {
  const c = useContext(AuthContext)
  if (!c) throw new Error('useAuth must be used within AuthProvider')
  return c
}
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    try { const s = localStorage.getItem('samelis_user'); if (s) setUser(JSON.parse(s)) } catch { localStorage.removeItem('samelis_user') }
    setLoading(false)
  }, [])
  const save = (u) => { setUser(u); localStorage.setItem('samelis_user', JSON.stringify(u)); window.dispatchEvent(new Event('samelis-user-updated')) }
  const login = async (email, password) => {
    const e = (email || '').trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return { success: false, error: 'Please enter a valid email address.' }
    if (!password || password.length < 6) return { success: false, error: 'Password must be at least 6 characters.' }
    const users = JSON.parse(localStorage.getItem('samelis_users') || '[]')
    const f = users.find(x => x.email.toLowerCase() === e)
    if (!f) return { success: false, error: 'No account found with this email. Create an account first.' }
    if (f.password !== password) return { success: false, error: 'Incorrect password. Try again.' }
    save({ name: f.name, email: f.email, phone: f.phone || '' })
    return { success: true }
  }
  const signup = async (email, password, name) => {
    const e = (email || '').trim().toLowerCase()
    if (!name || name.trim().length < 2) return { success: false, error: 'Please enter your full name.' }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return { success: false, error: 'Please enter a valid email address.' }
    if (!password || password.length < 6) return { success: false, error: 'Password must be at least 6 characters.' }
    const users = JSON.parse(localStorage.getItem('samelis_users') || '[]')
    if (users.some(x => x.email.toLowerCase() === e)) return { success: false, error: 'An account with this email already exists. Log in instead.' }
    const nu = { name: name.trim(), email: e, phone: '', password, createdAt: new Date().toISOString() }
    users.push(nu); localStorage.setItem('samelis_users', JSON.stringify(users))
    save({ name: nu.name, email: nu.email, phone: '' })
    return { success: true }
  }
  const logout = () => { setUser(null); localStorage.removeItem('samelis_user'); localStorage.removeItem('token'); window.dispatchEvent(new Event('samelis-user-updated')) }
  return <AuthContext.Provider value={{ user, loading, login, signup, logout }}>{children}</AuthContext.Provider>
}

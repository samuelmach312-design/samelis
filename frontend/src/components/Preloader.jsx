import { useState, useEffect } from 'react'
export default function Preloader() {
  const [show, setShow] = useState(true)
  const [fade, setFade] = useState(false)
  useEffect(() => {
    const t1 = setTimeout(() => setFade(true), 900)
    const t2 = setTimeout(() => setShow(false), 1200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])
  if (!show) return null
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: '#0f172a', display: 'grid', placeItems: 'center', opacity: fade ? 0 : 1, transition: 'opacity 0.3s ease', pointerEvents: fade ? 'none' : 'auto' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: -1, color: '#fff' }}>SAMELIS</div>
        <div style={{ color: '#94a3b8', fontSize: 12, letterSpacing: 2, marginTop: 6 }}>TRUSTED LIKE FAMILY</div>
        <div style={{ width: 36, height: 36, margin: '18px auto 0', border: '3px solid #1e293b', borderTopColor: '#fff', borderRadius: '50%', animation: 'samelis-spin 0.8s linear infinite' }} />
        <style>{`@keyframes samelis-spin { to { transform: rotate(360deg) } }`}</style>
      </div>
    </div>
  )
}

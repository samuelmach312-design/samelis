import { useState, useEffect } from 'react'
export default function Preloader() {
  const [show, setShow] = useState(true)
  const [fade, setFade] = useState(false)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const start = Date.now()
    const iv = setInterval(() => {
      const p = Math.min(100, Math.round(((Date.now() - start) / 1100) * 100))
      setProgress(p)
      if (p >= 100) clearInterval(iv)
    }, 30)
    const t1 = setTimeout(() => setFade(true), 1100)
    const t2 = setTimeout(() => setShow(false), 1400)
    return () => { clearInterval(iv); clearTimeout(t1); clearTimeout(t2) }
  }, [])
  if (!show) return null
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: '#ffffff', display: 'grid', placeItems: 'center', opacity: fade ? 0 : 1, transform: fade ? 'scale(1.02)' : 'scale(1)', transition: 'opacity 0.3s ease, transform 0.3s ease', pointerEvents: fade ? 'none' : 'auto' }}>
      <div style={{ textAlign: 'center', width: 'min(320px, 86vw)' }}>
        <div style={{ width: 64, height: 64, margin: '0 auto', borderRadius: 18, background: '#0f172a', display: 'grid', placeItems: 'center', color: '#fff', fontSize: 30, fontWeight: 900, letterSpacing: -1, boxShadow: '0 12px 30px rgba(15,23,42,0.25)' }}>S</div>
        <div style={{ marginTop: 16, fontSize: 26, fontWeight: 900, letterSpacing: 4, color: '#0f172a' }}>SAMELIS</div>
        <div style={{ marginTop: 4, fontSize: 11, letterSpacing: 2.5, color: '#64748b', fontWeight: 700 }}>TRUSTED LIKE FAMILY</div>
        <div style={{ marginTop: 22, height: 4, background: '#f1f5f9', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ width: progress + '%', height: '100%', background: '#0f172a', borderRadius: 999, transition: 'width 0.1s linear' }} />
        </div>
        <div style={{ marginTop: 10, fontSize: 12, color: '#64748b', fontWeight: 500 }}>Loading your store... {progress}%</div>
        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'center', gap: 12, fontSize: 11, fontWeight: 700, color: '#334155', flexWrap: 'wrap' }}>
          <span>100% Genuine</span><span style={{ color: '#cbd5e1' }}>|</span><span>Same-day Nairobi</span><span style={{ color: '#cbd5e1' }}>|</span><span>Till 6880156</span>
        </div>
      </div>
    </div>
  )
}

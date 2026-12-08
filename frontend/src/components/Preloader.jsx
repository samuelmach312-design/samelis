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
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'linear-gradient(160deg, #0A1A3F 0%, #122A5E 55%, #0B1F4A 100%)', display: 'grid', placeItems: 'center', opacity: fade ? 0 : 1, transform: fade ? 'scale(1.02)' : 'scale(1)', transition: 'opacity 0.3s ease, transform 0.3s ease', pointerEvents: fade ? 'none' : 'auto' }}>
      <div style={{ textAlign: 'center', width: 'min(340px, 86vw)' }}>
        <div style={{ width: 72, height: 72, margin: '0 auto', borderRadius: 20, background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.22)', backdropFilter: 'blur(8px)', display: 'grid', placeItems: 'center', color: '#fff', fontSize: 34, fontWeight: 900, letterSpacing: -1, boxShadow: '0 16px 40px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.08)' }}>S</div>
        <div style={{ marginTop: 18, fontSize: 28, fontWeight: 900, letterSpacing: 5, color: '#fff' }}>SAMELIS</div>
        <div style={{ marginTop: 6, fontSize: 11, letterSpacing: 3, color: '#93C5FD', fontWeight: 700 }}>TRUSTED LIKE FAMILY</div>
        <div style={{ marginTop: 24, height: 4, background: 'rgba(255,255,255,0.15)', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ width: progress + '%', height: '100%', background: 'linear-gradient(90deg, #60A5FA, #FBBF24)', borderRadius: 999, transition: 'width 0.1s linear' }} />
        </div>
        <div style={{ marginTop: 10, fontSize: 12, color: '#BFDBFE', fontWeight: 500 }}>Loading your store... {progress}%</div>
        <div style={{ marginTop: 20, display: 'flex', justifyContent: 'center', gap: 12, fontSize: 11, fontWeight: 700, color: '#E0E7FF', flexWrap: 'wrap' }}>
          <span>100% Genuine</span><span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span><span>Same-day Nairobi</span><span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span><span>Till 6880156</span>
        </div>
      </div>
    </div>
  )
}

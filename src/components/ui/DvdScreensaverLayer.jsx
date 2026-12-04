import { useEffect, useRef } from 'react'

// Exact colour cycle: Original monochrome -> Warm orange -> Neon green -> Soft purple -> Yellow -> Pink
const PALETTE = [
  null,      // Original monochrome
  '#FF8C3B', // Warm orange
  '#4DFF73', // Neon green
  '#B784FF', // Soft purple
  '#FFE347', // Yellow
  '#FF6EC7', // Pink
]

export default function DvdScreensaverLayer({ className = '' }) {
  const containerRef = useRef(null)
  const spriteRef = useRef(null)
  const imgRef = useRef(null)
  const tintRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const sprite = spriteRef.current
    const img = imgRef.current
    const tint = tintRef.current
    if (!container || !sprite || !img || !tint) return

    let colorIndex = 0
    let cw = container.clientWidth || window.innerWidth
    let ch = container.clientHeight || window.innerHeight
    let w = 0
    let h = 0
    let x = 0
    let y = 0
    let vx = 0
    let vy = 0
    let lastTime = 0
    let initialized = false
    let rafId = 0

    const applyColor = (index) => {
      const color = PALETTE[index]
      if (!color) {
        img.style.filter = 'none'
        tint.style.opacity = '0'
        tint.style.backgroundColor = 'transparent'
      } else {
        img.style.filter = 'brightness(1.1) contrast(1.04)'
        tint.style.backgroundColor = color
        tint.style.opacity = '0.78'
      }
    }

    const computeSpeed = () => {
      const diag = Math.hypot(cw, ch)
      return Math.max(135, Math.min(235, diag * 0.13))
    }

    const measureAndClamp = () => {
      cw = container.clientWidth || window.innerWidth
      ch = container.clientHeight || window.innerHeight
      const rect = sprite.getBoundingClientRect()
      const fallbackH = Math.min(Math.max(115, Math.min(cw, ch) * 0.22), 182)
      w = rect.width || (fallbackH * 621) / 960
      h = rect.height || fallbackH

      const maxX = Math.max(0, cw - w)
      const maxY = Math.max(0, ch - h)

      if (!initialized) {
        x = maxX * 0.62
        y = maxY * 0.22
        const speed = computeSpeed()
        vx = speed * Math.SQRT1_2
        vy = speed * Math.SQRT1_2
        initialized = true
      } else {
        x = Math.min(Math.max(0, x), maxX)
        y = Math.min(Math.max(0, y), maxY)
        const speed = computeSpeed()
        vx = (vx >= 0 ? 1 : -1) * speed * Math.SQRT1_2
        vy = (vy >= 0 ? 1 : -1) * speed * Math.SQRT1_2
      }

      sprite.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`
    }

    const tick = (now) => {
      if (!lastTime) lastTime = now
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      x += vx * dt
      y += vy * dt

      const maxX = Math.max(0, cw - w)
      const maxY = Math.max(0, ch - h)
      let bounced = false

      if (x <= 0) {
        x = 0
        vx = Math.abs(vx)
        bounced = true
      } else if (x >= maxX) {
        x = maxX
        vx = -Math.abs(vx)
        bounced = true
      }

      if (y <= 0) {
        y = 0
        vy = Math.abs(vy)
        bounced = true
      } else if (y >= maxY) {
        y = maxY
        vy = -Math.abs(vy)
        bounced = true
      }

      if (bounced) {
        colorIndex = (colorIndex + 1) % PALETTE.length
        applyColor(colorIndex)
      }

      sprite.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`
      rafId = requestAnimationFrame(tick)
    }

    const start = () => {
      applyColor(0)
      measureAndClamp()
      rafId = requestAnimationFrame(tick)
    }

    const ro = new ResizeObserver(measureAndClamp)
    ro.observe(container)
    window.addEventListener('resize', measureAndClamp, { passive: true })

    if (img.complete && img.naturalWidth > 0) {
      start()
    } else {
      img.addEventListener('load', start, { once: true })
    }

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('resize', measureAndClamp)
      img.removeEventListener('load', start)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        ref={spriteRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 'clamp(115px, 22vmin, 182px)',
          aspectRatio: '621 / 960',
          isolation: 'isolate',
          willChange: 'transform',
          userSelect: 'none',
          WebkitUserSelect: 'none',
          pointerEvents: 'none',
          filter: 'drop-shadow(0 12px 28px rgba(0, 0, 0, 0.65))',
        }}
      >
        <img
          ref={imgRef}
          src="/dvd-portrait.png"
          alt=""
          draggable={false}
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            transition: 'filter 160ms ease',
          }}
        />
        <div
          ref={tintRef}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'transparent',
            opacity: 0,
            mixBlendMode: 'multiply',
            WebkitMaskImage: 'url("/dvd-portrait.png")',
            maskImage: 'url("/dvd-portrait.png")',
            WebkitMaskSize: '100% 100%',
            maskSize: '100% 100%',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            transition: 'background-color 160ms ease, opacity 160ms ease',
          }}
        />
      </div>
    </div>
  )
}

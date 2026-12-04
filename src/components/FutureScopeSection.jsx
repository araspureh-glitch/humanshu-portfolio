import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

function PixelatedPortrait({ src, alt, cols = 26, className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let cancelled = false
    const img = new Image()
    img.src = src

    img.onload = () => {
      if (cancelled || !img.naturalWidth || !img.naturalHeight) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const displayW = canvas.clientWidth || 108
      const displayH = canvas.clientHeight || 158
      canvas.width = Math.round(displayW * dpr)
      canvas.height = Math.round(displayH * dpr)

      const rows = Math.max(1, Math.round(cols * (displayH / displayW)))
      const offscreen = document.createElement('canvas')
      offscreen.width = cols
      offscreen.height = rows
      const offCtx = offscreen.getContext('2d')
      if (!offCtx) return

      // object-cover + object-top crop
      const imgAspect = img.naturalWidth / img.naturalHeight
      const boxAspect = cols / rows
      let sx = 0
      let sy = 0
      let sw = img.naturalWidth
      let sh = img.naturalHeight

      if (imgAspect > boxAspect) {
        sw = img.naturalHeight * boxAspect
        sx = (img.naturalWidth - sw) / 2
      } else {
        sh = img.naturalWidth / boxAspect
        sy = 0
      }

      offCtx.imageSmoothingEnabled = true
      offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows)

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.imageSmoothingEnabled = false
      ctx.drawImage(offscreen, 0, 0, cols, rows, 0, 0, canvas.width, canvas.height)
    }

    return () => {
      cancelled = true
    }
  }, [src, cols])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      className={className}
      style={{ imageRendering: 'pixelated' }}
    />
  )
}

export default function FutureScopeSection() {
  return (
    <section
      id="future-scope"
      className="w-full bg-[#050505] text-white py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-16 relative overflow-hidden"
      style={{
        fontFamily:
          "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-normal tracking-[-0.03em] leading-[1.05] text-white text-left"
        >
          Future Scope
        </motion.h2>

        {/* Middle Editorial Block: A Personal Vision + Quote + Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 sm:mt-28 lg:mt-36 md:ml-[37%] max-w-[460px] lg:max-w-[540px]"
        >
          <p className="text-xs sm:text-[13px] font-normal text-[#5E5E5E] tracking-[0.01em]">
            A Personal Vision
          </p>

          <blockquote className="mt-9 sm:mt-11 lg:mt-12 text-[26px] sm:text-[32px] lg:text-[38px] font-light leading-[1.18] tracking-[-0.02em] text-white indent-[3.2em] sm:indent-[3.5em]">
            “Building ideas into ventures, and inspiring the next generation of
            entrepreneurs.”
          </blockquote>

          <div className="mt-5 sm:mt-6 flex items-start gap-3 sm:gap-3.5">
            <PixelatedPortrait
              src="/future-scope-portrait.jpg"
              alt="Humanshu.A"
              cols={26}
              className="w-[82px] h-[120px] sm:w-[96px] sm:h-[140px] lg:w-[108px] lg:h-[158px] block shrink-0 bg-[#111]"
            />
            <div className="pt-0.5">
              <p className="text-[13px] sm:text-[14px] font-normal text-[#909090] leading-[1.2] tracking-[-0.01em]">
                Humanshu.A
              </p>
              <p className="text-[10px] sm:text-[11px] font-normal text-[#5B5B5B] leading-[1.3] mt-0.5">
                UI/UX Designer
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Editorial Statement: The Bigger Picture */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 sm:mt-28 lg:mt-36 relative max-w-5xl lg:max-w-[1040px] mx-auto"
        >
          <span className="block mb-3 sm:mb-0 sm:absolute sm:top-[0.42em] sm:left-0 text-xs sm:text-[14px] font-normal text-[#555555] tracking-[0.01em] whitespace-nowrap">
            The Bigger Picture
          </span>

          <p className="text-[34px] sm:text-[46px] md:text-[52px] lg:text-[60px] font-light leading-[1.18] tracking-[-0.025em] text-white sm:indent-[20%]">
            My dream is to{' '}
            <span className="text-[#777777]">build startups</span> that{' '}
            <span className="text-[#777777]">solve</span> real problems, create
            opportunities, and{' '}
            <span className="text-[#777777]">inspire young entrepreneurs</span>{' '}
            to turn their <span className="text-[#777777]">ideas</span> into
            action.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

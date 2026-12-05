import React, { useEffect, useRef, useState } from 'react'

const CURSOR_SIZES = {
  hidden: 0,
  default: 16,
  interactive: 56,
  text: 120,
  image: 42,
  view: 68,
}

export default function CustomCursor() {
  const circleRef = useRef(null)
  const mousePos = useRef({ x: -200, y: -200 })
  const currentPos = useRef({ x: -200, y: -200 })
  const hasMoved = useRef(false)
  const suppressedRef = useRef(false)
  const lastDetectedModeRef = useRef('default')
  const animFrameRef = useRef(null)

  const [mode, setMode] = useState('hidden') // 'hidden' | 'default' | 'interactive' | 'text' | 'image' | 'view'
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true)
      return
    }

    const lerp = (start, end, factor) => start + (end - start) * factor

    const applyMode = (nextMode) => {
      lastDetectedModeRef.current = nextMode
      setMode(suppressedRef.current ? 'hidden' : nextMode)
    }

    const handleSuppress = (e) => {
      suppressedRef.current = Boolean(e.detail)
      setMode(suppressedRef.current ? 'hidden' : hasMoved.current ? lastDetectedModeRef.current : 'hidden')
    }

    const handleMouseMove = (e) => {
      const x = e.clientX
      const y = e.clientY
      mousePos.current = { x, y }
      if (!hasMoved.current) {
        currentPos.current = { x, y }
        hasMoved.current = true
        if (!suppressedRef.current) setMode('default')
      }
    }

    const handleMouseOver = (e) => {
      const target = e.target
      if (!target || !(target instanceof Element)) return

      // Yield cleanly to local magnetic / gallery custom cursors
      if (target.closest('[data-magnetic-cursor]') || target.closest('[data-cursor-hide]')) {
        applyMode('hidden')
        return
      }

      // Project cards in WarpGrid -> clean solid "View" pill matching ArcGallery
      if (target.closest('[data-card]')) {
        applyMode('view')
        return
      }

      // Regular images / media -> subtle clean ring (no muddy color inversion over photos)
      if (target.tagName === 'IMG' || target.closest('figure')) {
        applyMode('image')
        return
      }

      // Interactive links, buttons, controls -> medium morphing inverted circle
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.classList.contains('cursor-pointer')
      ) {
        applyMode('interactive')
        return
      }

      // Large display headings, quotes, editorial statements -> large morphing inverted circle
      if (target.closest('h1, h2, h3, blockquote, .kwf-word')) {
        applyMode('text')
        return
      }

      applyMode(hasMoved.current ? 'default' : 'hidden')
    }

    const handleMouseLeave = () => {
      setMode('hidden')
    }

    window.addEventListener('cursor-suppress', handleSuppress)
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseover', handleMouseOver, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)

    const animate = () => {
      currentPos.current.x = lerp(currentPos.current.x, mousePos.current.x, 0.15)
      currentPos.current.y = lerp(currentPos.current.y, mousePos.current.y, 0.15)

      if (circleRef.current) {
        circleRef.current.style.transform = `translate3d(${currentPos.current.x.toFixed(2)}px, ${currentPos.current.y.toFixed(2)}px, 0) translate(-50%, -50%)`
      }

      animFrameRef.current = requestAnimationFrame(animate)
    }

    animFrameRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('cursor-suppress', handleSuppress)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', handleMouseLeave)
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  if (isTouch) return null

  const size = CURSOR_SIZES[mode] ?? 16
  const isView = mode === 'view'
  const isImage = mode === 'image'
  const useDifference = !isView && !isImage

  return (
    <div
      ref={circleRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 pointer-events-none rounded-full z-[9998] flex items-center justify-center ${
        useDifference
          ? 'bg-white mix-blend-difference'
          : isView
            ? 'bg-[#f2f2f2] text-[#111111] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.7)]'
            : 'bg-white/10 border border-white/60 backdrop-blur-[2px]'
      }`}
      style={{
        width: size,
        height: size,
        opacity: mode === 'hidden' ? 0 : 1,
        transition:
          'width 0.45s cubic-bezier(0.33, 1, 0.68, 1), height 0.45s cubic-bezier(0.33, 1, 0.68, 1), opacity 0.2s ease, background-color 0.25s ease, border-color 0.25s ease',
        willChange: 'transform, width, height',
      }}
    >
      <span
        className="text-[12px] font-semibold tracking-wide select-none transition-opacity duration-200"
        style={{ opacity: isView ? 1 : 0 }}
      >
        View
      </span>
    </div>
  )
}

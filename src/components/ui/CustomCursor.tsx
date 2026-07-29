'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useSpring, useMotionValue } from 'framer-motion'

type CursorState = 'default' | 'hover' | 'button' | 'project' | 'text'

export function CustomCursor() {
  const [cursorState, setCursorState] = useState<CursorState>('default')
  const [isVisible, setIsVisible] = useState(false)

  const rawX = useMotionValue(-200)
  const rawY = useMotionValue(-200)

  const x = useSpring(rawX, { stiffness: 180, damping: 22, mass: 0.5 })
  const y = useSpring(rawY, { stiffness: 180, damping: 22, mass: 0.5 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const onLeave = () => setIsVisible(false)
    const onEnter = () => setIsVisible(true)

    const updateState = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target) return

      if (
        target.closest('[data-cursor="project"]') ||
        target.closest('.project-card')
      ) {
        setCursorState('project')
      } else if (
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[data-cursor="button"]') ||
        target.closest('.btn-primary') ||
        target.closest('.btn-secondary')
      ) {
        setCursorState('button')
      } else if (
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('[data-cursor="text"]')
      ) {
        setCursorState('text')
      } else if (target.closest('[data-cursor="hover"]')) {
        setCursorState('hover')
      } else {
        setCursorState('default')
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousemove', updateState, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousemove', updateState)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [isVisible, rawX, rawY])

  const phoneScale =
    cursorState === 'button' ? 1.2 :
    cursorState === 'project' ? 1.1 :
    1

  const phoneRotate =
    cursorState === 'button' ? 8 :
    cursorState === 'hover' ? 5 :
    cursorState === 'project' ? -5 :
    0

  const glowOpacity =
    cursorState === 'button' ? 1 :
    cursorState === 'project' ? 0.9 :
    cursorState === 'hover' ? 0.6 :
    0.2

  const screenLit = cursorState === 'project' || cursorState === 'button'

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[99999]"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ opacity: { duration: 0.2 } }}
    >
      {/* Glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          opacity: glowOpacity,
          scale: cursorState === 'button' ? 1.4 : 1,
        }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        style={{
          width: 52,
          height: 52,
          top: -26,
          left: -26,
          background:
            'radial-gradient(circle, rgba(84,197,248,0.4) 0%, rgba(124,58,237,0.2) 50%, transparent 70%)',
          filter: 'blur(8px)',
        }}
      />

      {/* Smartphone body */}
      <motion.div
        animate={{
          scale: phoneScale,
          rotate: phoneRotate,
        }}
        transition={{
          scale: { type: 'spring', stiffness: 300, damping: 20 },
          rotate: { type: 'spring', stiffness: 200, damping: 18 },
        }}
        style={{ width: 22, height: 36 }}
      >
        {/* Phone outline */}
        <svg
          width="22"
          height="36"
          viewBox="0 0 22 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Phone body */}
          <rect
            x="1"
            y="1"
            width="20"
            height="34"
            rx="4"
            fill={screenLit ? '#1a1a3e' : '#0d1117'}
            stroke={screenLit ? 'rgba(84,197,248,0.9)' : 'rgba(255,255,255,0.5)'}
            strokeWidth="1.5"
          />
          {/* Screen area */}
          <rect
            x="3"
            y="5"
            width="16"
            height="24"
            rx="2"
            fill={screenLit
              ? 'url(#screenGradient)'
              : 'rgba(255,255,255,0.04)'}
          />
          {/* Home button */}
          <circle
            cx="11"
            cy="32"
            r="1.5"
            fill={screenLit ? 'rgba(84,197,248,0.8)' : 'rgba(255,255,255,0.2)'}
          />
          {/* Camera notch */}
          <rect
            x="9"
            y="2.5"
            width="4"
            height="1"
            rx="0.5"
            fill="rgba(255,255,255,0.15)"
          />
          {/* Screen content lines (lit state) */}
          {screenLit && (
            <>
              <rect x="5" y="8" width="8" height="1" rx="0.5" fill="rgba(84,197,248,0.6)" />
              <rect x="5" y="11" width="12" height="0.8" rx="0.4" fill="rgba(255,255,255,0.2)" />
              <rect x="5" y="13.5" width="10" height="0.8" rx="0.4" fill="rgba(255,255,255,0.15)" />
              <rect x="5" y="18" width="12" height="6" rx="1" fill="rgba(84,197,248,0.08)" />
            </>
          )}
          <defs>
            <linearGradient id="screenGradient" x1="3" y1="5" x2="19" y2="29" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1e3a5f" />
              <stop offset="50%" stopColor="#0d1b2a" />
              <stop offset="100%" stopColor="#0a0f1a" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Text cursor indicator */}
      {cursorState === 'text' && (
        <motion.div
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{ opacity: 1, scaleY: 1 }}
          exit={{ opacity: 0, scaleY: 0 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full"
          style={{ background: 'var(--flutter-blue)' }}
        />
      )}
    </motion.div>
  )
}

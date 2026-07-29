'use client'

import { useState, useEffect, useRef } from 'react'

interface MousePosition {
  x: number
  y: number
}

/**
 * Returns smoothly interpolated mouse coordinates.
 * Uses requestAnimationFrame for performance.
 */
export function useMousePosition(smoothing = 0.12): MousePosition {
  const [pos, setPos] = useState<MousePosition>({ x: 0, y: 0 })
  const target = useRef<MousePosition>({ x: 0, y: 0 })
  const current = useRef<MousePosition>({ x: 0, y: 0 })
  const rafId = useRef<number>(0)

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY }
    }

    const animate = () => {
      const dx = target.current.x - current.current.x
      const dy = target.current.y - current.current.y

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        current.current = {
          x: current.current.x + dx * smoothing,
          y: current.current.y + dy * smoothing,
        }
        setPos({ ...current.current })
      }

      rafId.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    rafId.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(rafId.current)
    }
  }, [smoothing])

  return pos
}

'use client'

import { useEffect } from 'react'

/** Initialises Lenis smooth scroll */
export function useSmoothScroll() {
  useEffect(() => {
    let lenis: import('@studio-freight/lenis').default | null = null

    async function init() {
      const Lenis = (await import('@studio-freight/lenis')).default

      lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.8,
        touchMultiplier: 1.5,
      })

      function raf(time: number) {
        lenis!.raf(time)
        requestAnimationFrame(raf)
      }

      requestAnimationFrame(raf)
    }

    init()

    return () => {
      lenis?.destroy()
    }
  }, [])
}

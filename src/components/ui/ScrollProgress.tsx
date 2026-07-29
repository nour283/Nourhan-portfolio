'use client'

import { motion, useSpring } from 'framer-motion'
import { useScrollProgress } from '@/hooks/useScrollProgress'

export function ScrollProgress() {
  const progress = useScrollProgress()
  const scaleX = useSpring(progress, { stiffness: 200, damping: 30 })

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX }}
    />
  )
}

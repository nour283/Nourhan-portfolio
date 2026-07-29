'use client'

import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/animations/variants'

interface SectionHeadingProps {
  tag?: string
  title: string
  subtitle?: string
  center?: boolean
}

export function SectionHeading({ tag, title, subtitle, center = true }: SectionHeadingProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`mb-16 ${center ? 'text-center' : ''}`}
    >
      {tag && (
        <motion.div variants={fadeUp} className="flex justify-center mb-4">
          <span className="section-tag">{tag}</span>
        </motion.div>
      )}
      <motion.h2
        variants={fadeUp}
        className="font-display text-4xl md:text-5xl font-bold text-[var(--text-primary)] leading-tight"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          className="mt-4 text-[var(--text-muted)] text-lg max-w-2xl mx-auto"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}

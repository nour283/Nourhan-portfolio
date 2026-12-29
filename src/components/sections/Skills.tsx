'use client'

import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  SiFlutter, SiDart, SiFirebase, SiGit, SiGithub, SiFigma, SiPostman,
} from 'react-icons/si'
import {
  Smartphone, Layers, Zap, Radio, MapPin, Bell, CreditCard, Database, FlaskConical,
} from 'lucide-react'
import { SKILLS } from '@/constants/data'
import { useLanguage } from '@/context/LanguageContext'
import { fadeUp, staggerContainer } from '@/animations/variants'
import { cn } from '@/utils/cn'

// Map icon strings to components
const iconComponents: Record<string, React.ReactNode> = {
  SiFlutter: <SiFlutter />,
  SiDart: <SiDart />,
  SiFirebase: <SiFirebase />,
  SiGit: <SiGit />,
  SiGithub: <SiGithub />,
  SiFigma: <SiFigma />,
  SiPostman: <SiPostman />,
  TbApi: <Zap />,
  TbStack2: <Layers />,
  TbDevicesMobile: <Smartphone />,
  Radio: <Radio />,
  MapPin: <MapPin />,
  Bell: <Bell />,
  CreditCard: <CreditCard />,
  Database: <Database />,
  FlaskConical: <FlaskConical />,
}

interface SkillCardProps {
  name: string
  icon: string
  color: string
  category: string
  index: number
}

function SkillCard({ name, icon, color, category, index }: SkillCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 20 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setHovered(false)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 800,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="skill-card relative group"
    >
      <motion.div
        animate={{
          boxShadow: hovered
            ? `0 20px 50px ${color}35, 0 0 0 1px ${color}30`
            : `0 4px 20px rgba(0,0,0,0.15), 0 0 0 1px var(--border)`,
          background: hovered
            ? `radial-gradient(circle at 50% 0%, ${color}12 0%, var(--bg-secondary) 70%)`
            : 'var(--bg-secondary)',
        }}
        transition={{ duration: 0.35 }}
        className="relative p-5 rounded-2xl flex flex-col items-center gap-3 transition-colors"
      >
        {/* Glow overlay */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${color}08 0%, transparent 60%)`,
          }}
        />

        {/* Icon */}
        <motion.div
          animate={{
            scale: hovered ? 1.15 : 1,
            filter: hovered ? `drop-shadow(0 0 10px ${color}80)` : 'none',
          }}
          transition={{ duration: 0.3 }}
          className="text-3xl relative z-10"
          style={{ color }}
        >
          {iconComponents[icon] ?? <Zap />}
        </motion.div>

        {/* Name */}
        <div className="text-center relative z-10">
          <p className="text-sm font-semibold text-[var(--text-primary)]">{name}</p>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">{category}</p>
        </div>

        {/* Bottom shine line */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full"
          animate={{
            width: hovered ? '80%' : '0%',
            opacity: hovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
        />
      </motion.div>
    </motion.div>
  )
}

export function Skills() {
  const { lang, t } = useLanguage()

  return (
    <section id="skills" className="section section-alt">
      <div className="container-custom">
        {/* Heading */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-bold text-[var(--text-primary)]">
            {t.skills.title}
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-[var(--text-muted)] text-lg max-w-xl mx-auto">
            {t.skills.subtitle}
          </motion.p>
        </motion.div>

        {/* Skills grid */}
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))' }}
        >
          {SKILLS.map((skill, i) => (
            <SkillCard key={skill.name} {...skill} index={i} />
          ))}
        </div>

        {/* Bottom flourish */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-[var(--text-muted)] text-sm">
            {lang === 'ar'
              ? 'وأكثر من ذلك في المستودعات...'
              : 'and more in the repositories...'}
          </p>
        </motion.div>
      </div>
    </section>
  )
}

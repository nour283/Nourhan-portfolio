'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, Download, Mail, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import { PERSONAL } from '@/constants/data'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/utils/cn'

/* ── Particles ────────────────────────────────────────────── */
interface Particle {
  id: number
  x: number
  y: number
  size: number
  speed: number
  opacity: number
  color: string
}

function ParticleField() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const colors = ['#54C5F8', '#A78BFA', '#22D3EE', '#3B82F6', '#8B5CF6']
    const p: Particle[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 15 + 10,
      opacity: Math.random() * 0.5 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))
    setParticles(p)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [p.opacity, p.opacity * 2, p.opacity],
          }}
          transition={{
            duration: p.speed,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  )
}

/* ── Hero Photo Illustration ─────────────────────────────────── */
function FlutterIllustration() {
  return (
    <div
      className="relative flex items-end justify-center select-none"
      style={{ width: 420, height: 520, perspective: 1000 }}
    >
      {/* ── Neon floor ring ── */}
      <div className="absolute pointer-events-none" style={{ bottom: 0, left: '50%', transform: 'translateX(-50%)', width: 320, height: 60, zIndex: 1 }}>
        {/* Main ring */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 280, height: 28,
            bottom: 0, left: '50%', transform: 'translateX(-50%)',
            border: '1.5px solid rgba(84,197,248,0.5)',
            boxShadow: '0 0 18px rgba(84,197,248,0.6), 0 0 40px rgba(84,197,248,0.3), inset 0 0 10px rgba(84,197,248,0.15)',
          }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Inner ring */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 180, height: 18,
            bottom: 4, left: '50%', transform: 'translateX(-50%)',
            border: '1px solid rgba(124,58,237,0.4)',
            boxShadow: '0 0 12px rgba(124,58,237,0.5)',
          }}
          animate={{ opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        />
        {/* Glow spread on floor */}
        <div style={{
          position: 'absolute', bottom: -4, left: '50%', transform: 'translateX(-50%)',
          width: 300, height: 30,
          background: 'radial-gradient(ellipse, rgba(84,197,248,0.15) 0%, rgba(124,58,237,0.08) 50%, transparent 70%)',
          filter: 'blur(8px)',
        }} />
      </div>

      {/* ── Tablet — tilted 3D ── */}
      <motion.div
        style={{ position: 'relative', zIndex: 10, rotateY: -12, rotateX: 4, transformStyle: 'preserve-3d', marginBottom: 24 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Tablet body */}
        <div style={{
          width: 280, height: 390,
          borderRadius: 22,
          background: 'linear-gradient(160deg, #1a1a2e 0%, #0a0a14 100%)',
          border: '1.5px solid rgba(255,255,255,0.10)',
          boxShadow: '8px 20px 60px rgba(0,0,0,0.8), -2px 0 30px rgba(84,197,248,0.08), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.07)',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* Screen — full photo, no crop */}
          <div style={{ position: 'absolute', inset: '4px', borderRadius: 18, overflow: 'hidden', background: '#050508' }}>
            <Image
              src="/me.png"
              alt="Nourhan Mohamed"
              fill
              className="object-contain object-center"
              sizes="272px"
              priority
            />
          </div>

          {/* Left edge blue glow (from the lighting in photo) */}
          <div style={{
            position: 'absolute', top: 0, left: 0, width: 40, bottom: 0,
            background: 'linear-gradient(90deg, rgba(84,197,248,0.06) 0%, transparent 100%)',
            pointerEvents: 'none', zIndex: 2,
          }} />

          {/* Camera top-center */}
          <div style={{
            position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
            width: 5, height: 5, borderRadius: '50%',
            background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.08)', zIndex: 3,
          }} />
        </div>

        {/* Right edge highlight (3D effect) */}
        <div style={{
          position: 'absolute', top: 4, right: -2, bottom: 4, width: 3,
          borderRadius: '0 3px 3px 0',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
        }} />

        {/* Bottom edge highlight */}
        <div style={{
          position: 'absolute', bottom: -2, left: 8, right: 8, height: 3,
          borderRadius: '0 0 3px 3px',
          background: 'rgba(255,255,255,0.04)',
        }} />
      </motion.div>
    </div>
  )
}

/* ── Main Hero Component ──────────────────────────────────── */
export function Hero() {
  const { lang, t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const isRtl = lang === 'ar'

  // Mouse parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 })
  const bgX = useTransform(springX, [-1, 1], [-20, 20])
  const bgY = useTransform(springY, [-1, 1], [-20, 20])

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const { innerWidth: w, innerHeight: h } = window
      mouseX.set((e.clientX / w - 0.5) * 2)
      mouseY.set((e.clientY / h - 0.5) * 2)
    }
    window.addEventListener('mousemove', handleMouse, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [mouseX, mouseY])

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollDown = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  // Typed role
  const roles = lang === 'ar'
    ? ['مطورة Flutter', 'مطورة Dart', 'مطورة تطبيقات موبايل']
    : ['Flutter Developer', 'Mobile App Developer', 'Dart Engineer']
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayed, isDeleting, roleIndex, lang])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      {/* Animated background blobs */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ x: bgX, y: bgY }}
      >
        {/* Blob 1 */}
        <motion.div
          className="absolute animate-blob"
          style={{
            width: 700,
            height: 700,
            top: '-15%',
            left: '-10%',
            background: 'radial-gradient(circle, rgba(84,197,248,0.08) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        {/* Blob 2 */}
        <motion.div
          className="absolute animate-blob"
          style={{
            width: 600,
            height: 600,
            bottom: '-10%',
            right: '-5%',
            background: 'radial-gradient(circle, rgba(124,58,237,0.10) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animationDelay: '3s',
          }}
        />
        {/* Blob 3 */}
        <motion.div
          className="absolute animate-blob"
          style={{
            width: 400,
            height: 400,
            top: '40%',
            left: '40%',
            background: 'radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 70%)',
            filter: 'blur(40px)',
            animationDelay: '6s',
          }}
        />
      </motion.div>

      {/* Particle field */}
      <ParticleField />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(var(--border-strong) 1px, transparent 1px), linear-gradient(90deg, var(--border-strong) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="container-custom relative z-10 w-full">
        <div className={cn(
          'grid gap-12 lg:gap-16 items-center min-h-screen pt-24 pb-16',
          'grid-cols-1 lg:grid-cols-2'
        )}>
          {/* Left — Text */}
          <motion.div
            initial="hidden"
            animate="visible"
            className={cn('flex flex-col', isRtl ? 'items-end text-right' : 'items-start')}
          >
            {/* Available badge */}
            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-lg md:text-xl text-[var(--text-muted)] mb-2"
            >
              {t.hero.greeting}
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black leading-[1.1] text-[var(--text-primary)] mb-3"
            >
              {lang === 'ar' ? PERSONAL.nameAr : PERSONAL.nameEn}
            </motion.h1>

            {/* Typed role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="h-10 flex items-center mb-6"
            >
              <span className="text-xl md:text-2xl font-semibold gradient-text-blue">
                {displayed}
                <span className="inline-block w-0.5 h-6 bg-[var(--flutter-blue)] ml-0.5 animate-pulse" />
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75, duration: 0.6 }}
              className="text-base md:text-lg text-[var(--text-secondary)] max-w-lg leading-relaxed mb-10"
            >
              {t.hero.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className={cn('flex flex-wrap gap-4', isRtl && 'flex-row-reverse')}
            >
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={scrollToProjects}
                className="btn-primary"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <ExternalLink size={16} />
                  {t.hero.cta_projects}
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={scrollToContact}
                className="btn-secondary"
              >
                <Mail size={16} />
                {t.hero.cta_contact}
              </motion.button>

              <motion.a
                href={PERSONAL.cvUrl}
                download
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="btn-secondary"
              >
                <Download size={16} />
                {t.hero.cta_cv}
              </motion.a>
            </motion.div>

            {/* Tech stack mini icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.6 }}
              className="flex items-center gap-3 mt-10"
            >
              <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-medium">Stack</span>
              <div className="h-px flex-1 max-w-8 bg-[var(--border-strong)]" />
              {['Flutter', 'Firebase', 'Bloc', 'Dart'].map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-medium px-2.5 py-1 rounded-full glass-sm border border-[var(--border)] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: isRtl ? -40 : 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <FlutterIllustration />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--text-muted)] hover:text-[var(--flutter-blue)] transition-colors"
      >
        <span className="text-xs uppercase tracking-widest font-medium">{t.hero.scroll}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  )
}

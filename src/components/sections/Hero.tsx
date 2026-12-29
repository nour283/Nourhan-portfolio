'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Download, Mail, MapPin, Navigation } from 'lucide-react'
import Image from 'next/image'
import { PERSONAL } from '@/constants/data'
import { useLanguage } from '@/context/LanguageContext'
import { MapBackdrop } from '@/components/ui/MapBackdrop'
import { cn } from '@/utils/cn'

const PARK_COLOR = '#E0527A'

/* ── Hero photo ───────────────────────────────────────────── */
function HeroPhoto({ location }: { location: string }) {
  return (
    <div className="relative select-none" style={{ width: 300 }}>
      {/* Soft glow behind the frame */}
      <div
        className="absolute pointer-events-none"
        style={{
          inset: -40,
          background: 'radial-gradient(ellipse at center, rgba(84,197,248,0.14) 0%, transparent 68%)',
          filter: 'blur(20px)',
        }}
      />

      {/* Frame */}
      <div
        style={{
          position: 'relative',
          width: 300,
          height: 400,
          borderRadius: 24,
          background: 'linear-gradient(160deg, #1a1a2e 0%, #0a0a14 100%)',
          border: '1.5px solid rgba(255,255,255,0.10)',
          boxShadow: '0 24px 70px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)',
          overflow: 'hidden',
        }}
      >
        {/* Square photo cropped to the frame, centred on the subject */}
        <div style={{ position: 'absolute', inset: 5, borderRadius: 19, overflow: 'hidden', background: '#050508' }}>
          <Image
            src="/me-linkedin.png"
            alt="Nourhan Mohamed"
            fill
            className="object-cover"
            style={{ objectPosition: '68% 20%' }}
            sizes="290px"
            priority
          />
        </div>

        {/* Location chip */}
        <div
          className="absolute flex items-center gap-1.5 text-xs font-semibold text-white px-3 py-1.5 rounded-full"
          style={{ bottom: 16, insetInlineStart: 16, background: 'rgba(6,8,16,0.72)', border: '1px solid rgba(255,255,255,0.14)', backdropFilter: 'blur(8px)' }}
        >
          <MapPin size={12} style={{ color: 'var(--flutter-blue)' }} />
          {location}
        </div>
      </div>
    </div>
  )
}

/* ── Main Hero Component ──────────────────────────────────── */
export function Hero() {
  const { lang, t } = useLanguage()
  const isRtl = lang === 'ar'

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'var(--bg)' }}
    >
      {/* Static background glow, one colour */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute"
          style={{
            width: 700,
            height: 700,
            top: '-15%',
            left: '-10%',
            background: 'radial-gradient(circle, rgba(84,197,248,0.08) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute"
          style={{
            width: 600,
            height: 600,
            bottom: '-10%',
            right: '-5%',
            background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Street map */}
      <MapBackdrop />

      {/* Content */}
      <div className="container-custom relative z-10 w-full">
        <div className={cn(
          'grid gap-12 lg:gap-16 items-center min-h-screen pt-24 pb-16',
          'grid-cols-1 lg:grid-cols-2'
        )}>
          {/* Text */}
          <div className={cn('flex flex-col', isRtl ? 'items-end text-right' : 'items-start')}>
            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-lg md:text-xl text-[var(--text-muted)] mb-2"
            >
              {t.hero.greeting}
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.5 }}
              className="font-display text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black leading-[1.1] text-[var(--text-primary)] mb-4"
            >
              {lang === 'ar' ? PERSONAL.nameAr : PERSONAL.nameEn}
            </motion.h1>

            {/* Role line */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26, duration: 0.5 }}
              className="text-lg md:text-xl font-semibold text-[var(--flutter-blue)] mb-5 leading-snug"
            >
              {t.hero.role}
            </motion.p>

            {/* Route card: where the trip starts and where it ends */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="w-full max-w-lg rounded-2xl p-4 mb-6 text-start"
              style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-strong)', boxShadow: 'var(--shadow-md)' }}
            >
              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center pt-1">
                  <span className="w-3.5 h-3.5 rounded-full" style={{ border: '3px solid var(--flutter-blue)' }} />
                  <span className="w-0.5 h-9 my-1" style={{ background: 'repeating-linear-gradient(to bottom, var(--border-strong) 0 4px, transparent 4px 8px)' }} />
                  <MapPin size={16} style={{ color: PARK_COLOR }} fill={PARK_COLOR} stroke="var(--bg-secondary)" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{t.hero.pickup}</p>
                  <p className="text-sm font-semibold text-[var(--text-primary)] mb-4">{t.hero.pickup_text}</p>
                  <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: PARK_COLOR }}>{t.hero.destination}</p>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{t.hero.destination_text}</p>
                </div>
              </div>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.5 }}
              className="text-base md:text-lg text-[var(--text-secondary)] max-w-lg leading-relaxed mb-8"
            >
              {t.hero.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.5 }}
              className={cn('flex flex-wrap gap-4', isRtl && 'flex-row-reverse')}
            >
              <button onClick={() => scrollTo('journey')} className="btn-primary">
                <span className="relative z-10 flex items-center gap-2">
                  <Navigation size={16} />
                  {t.hero.cta_trip}
                </span>
              </button>

              <button onClick={() => scrollTo('contact')} className="btn-secondary">
                <Mail size={16} />
                {t.hero.cta_contact}
              </button>

              <a href={PERSONAL.cvUrl} download className="btn-secondary">
                <Download size={16} />
                {t.hero.cta_cv}
              </a>
            </motion.div>

            {/* Tech stack */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-wrap items-center gap-3 mt-10"
            >
              <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-medium">Stack</span>
              <div className="h-px w-8 bg-[var(--border-strong)]" />
              {['Flutter', 'Dart', 'Bloc', 'Clean Architecture'].map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-medium px-2.5 py-1 rounded-full glass-sm border border-[var(--border)] text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <HeroPhoto location={lang === 'ar' ? PERSONAL.locationAr : PERSONAL.locationEn} />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('journey')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--text-muted)] hover:text-[var(--flutter-blue)] transition-colors"
      >
        <span className="text-xs uppercase tracking-widest font-medium">{t.hero.scroll}</span>
        <ArrowDown size={18} />
      </button>
    </section>
  )
}

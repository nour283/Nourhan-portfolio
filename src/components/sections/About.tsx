'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Mail, Phone, Download, Award, Briefcase, Code2, Trophy } from 'lucide-react'
import { PERSONAL, STATS } from '@/constants/data'
import { useLanguage } from '@/context/LanguageContext'
import { fadeUp, staggerContainer, slideLeft, slideRight, scaleUp } from '@/animations/variants'
import { cn } from '@/utils/cn'

function StatCard({ value, suffix, label, delay }: { value: string; suffix?: string; label: string; delay: number }) {
  return (
    <motion.div
      variants={scaleUp}
      custom={delay}
      className="card-glass p-5 rounded-2xl text-center group hover:border-[var(--flutter-blue)]/30 transition-colors"
    >
      <div className="font-display text-3xl font-black gradient-text-blue">
        {value}
        {suffix && <span className="text-xl ml-0.5">{suffix}</span>}
      </div>
      <div className="text-xs text-[var(--text-muted)] mt-1 font-medium">{label}</div>
    </motion.div>
  )
}

const iconMap = [
  <Briefcase key="briefcase" size={20} className="text-[var(--flutter-blue)]" />,
  <Code2 key="code" size={20} className="text-[var(--accent-purple)]" />,
  <Award key="award" size={20} className="text-[var(--accent-cyan)]" />,
  <Trophy key="trophy" size={20} className="text-amber-400" />,
]

export function About() {
  const { lang, t } = useLanguage()
  const isRtl = lang === 'ar'

  const bio = lang === 'ar' ? PERSONAL.bioAr : PERSONAL.bioEn
  const name = lang === 'ar' ? PERSONAL.fullNameAr : PERSONAL.fullNameEn
  const location = lang === 'ar' ? PERSONAL.locationAr : PERSONAL.locationEn

  return (
    <section id="about" className="section">
      <div className="container-custom">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-16"
        >
          <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-bold text-[var(--text-primary)]">
            {t.about.title}
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-[var(--text-muted)] text-lg max-w-xl mx-auto">
            {t.about.subtitle}
          </motion.p>
        </motion.div>

        <div className={cn('grid lg:grid-cols-2 gap-12 items-center', isRtl && 'direction-rtl')}>
          {/* Left — Visual */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="relative flex justify-center"
          >
            {/* Avatar card */}
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 rounded-3xl blur-3xl bg-gradient-to-br from-[var(--flutter-blue)]/20 to-[var(--accent-purple)]/15 scale-110" />

              <div className="relative card-glass rounded-3xl overflow-hidden max-w-xs mx-auto">
                {/* Square photo cropped to the frame, centred on the subject */}
                <div className="relative w-full" style={{ aspectRatio: '3/4' }}>
                  {/* Glow */}
                  <div className="absolute inset-0 pointer-events-none z-10"
                    style={{ background: 'linear-gradient(to bottom, transparent 55%, var(--bg-secondary) 100%)' }} />
                  <Image
                    src="/me-linkedin.png"
                    alt="Nourhan Mohamed"
                    fill
                    className="object-cover"
                    style={{ objectPosition: '68% 20%' }}
                    sizes="320px"
                    priority
                  />
                </div>

                {/* Info strip at bottom */}
                <div className="relative z-20 px-6 pb-5 pt-2 text-center">
                  {/* Animated border top */}
                  <motion.div
                    animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                    className="h-px w-full mb-4"
                    style={{
                      background: 'linear-gradient(90deg, transparent, var(--flutter-blue), var(--accent-purple), var(--flutter-blue), transparent)',
                      backgroundSize: '200% 100%',
                    }}
                  />
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">{name}</h3>
                  <p className="text-[var(--flutter-blue)] font-semibold text-sm mt-1">
                    {lang === 'ar' ? PERSONAL.roleAr : PERSONAL.roleEn}
                  </p>
                  {/* Online badge */}
                  <div className="flex items-center justify-center gap-1.5 mt-2">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs text-green-400 font-medium">
                      {lang === 'ar' ? 'متاحة للعمل' : 'Available for work'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Bio + Stats */}
          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className={cn('space-y-8', isRtl && 'text-right')}
          >
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">{bio}</p>

            {/* Stats grid */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {STATS.map((stat, i) => (
                <StatCard
                  key={stat.labelEn}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={lang === 'ar' ? stat.labelAr : stat.labelEn}
                  delay={i}
                />
              ))}
            </motion.div>

            {/* Highlights */}
            <div className="space-y-3">
              {[
                lang === 'ar' ? '🏆 جائزة الابتكار المركز الأول – منصة تعليمية بالذكاء الاصطناعي' : '🏆 First Place Innovation Award — AI Educational Platform',
                lang === 'ar' ? '📱 متخصصة في تطوير Flutter الاحترافي' : '📱 Specialized in professional Flutter development',
                lang === 'ar' ? '🏗️ خبرة عميقة في البنية النظيفة و Bloc/Cubit' : '🏗️ Deep expertise in Clean Architecture & Bloc/Cubit',
                lang === 'ar' ? '🔥 تكاملات Firebase متكاملة (Auth, Firestore, Storage)' : '🔥 Full Firebase integrations (Auth, Firestore, Storage)',
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-[var(--bg-tertiary)] transition-colors"
                >
                  <span className="text-base leading-none mt-0.5">{item.split(' ')[0]}</span>
                  <span className="text-sm text-[var(--text-secondary)]">{item.split(' ').slice(1).join(' ')}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

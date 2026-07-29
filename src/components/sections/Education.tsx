'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Calendar, Star, BookOpen } from 'lucide-react'
import { EDUCATION } from '@/constants/data'
import { useLanguage } from '@/context/LanguageContext'
import { fadeUp, staggerContainer, scaleUp } from '@/animations/variants'
import { cn } from '@/utils/cn'

export function Education() {
  const { lang, t } = useLanguage()
  const isRtl = lang === 'ar'

  return (
    <section id="education" className="section section-alt">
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
            {t.education.title}
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-[var(--text-muted)] text-lg max-w-xl mx-auto">
            {t.education.subtitle}
          </motion.p>
        </motion.div>

        {EDUCATION.map((edu, index) => (
          <motion.div
            key={edu.id}
            variants={scaleUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="max-w-4xl mx-auto"
          >
            <div className={cn(
              'card-glass rounded-3xl p-8 md:p-10 relative overflow-hidden group',
              'hover:border-[color:var(--flutter-blue)]/30 transition-all duration-500'
            )}>
              {/* Background gradient */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(ellipse at top left, ${edu.color}08 0%, transparent 60%)`,
                }}
              />

              {/* Decorative circle */}
              <div
                className="absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-5"
                style={{ background: edu.color }}
              />

              <div className={cn('relative z-10 grid md:grid-cols-[auto_1fr] gap-8 items-start', isRtl && 'direction-rtl')}>
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${edu.color}25 0%, ${edu.color}10 100%)`, border: `1.5px solid ${edu.color}30` }}
                >
                  <GraduationCap size={28} style={{ color: edu.color }} />
                </div>

                {/* Content */}
                <div className={isRtl ? 'text-right' : ''}>
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                        {lang === 'ar' ? edu.institutionAr : edu.institutionEn}
                      </h3>
                      <p className="text-[var(--text-secondary)] font-semibold mt-1">
                        {lang === 'ar' ? edu.facultyAr : edu.facultyEn}
                      </p>
                      <p className="text-[var(--text-muted)] text-sm mt-1">
                        {lang === 'ar' ? edu.degreeAr : edu.degreeEn}
                      </p>
                    </div>

                    {/* Grade badge */}
                    <div
                      className="flex items-center gap-2 px-4 py-2 rounded-full"
                      style={{
                        background: `${edu.color}15`,
                        border: `1.5px solid ${edu.color}30`,
                      }}
                    >
                      <Star size={14} style={{ color: edu.color }} />
                      <span className="text-sm font-bold" style={{ color: edu.color }}>
                        {lang === 'ar' ? edu.gradeAr : edu.gradeEn}
                      </span>
                    </div>
                  </div>

                  {/* Date */}
                  <div className="flex items-center gap-2 mb-4 text-sm text-[var(--text-muted)]">
                    <Calendar size={14} />
                    <span>{edu.startYear} — {edu.endYear}</span>
                  </div>

                  {/* Description */}
                  <p className="text-[var(--text-secondary)] leading-relaxed text-sm md:text-base">
                    {lang === 'ar' ? edu.descriptionAr : edu.descriptionEn}
                  </p>

                  {/* Tags */}
                  <div className={cn('flex flex-wrap gap-2 mt-5', isRtl && 'justify-end')}>
                    {['Algorithms', 'Data Structures', 'Software Engineering', 'Databases', 'OOP'].map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full font-medium glass-sm border border-[var(--border)] text-[var(--text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Timeline line at bottom */}
              <div className="mt-8 h-px bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent" />
              <div className={cn('mt-4 flex items-center gap-3 text-xs text-[var(--text-muted)]', isRtl && 'flex-row-reverse')}>
                <BookOpen size={12} />
                <span>
                  {lang === 'ar'
                    ? `تخرجت ${edu.endYear} — تقدير ${edu.gradeAr}`
                    : `Graduated ${edu.endYear} — ${edu.gradeEn} distinction`}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

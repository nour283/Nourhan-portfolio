'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, Calendar, ChevronDown, MapPin } from 'lucide-react'
import { EXPERIENCE } from '@/constants/data'
import { useLanguage } from '@/context/LanguageContext'
import { fadeUp, staggerContainer } from '@/animations/variants'
import { cn } from '@/utils/cn'

export function Experience() {
  const { lang, t } = useLanguage()
  const [expanded, setExpanded] = useState<string | null>('freelance')
  const isRtl = lang === 'ar'

  return (
    <section id="experience" className="section">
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
            {t.experience.title}
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-[var(--text-muted)] text-lg max-w-xl mx-auto">
            {t.experience.subtitle}
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Center line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--flutter-blue)]/60 via-[var(--accent-purple)]/40 to-transparent" />

          <div className="space-y-4">
            {EXPERIENCE.map((exp, index) => {
              const isOpen = expanded === exp.id
              const title = lang === 'ar' ? exp.titleAr : exp.titleEn
              const company = lang === 'ar' ? exp.companyAr : exp.companyEn
              const type = lang === 'ar' ? exp.typeAr : exp.typeAr
              const duration = lang === 'ar' ? exp.durationAr : exp.duration
              const desc = lang === 'ar' ? exp.descriptionAr : exp.descriptionEn

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={cn('relative pl-16 md:pl-20', isRtl && 'pr-16 md:pr-20 pl-0 md:pl-0')}
                >
                  {/* Timeline dot */}
                  <motion.div
                    className={cn(
                      'absolute left-3.5 md:left-5 top-6 w-5 h-5 rounded-full border-2 border-[var(--bg)] flex items-center justify-center',
                      isRtl && 'left-auto right-3.5 md:right-5'
                    )}
                    style={{ background: exp.color }}
                    animate={isOpen ? { scale: 1.3, boxShadow: `0 0 15px ${exp.color}60` } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  </motion.div>

                  {/* Card */}
                  <motion.div
                    className={cn(
                      'card-glass rounded-2xl overflow-hidden cursor-pointer',
                      isOpen && 'border-[color:var(--flutter-blue)]/25'
                    )}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setExpanded(isOpen ? null : exp.id)}
                    style={{
                      borderColor: isOpen ? `${exp.color}30` : undefined,
                    }}
                  >
                    {/* Card Header */}
                    <div className={cn('p-5 flex items-start justify-between gap-4', isRtl && 'flex-row-reverse')}>
                      <div className={cn('flex items-start gap-4', isRtl && 'flex-row-reverse')}>
                        {/* Icon */}
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{ background: `${exp.color}15`, border: `1.5px solid ${exp.color}25` }}
                        >
                          <Briefcase size={18} style={{ color: exp.color }} />
                        </div>
                        <div className={isRtl ? 'text-right' : ''}>
                          <h3 className="font-display font-bold text-[var(--text-primary)] text-base">{title}</h3>
                          <p className="text-sm font-semibold mt-0.5" style={{ color: exp.color }}>{company}</p>
                          <div className={cn('flex flex-wrap items-center gap-3 mt-1.5', isRtl && 'justify-end')}>
                            <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                              <MapPin size={11} /> {lang === 'ar' ? exp.typeAr : exp.typeEn}
                            </span>
                            <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                              <Calendar size={11} /> {duration}
                            </span>
                          </div>
                        </div>
                      </div>

                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex-shrink-0 text-[var(--text-muted)] mt-1"
                      >
                        <ChevronDown size={18} />
                      </motion.div>
                    </div>

                    {/* Expanded content */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-0 border-t border-[var(--border)]">
                            {/* Progress bar */}
                            <div className="pt-4 mb-4">
                              <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-1.5">
                                <span>{exp.startDate}</span>
                                <span>{exp.endDate === 'Present' ? (lang === 'ar' ? 'الحاضر' : 'Present') : exp.endDate}</span>
                              </div>
                              <div className="h-1 rounded-full bg-[var(--bg-tertiary)] overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: exp.endDate === 'Present' ? '90%' : '100%' }}
                                  transition={{ duration: 0.8, delay: 0.2 }}
                                  className="h-full rounded-full"
                                  style={{ background: `linear-gradient(90deg, ${exp.color}, ${exp.color}80)` }}
                                />
                              </div>
                            </div>

                            {/* Responsibilities */}
                            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                              {t.experience.responsibilities}
                            </p>
                            <ul className={cn('space-y-1.5 mb-4', isRtl && 'text-right')}>
                              {desc.map((item, i) => (
                                <motion.li
                                  key={i}
                                  initial={{ opacity: 0, x: isRtl ? 10 : -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: i * 0.06 }}
                                  className={cn('flex items-start gap-2 text-sm text-[var(--text-secondary)]', isRtl && 'flex-row-reverse')}
                                >
                                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: exp.color }} />
                                  {item}
                                </motion.li>
                              ))}
                            </ul>

                            {/* Tech tags */}
                            {exp.technologies && (
                              <>
                                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                                  {t.experience.tech_used}
                                </p>
                                <div className={cn('flex flex-wrap gap-1.5', isRtl && 'justify-end')}>
                                  {exp.technologies.map((tech) => (
                                    <span
                                      key={tech}
                                      className="text-xs px-2.5 py-1 rounded-full font-medium"
                                      style={{ background: `${exp.color}15`, color: exp.color, border: `1px solid ${exp.color}25` }}
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

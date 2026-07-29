'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { TESTIMONIALS } from '@/constants/data'
import { useLanguage } from '@/context/LanguageContext'
import { fadeUp, staggerContainer, staggerContainerSlow } from '@/animations/variants'
import { cn } from '@/utils/cn'

export function Testimonials() {
  const { lang, t } = useLanguage()

  // Auto-hide section when no testimonials
  if (!TESTIMONIALS || TESTIMONIALS.length === 0) return null

  const isRtl = lang === 'ar'

  return (
    <section id="testimonials" className="section">
      <div className="container-custom">
        {/* Heading */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-16"
        >
          <motion.div variants={fadeUp}>
            <span className="section-tag">{lang === 'ar' ? '💬 الشهادات' : '💬 Testimonials'}</span>
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-bold text-[var(--text-primary)] mt-4">
            {t.testimonials.title}
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-[var(--text-muted)] text-lg max-w-xl mx-auto">
            {t.testimonials.subtitle}
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {TESTIMONIALS.map((item, index) => {
            const name = lang === 'ar' ? item.nameAr : item.nameEn
            const role = lang === 'ar' ? item.roleAr : item.roleEn
            const content = lang === 'ar' ? item.contentAr : item.contentEn

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className={cn('card-glass rounded-3xl p-7 relative overflow-hidden', isRtl && 'text-right')}
              >
                <Quote
                  size={32}
                  className="absolute top-4 right-4 opacity-10 text-[var(--flutter-blue)]"
                />

                {/* Stars */}
                <div className={cn('flex gap-1 mb-4', isRtl && 'justify-end')}>
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6 italic">
                  &ldquo;{content}&rdquo;
                </p>

                {/* Author */}
                <div className={cn('flex items-center gap-3', isRtl && 'flex-row-reverse')}>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--flutter-blue)] to-[var(--accent-purple)] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {name.charAt(0)}
                  </div>
                  <div className={isRtl ? 'text-right' : ''}>
                    <p className="font-semibold text-[var(--text-primary)] text-sm">{name}</p>
                    <p className="text-xs text-[var(--text-muted)]">{role} · {item.company}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

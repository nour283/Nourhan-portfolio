'use client'

import { motion } from 'framer-motion'
import { Smartphone, Globe, Database, Zap, Layers, Settings, CheckCircle2 } from 'lucide-react'
import { SERVICES } from '@/constants/data'
import { useLanguage } from '@/context/LanguageContext'
import { fadeUp, staggerContainer, staggerContainerSlow } from '@/animations/variants'
import { cn } from '@/utils/cn'

const iconMap: Record<string, React.ReactNode> = {
  smartphone: <Smartphone size={24} />,
  globe: <Globe size={24} />,
  database: <Database size={24} />,
  zap: <Zap size={24} />,
  layers: <Layers size={24} />,
  settings: <Settings size={24} />,
}

export function Services() {
  const { lang, t } = useLanguage()
  const isRtl = lang === 'ar'

  return (
    <section id="services" className="section section-alt">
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
            {t.services.title}
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-[var(--text-muted)] text-lg max-w-xl mx-auto">
            {t.services.subtitle}
          </motion.p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={staggerContainerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service, index) => {
            const title = lang === 'ar' ? service.titleAr : service.titleEn
            const desc = lang === 'ar' ? service.descriptionAr : service.descriptionEn
            const features = lang === 'ar' ? service.featuresAr : service.features

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="card-glass rounded-3xl p-7 relative overflow-hidden group transition-all duration-300"
              >
                {/* Background glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                  style={{
                    background: `radial-gradient(ellipse at top left, ${service.color}08 0%, transparent 60%)`,
                  }}
                />

                {/* Border glow on hover */}
                <motion.div
                  className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ boxShadow: `inset 0 0 0 1px ${service.color}30` }}
                />

                {/* Content */}
                <div className={cn('relative z-10', isRtl && 'text-right')}>
                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 shadow-md"
                    style={{
                      background: `linear-gradient(135deg, ${service.color}20 0%, ${service.color}08 100%)`,
                      border: `1.5px solid ${service.color}25`,
                      color: service.color,
                    }}
                  >
                    {iconMap[service.icon] ?? <Zap size={24} />}
                  </motion.div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--flutter-blue)] transition-colors">
                    {title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-5">{desc}</p>

                  {/* Features */}
                  <div className="border-t border-[var(--border)] pt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
                      {t.services.features}
                    </p>
                    <ul className="space-y-2">
                      {features.map((feature) => (
                        <li
                          key={feature}
                          className={cn('flex items-center gap-2 text-sm text-[var(--text-secondary)]', isRtl && 'flex-row-reverse')}
                        >
                          <CheckCircle2 size={13} style={{ color: service.color, flexShrink: 0 }} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom accent line */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${service.color}60, transparent)` }}
                />
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Mail, ChevronRight } from 'lucide-react'
import { FaWhatsapp, FaFacebookF, FaGithub, FaLinkedin } from 'react-icons/fa'
import { PERSONAL } from '@/constants/data'
import { useLanguage } from '@/context/LanguageContext'
import { fadeUp, staggerContainer } from '@/animations/variants'
import { cn } from '@/utils/cn'

// ─── Big contact card (Email / WhatsApp style) ────────────────
function ContactCard({
  icon,
  label,
  value,
  actionLabel,
  href,
  color,
  delay,
}: {
  icon: React.ReactNode
  label: string
  value: string
  actionLabel: string
  href: string
  color: string
  delay: number
}) {
  return (
    <motion.a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className="group flex flex-col items-center text-center p-8 rounded-2xl transition-all duration-300"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {/* Icon box */}
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
        style={{
          background: `${color}18`,
          border: `1.5px solid ${color}30`,
          color,
          boxShadow: `0 0 20px ${color}15`,
        }}
      >
        {icon}
      </motion.div>

      {/* Label */}
      <h3 className="font-display text-xl font-bold text-white mb-2">{label}</h3>

      {/* Value */}
      <p className="text-[var(--text-muted)] text-sm mb-5 break-all">{value}</p>

      {/* Action link */}
      <div
        className="flex items-center gap-1.5 text-sm font-semibold transition-colors group-hover:gap-2.5"
        style={{ color }}
      >
        {actionLabel}
        <ChevronRight size={14} className="transition-transform group-hover:translate-x-0.5" />
      </div>
    </motion.a>
  )
}

// ─── Social icon button ───────────────────────────────────────
function SocialBtn({
  href,
  icon,
  label,
  delay,
}: {
  href: string
  icon: React.ReactNode
  label: string
  delay: number
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 18 }}
      whileHover={{ y: -4, scale: 1.12 }}
      whileTap={{ scale: 0.92 }}
      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white/60 hover:text-white transition-colors"
      style={{
        background: 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.10)',
      }}
    >
      {icon}
    </motion.a>
  )
}

// ─── Section ──────────────────────────────────────────────────
export function Contact() {
  const { lang, t } = useLanguage()

  const mainCards = [
    {
      icon: <Mail size={24} />,
      label: lang === 'ar' ? 'راسليني' : 'Email Me',
      value: PERSONAL.email,
      actionLabel: lang === 'ar' ? 'إرسال إيميل' : 'Send Email',
      href: `mailto:${PERSONAL.email}`,
      color: '#3B82F6',
      delay: 0.1,
    },
    {
      icon: <FaWhatsapp size={24} />,
      label: 'WhatsApp',
      value: PERSONAL.phone,
      actionLabel: lang === 'ar' ? 'فتح واتساب' : 'Open WhatsApp',
      href: PERSONAL.whatsapp,
      color: '#25D366',
      delay: 0.2,
    },
  ]

  const socials = [
    { href: PERSONAL.github,   icon: <FaGithub size={20} />,    label: 'GitHub',    delay: 0.1 },
    { href: PERSONAL.linkedin, icon: <FaLinkedin size={20} />,  label: 'LinkedIn',  delay: 0.15 },
    { href: PERSONAL.facebook, icon: <FaFacebookF size={18} />, label: 'Facebook',  delay: 0.2 },
    { href: PERSONAL.whatsapp, icon: <FaWhatsapp size={20} />,  label: 'WhatsApp',  delay: 0.25 },
  ]

  return (
    <section id="contact" className="section section-alt">
      <div className="container-custom max-w-3xl">

        {/* ── Heading ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-center mb-14"
        >
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl md:text-5xl font-bold text-[var(--text-primary)]"
          >
            {t.contact.title}
          </motion.h2>
          {/* Orange underline — matches reference */}
          <motion.div
            variants={fadeUp}
            className="mx-auto mt-3 mb-5 rounded-full"
            style={{ width: 48, height: 3, background: 'var(--flutter-blue)' }}
          />
          <motion.p variants={fadeUp} className="text-[var(--text-muted)] text-base max-w-md mx-auto">
            {t.contact.subtitle}
          </motion.p>
        </motion.div>

        {/* ── Two big cards ── */}
        <div className="grid sm:grid-cols-2 gap-5 mb-12">
          {mainCards.map((card) => (
            <ContactCard key={card.label} {...card} />
          ))}
        </div>

        {/* ── Social Media ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-widest mb-6">
            {lang === 'ar' ? 'تواصل اجتماعي' : 'Social Media'}
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {socials.map((s) => (
              <SocialBtn key={s.label} {...s} />
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}

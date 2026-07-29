'use client'

import { motion } from 'framer-motion'
import { Mail, ArrowUp, Heart } from 'lucide-react'
import { FaWhatsapp, FaGithub, FaLinkedin, FaFacebookF } from 'react-icons/fa'
import { SiFlutter } from 'react-icons/si'
import Image from 'next/image'
import { PERSONAL } from '@/constants/data'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/utils/cn'

export function Footer() {
  const { lang, t } = useLanguage()
  const year = new Date().getFullYear()

  const socials = [
    { icon: <FaGithub size={16} />, href: PERSONAL.github, label: 'GitHub' },
    { icon: <FaLinkedin size={16} />, href: PERSONAL.linkedin, label: 'LinkedIn' },
    { icon: <FaFacebookF size={16} />, href: PERSONAL.facebook, label: 'Facebook' },
    { icon: <Mail size={16} />, href: `mailto:${PERSONAL.email}`, label: 'Email' },
    { icon: <FaWhatsapp size={16} />, href: PERSONAL.whatsapp, label: 'WhatsApp' },
  ]

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--bg-secondary)] py-10">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 rounded-xl overflow-hidden flex-shrink-0">
              <Image src="/logo.png" alt="Nourhan logo" fill className="object-contain" sizes="32px" />
            </div>
            <div>
              <p className="font-display font-bold text-sm text-[var(--text-primary)]">
                {lang === 'ar' ? PERSONAL.nameAr : PERSONAL.nameEn}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {lang === 'ar' ? PERSONAL.roleAr : PERSONAL.roleEn}
              </p>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] text-center">
            <span>© {year}</span>
            <span>·</span>
            <span>{t.footer.rights}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              {t.footer.built_with}
              <Heart size={10} className="text-red-400 fill-red-400 inline" />
              <span>&amp;</span>
              <SiFlutter size={11} className="text-[var(--flutter-blue)] inline" />
            </span>
          </div>

          {/* Socials + Back to top */}
          <div className="flex items-center gap-3">
            {socials.map(({ icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 rounded-full glass-sm border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--flutter-blue)] hover:border-[var(--flutter-blue)]/40 transition-colors"
              >
                {icon}
              </motion.a>
            ))}

            <motion.button
              onClick={scrollTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={t.footer.back_top}
              title={t.footer.back_top}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--flutter-blue)] to-[var(--accent-purple)] flex items-center justify-center text-white shadow-[var(--shadow-glow-blue)] ml-1"
            >
              <ArrowUp size={14} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}

'use client'

import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useEmblaCarousel from 'embla-carousel-react'
import { X, ExternalLink, ChevronLeft, ChevronRight, Trophy, Layers, Smartphone, Tablet, Store } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import { SiGoogleplay, SiAppstore } from 'react-icons/si'
import { Flag } from 'lucide-react'
import Image from 'next/image'
import { PROJECTS } from '@/constants/data'
import type { Project } from '@/types'
import { useLanguage } from '@/context/LanguageContext'
import { fadeUp, staggerContainer } from '@/animations/variants'
import { cn } from '@/utils/cn'

// ─── card background (one theme for every project) ────────────
const CARD_THEME = {
  bg: 'linear-gradient(135deg, #0c1626 0%, #13294a 50%, #0c1626 100%)',
  overlay: 'radial-gradient(ellipse at 70% 40%, rgba(59,130,246,0.18) 0%, transparent 65%)',
}

// ─── Featured showcase (PARK) ─────────────────────────────────
function StoreButton({ store, label, href, color }: {
  store: 'play' | 'appstore'
  label: string
  href: string
  color: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
      style={{ background: `${color}26`, border: `1px solid ${color}55` }}
    >
      {store === 'play' ? <SiGoogleplay size={16} /> : <SiAppstore size={16} />}
      {label}
    </a>
  )
}

function ShowcasePhone({ project, n, label }: { project: Project; n: number; label: string }) {
  const hasShot = project.imageCount >= n
  return (
    <div
      className="relative overflow-hidden flex-shrink-0"
      style={{
        width: 150,
        height: 310,
        borderRadius: 26,
        background: 'linear-gradient(160deg, #1e2235 0%, #0a0c14 100%)',
        border: `1.5px solid ${project.color}55`,
        boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
      }}
    >
      {hasShot ? (
        <Image
          src={`/projects/${project.imageFolder}/${String(n).padStart(2, '0')}.png`}
          alt={`${project.titleEn} ${label}`}
          fill
          className="object-contain"
          sizes="150px"
        />
      ) : (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-3"
          style={{ background: `linear-gradient(160deg, ${project.color}55 0%, #0a0c14 85%)` }}
        >
          <span className="font-display text-2xl font-extrabold tracking-wide text-white">PARK</span>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-white/65">{label}</span>
        </div>
      )}
    </div>
  )
}

function FeaturedShowcase({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { lang, t } = useLanguage()
  const isRtl = lang === 'ar'
  const title = lang === 'ar' ? project.titleAr : project.titleEn
  const summary = (lang === 'ar' ? project.summaryAr : project.summaryEn) ?? ''
  const highlights = (lang === 'ar' ? project.highlightsAr : project.highlightsEn) ?? []
  const badge = lang === 'ar' ? project.badgeAr : project.badgeEn

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-[28px] mb-10"
      style={{
        background: 'linear-gradient(135deg, #1c0810 0%, #35101f 55%, #14070c 100%)',
        border: `1px solid ${project.color}40`,
        boxShadow: '0 10px 50px rgba(0,0,0,0.45)',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 85% 30%, ${project.color}30 0%, transparent 60%)` }}
      />

      <div className="relative grid gap-10 items-center p-7 md:p-10 lg:p-12 grid-cols-1 lg:grid-cols-[1.25fr_1fr]">
        {/* Text */}
        <div className={cn(isRtl && 'text-right')}>
          <div className="flex items-center gap-2 mb-4 text-xs font-bold uppercase tracking-wider" style={{ color: '#ffb3c6' }}>
            <span className="flex items-center justify-center w-7 h-7 rounded-full text-white" style={{ background: project.color }}>
              <Flag size={13} />
            </span>
            {t.projects.destination_tag}
          </div>

          {badge && (
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-5"
              style={{ background: `${project.color}25`, color: '#ffd9e3', border: `1px solid ${project.color}55` }}
            >
              <Store size={12} />
              {badge}
            </div>
          )}

          <h3 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight mb-2">{title}</h3>
          <p className="text-sm text-white/55 mb-5">
            {lang === 'ar' ? project.categoryAr : project.category}
            {' · '}
            {lang === 'ar' ? project.roleAr : project.role}
          </p>

          <p className="text-base text-white/80 leading-relaxed mb-5 max-w-xl">{summary}</p>

          <ul className="space-y-2 mb-6">
            {highlights.map(item => (
              <li key={item} className={cn('flex items-start gap-2.5 text-sm text-white/70', isRtl && 'flex-row-reverse')}>
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: project.color }} />
                {item}
              </li>
            ))}
          </ul>

          <div className={cn('flex flex-wrap gap-2 mb-7', isRtl && 'justify-end')}>
            {project.technologies.map(tech => (
              <span
                key={tech}
                className="text-[11px] font-semibold px-2.5 py-1 rounded-md"
                style={{ background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.8)', border: '1px solid rgba(255,255,255,0.12)' }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className={cn('flex flex-wrap gap-3', isRtl && 'justify-end')}>
            {project.stores?.map(store => (
              <StoreButton
                key={store.href}
                store={store.store}
                href={store.href}
                color={project.color}
                label={lang === 'ar' ? store.labelAr : store.labelEn}
              />
            ))}
          </div>

          {project.imageCount > 0 && (
            <button
              onClick={onOpen}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white transition-colors"
            >
              {lang === 'ar' ? 'عرض الشاشات' : 'View screens'}
              <ChevronRight size={15} />
            </button>
          )}
        </div>

        {/* Phones */}
        <div className="flex items-center justify-center gap-5">
          <ShowcasePhone project={project} n={1} label={lang === 'ar' ? 'الراكب' : 'Rider'} />
          <div className="hidden sm:block mt-10">
            <ShowcasePhone project={project} n={2} label={lang === 'ar' ? 'الكابتن' : 'Captain'} />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Project Card ─────────────────────────────────────────────
function ProjectCard({ project, index, onOpen }: {
  project: Project
  index: number
  onOpen: () => void
}) {
  const { lang } = useLanguage()
  const isPhone = project.mockupType !== 'tablet'
  const theme = CARD_THEME
  const title = lang === 'ar' ? project.titleAr : project.titleEn
  const desc = lang === 'ar' ? project.descriptionAr : project.descriptionEn
  const badge = lang === 'ar' ? project.badgeAr : project.badgeEn
  const hasShots = project.imageCount > 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      onClick={onOpen}
      className="group cursor-pointer rounded-[24px] overflow-hidden flex flex-col"
      style={{
        background: '#111111',
        border: '1px solid rgba(255,255,255,0.07)',
        boxShadow: '0 4px 30px rgba(0,0,0,0.4)',
      }}
      data-cursor="project"
    >
      {/* ── Top image area ── */}
      <div
        className="relative overflow-hidden"
        style={{ height: 260, background: theme.bg }}
      >
        {/* Overlay glow */}
        <div className="absolute inset-0" style={{ background: theme.overlay }} />

        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* MOBILE APP / TABLET APP badge */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.15)' }}>
          {isPhone
            ? <Smartphone size={11} className="text-white/70" />
            : <Tablet size={11} className="text-white/70" />}
          <span className="text-[10px] font-bold tracking-widest text-white/80 uppercase">
            {isPhone ? 'Mobile App' : 'Tablet App'}
          </span>
        </div>

        {/* Award badge */}
        {project.achievement && (
          <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full"
            style={{ background: `${project.color}25`, backdropFilter: 'blur(12px)', border: `1px solid ${project.color}40` }}>
            <Trophy size={10} style={{ color: project.color }} />
            <span className="text-[10px] font-bold" style={{ color: project.color }}>Award</span>
          </div>
        )}

        {/* Status badge (e.g. live on stores) */}
        {badge && !project.achievement && (
          <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full"
            style={{ background: `${project.color}25`, backdropFilter: 'blur(12px)', border: `1px solid ${project.color}40` }}>
            <Store size={10} style={{ color: project.color }} />
            <span className="text-[10px] font-bold" style={{ color: project.color }}>{badge}</span>
          </div>
        )}

        {/* Phone / Tablet mockup — centered, slightly rotated */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
        >
          {/* Main device */}
          <motion.div
            className="relative z-10"
            style={{
              width: isPhone ? 110 : 200,
              height: isPhone ? 220 : 155,
              borderRadius: isPhone ? 22 : 14,
              background: 'linear-gradient(160deg, #1e2235 0%, #0a0c14 100%)',
              border: `1.5px solid ${project.color}50`,
              boxShadow: `0 20px 60px rgba(0,0,0,0.6), 0 0 40px ${project.color}25`,
              overflow: 'hidden',
              flexShrink: 0,
            }}
            whileHover={{ rotate: -3, scale: 1.04, transition: { duration: 0.4 } }}
          >
            {hasShots ? (
              <Image
                src={`/projects/${project.imageFolder}/01.png`}
                alt={title}
                fill
                className="object-contain"
                sizes={isPhone ? '110px' : '200px'}
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-2 text-center"
                style={{ background: `linear-gradient(160deg, ${project.color}55 0%, #0a0c14 85%)` }}>
                <span className="font-display text-xl font-extrabold tracking-wide text-white">
                  {project.titleEn.split(':')[0]}
                </span>
                <span className="text-[8px] font-semibold uppercase tracking-widest text-white/60">
                  {project.category}
                </span>
              </div>
            )}
            {/* screen glare */}
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%)' }} />
          </motion.div>

          {/* Second device (behind, slightly offset) — phones only */}
          {isPhone && hasShots && (
            <motion.div
              className="absolute"
              style={{
                width: 90,
                height: 180,
                borderRadius: 18,
                background: 'linear-gradient(160deg, #1a1d2e 0%, #08090f 100%)',
                border: `1px solid ${project.color}30`,
                boxShadow: `0 12px 40px rgba(0,0,0,0.5)`,
                overflow: 'hidden',
                top: '50%',
                left: '50%',
                transform: 'translate(-5%, -44%) rotate(8deg)',
                zIndex: 5,
              }}
            >
              <Image
                src={`/projects/${project.imageFolder}/02.png`}
                alt={`${title} 2`}
                fill
                className="object-contain"
                sizes="90px"
              />
              <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.15)' }} />
            </motion.div>
          )}
        </motion.div>

        {/* Bottom fade into card body */}
        <div className="absolute bottom-0 inset-x-0 h-20 pointer-events-none"
          style={{ background: 'linear-gradient(to top, #111111, transparent)' }} />
      </div>

      {/* ── Card body ── */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Title + description */}
        <div>
          <h3 className="font-display text-xl font-bold text-white leading-tight mb-2 group-hover:text-[var(--flutter-blue)] transition-colors duration-300">
            {title}
          </h3>
          <p className="text-sm text-white/50 leading-relaxed line-clamp-2">{desc}</p>
        </div>

        {/* Tech pills */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map(tech => (
            <span key={tech}
              className="text-[11px] font-semibold px-2.5 py-1 rounded-md uppercase tracking-wide"
              style={{
                background: `${project.color}15`,
                color: project.color,
                border: `1px solid ${project.color}25`,
              }}
            >{tech}</span>
          ))}
          {project.technologies.length > 4 && (
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md text-white/30 border border-white/10">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* View Details button */}
        <motion.button
          whileHover={{ x: 4 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="mt-auto flex items-center justify-between w-full px-5 py-3.5 rounded-xl text-sm font-semibold text-white/80 hover:text-white group/btn transition-colors"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <span>{lang === 'ar' ? 'عرض التفاصيل' : 'View Details'}</span>
          <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </motion.div>
  )
}

// ─── Modal Carousel ───────────────────────────────────────────
function ModalCarousel({ project }: { project: Project }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [current, setCurrent] = useState(0)
  const isPhone = project.mockupType !== 'tablet'
  const W = isPhone ? 260 : 340
  const H = isPhone ? 500 : 420
  const R = isPhone ? 40 : 22

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', () => setCurrent(emblaApi.selectedScrollSnap()))
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    const t = setInterval(() => emblaApi.scrollNext(), 3500)
    return () => clearInterval(t)
  }, [emblaApi])

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ width: W + 44 }}>
        <div className="mx-auto" style={{ width: W }}>
          {/* Device shell */}
          <div style={{
            width: W, borderRadius: R + 4,
            background: 'linear-gradient(160deg,#1e2235 0%,#0d1117 100%)',
            border: `1.5px solid ${project.color}50`,
            boxShadow: `0 0 0 1px rgba(255,255,255,0.05),0 40px 100px rgba(0,0,0,.7),0 0 60px ${project.color}20`,
            overflow: 'hidden',
          }}>
            {/* Status bar */}
            <div className="flex items-center justify-between px-5 pt-3 pb-2">
              <span className="text-[9px] text-white/40 font-mono">9:41</span>
              <div className="flex gap-1">
                {[4,3,2].map(h=><div key={h} className="w-0.5 rounded-full bg-white/30" style={{height:h*2.5}}/>)}
              </div>
            </div>
            {/* Embla screen */}
            <div ref={emblaRef} style={{
              margin: '0 6px', borderRadius: R - 8, height: H,
              overflow: 'hidden', background: '#060810',
            }}>
              <div className="flex h-full">
                {Array.from({ length: project.imageCount }, (_, i) => i + 1).map(n => (
                  <div key={n} style={{ minWidth: '100%' }} className="relative flex-shrink-0 h-full">
                    <Image
                      src={`/projects/${project.imageFolder}/${String(n).padStart(2,'0')}.png`}
                      alt={`${project.titleEn} ${n}`}
                      fill className="object-contain" sizes={`${W}px`} draggable={false}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center pt-2 pb-3">
              <div className="w-20 h-1 rounded-full bg-white/20"/>
            </div>
          </div>
        </div>
        {/* Arrows */}
        <button onClick={prev} className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white backdrop-blur-sm transition-colors">
          <ChevronLeft size={16}/>
        </button>
        <button onClick={next} className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white backdrop-blur-sm transition-colors">
          <ChevronRight size={16}/>
        </button>
      </div>
      {/* Dots */}
      <div className="flex gap-1.5 flex-wrap justify-center max-w-xs">
        {Array.from({ length: project.imageCount }, (_, i) => (
          <button key={i} onClick={() => emblaApi?.scrollTo(i)}
            className="rounded-full transition-all duration-300"
            style={{ width: i===current ? 18 : 6, height: 4, background: i===current ? project.color : 'rgba(255,255,255,0.2)' }}
          />
        ))}
      </div>
      <p className="text-xs text-white/30">{current + 1} / {project.imageCount}</p>
    </div>
  )
}

// ─── Project Modal ────────────────────────────────────────────
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { lang, t } = useLanguage()
  const isRtl = lang === 'ar'

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div className="absolute inset-0 bg-black/85 backdrop-blur-xl" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.88, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.88, opacity: 0, y: 50 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
        className={cn(
          'relative z-10 w-full grid gap-8 items-start grid-cols-1',
          project.imageCount > 0 ? 'max-w-5xl md:grid-cols-[auto_1fr]' : 'max-w-2xl'
        )}
        onClick={e => e.stopPropagation()}
      >
        {project.imageCount > 0 && <ModalCarousel project={project} />}

        {/* Info panel */}
        <div className="rounded-3xl p-7 relative overflow-hidden" style={{
          background: '#111', border: '1px solid rgba(255,255,255,0.08)',
          maxHeight: '80vh', overflowY: 'auto',
        }}>
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-10 pointer-events-none" style={{ background: project.color }} />
          <div className={cn('relative z-10', isRtl && 'text-right')}>
            {project.achievement && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-4"
                style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}30` }}>
                <Trophy size={12} />
                {lang === 'ar' ? project.achievementAr : project.achievement}
              </div>
            )}
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
              {lang === 'ar' ? project.titleAr : project.titleEn}
            </h2>
            <div className={cn('flex flex-wrap gap-3 mb-5 text-sm text-white/50', isRtl && 'justify-end')}>
              <span>{lang === 'ar' ? project.categoryAr : project.category}</span>
              <span>·</span>
              <span>{lang === 'ar' ? project.roleAr : project.role}</span>
              {project.imageCount > 0 && (
                <>
                  <span>·</span>
                  <span className="flex items-center gap-1"><Layers size={12}/>{project.imageCount} {lang==='ar'?'شاشة':'screens'}</span>
                </>
              )}
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              {lang === 'ar' ? project.descriptionAr : project.descriptionEn}
            </p>
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-2.5">{t.projects.technologies}</p>
              <div className={cn('flex flex-wrap gap-2', isRtl && 'justify-end')}>
                {project.technologies.map(tech => (
                  <span key={tech} className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ background: `${project.color}15`, color: project.color, border: `1px solid ${project.color}25` }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className={cn('flex flex-wrap gap-3', isRtl && 'justify-end')}>
              {project.stores?.map(store => (
                <StoreButton key={store.href} store={store.store} href={store.href} color={project.color}
                  label={lang === 'ar' ? store.labelAr : store.labelEn} />
              ))}
              {project.github && (
                <motion.a href={project.github} target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, y: -1 }} whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/10 text-white hover:bg-white/15 transition-colors border border-white/10">
                  <FiGithub size={15}/>{t.projects.view_github}
                </motion.a>
              )}
              {project.demo && (
                <motion.a href={project.demo} target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.04, y: -1 }} whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white border border-white/20"
                  style={{ background: `${project.color}20` }}>
                  <ExternalLink size={15}/>{t.projects.live_demo}
                </motion.a>
              )}
            </div>
          </div>
        </div>

        <button onClick={onClose}
          className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors backdrop-blur-sm z-20">
          <X size={16}/>
        </button>
      </motion.div>
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────
export function Projects() {
  const { t } = useLanguage()
  const [active, setActive] = useState<Project | null>(null)
  const featured = PROJECTS.find(p => p.summaryEn)
  const rest = PROJECTS.filter(p => p !== featured)

  return (
    <section id="projects" className="section">
      <div className="container-custom">
        <motion.div
          variants={staggerContainer} initial="hidden" whileInView="visible"
          viewport={{ once: true, margin: '-80px' }} className="text-center mb-16"
        >
          <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-bold text-[var(--text-primary)]">
            {t.projects.title}
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-[var(--text-muted)] text-lg max-w-xl mx-auto">
            {t.projects.subtitle}
          </motion.p>
        </motion.div>

        {featured && <FeaturedShowcase project={featured} onOpen={() => setActive(featured)} />}

        <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-6 mt-14">{t.projects.others}</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {rest.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onOpen={() => setActive(project)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}

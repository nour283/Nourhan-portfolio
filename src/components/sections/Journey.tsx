'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useMotionValueEvent, useScroll } from 'framer-motion'
import { Briefcase, ChevronRight, Flag, GraduationCap, Navigation, Store } from 'lucide-react'
import { EDUCATION, EXPERIENCE } from '@/constants/data'
import { useLanguage } from '@/context/LanguageContext'
import { MapBackdrop } from '@/components/ui/MapBackdrop'
import { cn } from '@/utils/cn'

type StopKind = 'pickup' | 'stop' | 'destination'

interface Stop {
  id: string
  kind: StopKind
  label: string
  date: string
  title: string
  place: string
  meta: string
  points: string[]
  tech: string[]
  color: string
}

/** Turns the education and experience data into the stops of one route, oldest first. */
function useStops(): Stop[] {
  const { lang } = useLanguage()
  const ar = lang === 'ar'

  const edu = EDUCATION[0]
  const pickup: Stop = {
    id: edu.id,
    kind: 'pickup',
    label: ar ? 'نقطة الانطلاق' : 'Pickup',
    date: `${edu.startYear} – ${edu.endYear}`,
    title: ar ? edu.institutionAr : edu.institutionEn,
    place: ar ? edu.facultyAr : edu.facultyEn,
    meta: `${ar ? edu.degreeAr : edu.degreeEn} · ${ar ? edu.gradeAr : edu.gradeEn}`,
    points: [ar ? edu.descriptionAr : edu.descriptionEn],
    tech: [],
    color: edu.color,
  }

  const jobs = [...EXPERIENCE].reverse()
  const stops: Stop[] = jobs.map((job, i) => {
    const isLast = i === jobs.length - 1
    const end = job.endDate === 'Present' ? (ar ? 'الآن' : 'Present') : job.endDate
    // Entries with no dates show their length instead (e.g. "5 Months").
    const range = !job.startDate
      ? ar ? job.durationAr : job.duration
      : job.startDate === job.endDate ? job.startDate : `${job.startDate} – ${end}`
    const points = ar ? job.descriptionAr : job.descriptionEn
    return {
      id: job.id,
      kind: isLast ? 'destination' : 'stop',
      label: isLast ? (ar ? 'الوجهة' : 'Destination') : `${ar ? 'محطة' : 'Stop'} ${i + 1}`,
      date: ar && job.durationAr.includes('–') ? job.durationAr : range,
      title: ar ? job.companyAr : job.companyEn,
      place: job.companyEn === job.titleEn ? '' : ar ? job.titleAr : job.titleEn,
      meta: ar ? job.typeAr : job.typeEn,
      points: isLast ? points.slice(0, 3) : points.slice(0, 2),
      tech: job.technologies ?? [],
      color: job.color,
    }
  })

  return [pickup, ...stops]
}

function StopIcon({ kind }: { kind: StopKind }) {
  if (kind === 'pickup') return <GraduationCap size={18} />
  if (kind === 'destination') return <Flag size={18} />
  return <Briefcase size={16} />
}

function StopCard({ stop }: { stop: Stop }) {
  const { lang } = useLanguage()
  const ar = lang === 'ar'
  const isDestination = stop.kind === 'destination'

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45 }}
      className={cn('relative rounded-2xl p-5 md:p-6', ar && 'text-right')}
      style={{
        background: isDestination
          ? 'linear-gradient(135deg, #1c0810 0%, #35101f 60%, #14070c 100%)'
          : 'var(--bg-secondary)',
        border: `1px solid ${isDestination ? `${stop.color}55` : 'var(--border-strong)'}`,
        boxShadow: isDestination ? `0 18px 50px ${stop.color}22` : 'var(--shadow-md)',
      }}
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span
          className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
          style={{ background: `${stop.color}22`, color: isDestination ? '#ffd9e3' : stop.color }}
        >
          {stop.label}
        </span>
        <span className={cn('text-xs md:hidden', isDestination ? 'text-white/60' : 'text-[var(--text-muted)]')}>
          {stop.date}
        </span>
      </div>

      <h3
        className={cn(
          'font-display font-bold leading-tight',
          isDestination ? 'text-2xl md:text-3xl text-white' : 'text-xl text-[var(--text-primary)]'
        )}
      >
        {stop.title}
      </h3>
      <p className={cn('mt-1 text-sm font-semibold', isDestination ? 'text-white/85' : 'text-[var(--text-secondary)]')}>
        {stop.place}
      </p>
      <p className={cn('text-xs mt-0.5', isDestination ? 'text-white/55' : 'text-[var(--text-muted)]')}>{stop.meta}</p>

      <ul className="mt-4 space-y-2">
        {stop.points.map((point) => (
          <li
            key={point}
            className={cn(
              'flex items-start gap-2.5 text-sm leading-relaxed',
              isDestination ? 'text-white/75' : 'text-[var(--text-secondary)]'
            )}
          >
            <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: stop.color }} />
            {point}
          </li>
        ))}
      </ul>

      {stop.tech.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-4">
          {stop.tech.map((tech) => (
            <span
              key={tech}
              className={cn(
                'text-[11px] font-medium px-2 py-0.5 rounded-md border',
                isDestination
                  ? 'text-white/80 border-white/15 bg-white/5'
                  : 'text-[var(--text-secondary)] border-[var(--border)] bg-[var(--bg-tertiary)]'
              )}
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {isDestination && (
        <div className="flex flex-wrap items-center gap-3 mt-5">
          <span
            className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full"
            style={{ background: `${stop.color}25`, color: '#ffd9e3', border: `1px solid ${stop.color}55` }}
          >
            <Store size={12} />
            {ar ? 'متاح على Google Play و App Store' : 'Live on Google Play & App Store'}
          </span>
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-1 text-sm font-semibold text-white hover:underline"
          >
            {ar ? 'عرض التطبيقات' : 'See the apps'}
            <ChevronRight size={15} className={cn(ar && 'rotate-180')} />
          </button>
        </div>
      )}
    </motion.article>
  )
}

export function Journey() {
  const { lang } = useLanguage()
  const ar = lang === 'ar'
  const stops = useStops()

  const routeRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([])
  const [route, setRoute] = useState<{ w: number; h: number; d: string } | null>(null)

  // Build the road through the centre of every stop marker, and rebuild it when the layout changes.
  useEffect(() => {
    const el = routeRef.current
    if (!el) return

    const measure = () => {
      const box = el.getBoundingClientRect()
      const pts = nodeRefs.current
        .filter((n): n is HTMLDivElement => n !== null)
        .map((n) => {
          const b = n.getBoundingClientRect()
          return { x: b.left + b.width / 2 - box.left, y: b.top + b.height / 2 - box.top }
        })
      if (pts.length < 2) return

      const bend = box.width >= 768 ? 150 : 0
      let d = `M ${pts[0].x} ${pts[0].y}`
      pts.slice(1).forEach((p, i) => {
        const a = pts[i]
        const dy = p.y - a.y
        const side = i % 2 === 0 ? 1 : -1
        d += ` C ${a.x + bend * side} ${a.y + dy * 0.35}, ${p.x - bend * side} ${a.y + dy * 0.65}, ${p.x} ${p.y}`
      })
      setRoute({ w: box.width, h: box.height, d })
    }

    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [lang])

  // The road is drawn, and the marker travels along it, as the section scrolls past.
  const { scrollYProgress } = useScroll({ target: routeRef, offset: ['start 0.7', 'end 0.6'] })
  const markerX = useMotionValue(0)
  const markerY = useMotionValue(0)

  const placeMarker = (progress: number) => {
    const path = pathRef.current
    if (!path) return
    const point = path.getPointAtLength(path.getTotalLength() * Math.min(Math.max(progress, 0), 1))
    markerX.set(point.x)
    markerY.set(point.y)
  }

  useMotionValueEvent(scrollYProgress, 'change', placeMarker)

  useEffect(() => {
    placeMarker(scrollYProgress.get())
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route])

  return (
    <section id="journey" className="section">
      <MapBackdrop fade="top" />

      <div className="container-custom relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4">
            <span className="section-tag">
              <Navigation size={12} />
              {ar ? 'المسار' : 'The route'}
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[var(--text-primary)] leading-tight">
            {ar ? 'من الجامعة إلى المتاجر' : 'From campus to the app stores'}
          </h2>
          <p className="mt-4 text-[var(--text-muted)] text-lg max-w-2xl mx-auto">
            {ar
              ? 'كل محطة في الطريق، من أول يوم في الكلية لحد تطبيقات منشورة على Google Play و App Store.'
              : 'Every stop on the way, from the first day at university to apps live on Google Play and the App Store.'}
          </p>
        </motion.div>

        <div ref={routeRef} className="relative max-w-5xl mx-auto">
          {/* The road */}
          {route && (
            <svg
              aria-hidden="true"
              className="absolute top-0 left-0 pointer-events-none"
              width={route.w}
              height={route.h}
              viewBox={`0 0 ${route.w} ${route.h}`}
            >
              <path
                ref={pathRef}
                d={route.d}
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="3"
                strokeDasharray="2 10"
                strokeLinecap="round"
              />
              <motion.path
                d={route.d}
                fill="none"
                stroke="var(--flutter-blue)"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ pathLength: scrollYProgress }}
              />
            </svg>
          )}

          {/* The marker travelling along the road */}
          {route && (
            <motion.div
              aria-hidden="true"
              className="absolute top-0 left-0 z-20 pointer-events-none"
              style={{ x: markerX, y: markerY }}
            >
              <div
                className="flex items-center justify-center rounded-full text-white"
                style={{
                  width: 30,
                  height: 30,
                  margin: -15,
                  background: 'var(--flutter-blue)',
                  border: '3px solid var(--bg)',
                  boxShadow: '0 0 0 4px rgba(84,197,248,0.22), 0 6px 18px rgba(0,0,0,0.4)',
                }}
              >
                <Navigation size={13} className="rotate-180" fill="currentColor" style={{ color: 'var(--bg)' }} />
              </div>
            </motion.div>
          )}

          <div className="relative space-y-10 md:space-y-16">
            {stops.map((stop, i) => {
              const cardFirst = i % 2 === 0
              return (
                <div
                  key={stop.id}
                  className="grid items-center gap-x-4 md:gap-x-6 grid-cols-[44px_1fr] md:grid-cols-[1fr_96px_1fr]"
                >
                  {/* marker */}
                  <div className="row-start-1 col-start-1 md:col-start-2 flex justify-center">
                    <div
                      ref={(el) => {
                        nodeRefs.current[i] = el
                      }}
                      className="relative z-10 flex items-center justify-center rounded-full"
                      style={{
                        width: stop.kind === 'stop' ? 40 : 48,
                        height: stop.kind === 'stop' ? 40 : 48,
                        background: stop.kind === 'stop' ? 'var(--bg-secondary)' : stop.color,
                        color: stop.kind === 'stop' ? stop.color : '#fff',
                        border: `2px solid ${stop.color}`,
                        boxShadow: `0 0 0 6px var(--bg)`,
                      }}
                    >
                      <StopIcon kind={stop.kind} />
                    </div>
                  </div>

                  {/* card */}
                  <div className={cn('row-start-1 col-start-2', cardFirst ? 'md:col-start-1' : 'md:col-start-3')}>
                    <StopCard stop={stop} />
                  </div>

                  {/* date, on the other side of the road */}
                  <div
                    className={cn(
                      'hidden md:block row-start-1',
                      cardFirst ? 'md:col-start-3 text-start' : 'md:col-start-1 text-end'
                    )}
                  >
                    <p className="font-display text-2xl lg:text-3xl font-bold text-[var(--text-primary)] opacity-80">
                      {stop.date}
                    </p>
                    <p className="text-sm text-[var(--text-muted)] mt-1">{stop.meta}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

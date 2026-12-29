'use client'

import { useEffect, useState } from 'react'
import { NAV_ITEMS } from '@/constants/data'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/utils/cn'

/**
 * Side rail shown on wide screens: the page sections as stops on a route,
 * with the stop you are currently at highlighted.
 */
export function TripProgress() {
  const { lang } = useLanguage()
  const isRtl = lang === 'ar'
  const [active, setActive] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const activeIndex = NAV_ITEMS.findIndex((item) => item.id === active)

  return (
    <nav
      aria-label={lang === 'ar' ? 'تقدّم الرحلة' : 'Trip progress'}
      className={cn(
        'hidden min-[1440px]:flex fixed top-1/2 -translate-y-1/2 z-40 flex-col',
        isRtl ? 'left-6 items-start' : 'right-6 items-end'
      )}
    >
      {NAV_ITEMS.map((item, i) => {
        const isActive = item.id === active
        const passed = i <= activeIndex
        return (
          <button
            key={item.id}
            onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}
            className={cn('group relative flex items-center gap-3 h-9', isRtl && 'flex-row-reverse')}
          >
            <span
              className={cn(
                'text-xs font-semibold px-2 py-1 rounded-md transition-opacity',
                'bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--text-secondary)]',
                isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              )}
            >
              {lang === 'ar' ? item.labelAr : item.labelEn}
            </span>

            <span className="relative flex items-center justify-center w-4 h-9">
              {/* road segment to the next stop */}
              {i < NAV_ITEMS.length - 1 && (
                <span
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 w-0.5 h-9"
                  style={{ background: i < activeIndex ? 'var(--flutter-blue)' : 'var(--border-strong)' }}
                />
              )}
              <span
                className="relative rounded-full transition-all"
                style={{
                  width: isActive ? 14 : 8,
                  height: isActive ? 14 : 8,
                  background: passed ? 'var(--flutter-blue)' : 'var(--bg-tertiary)',
                  border: passed ? '2px solid var(--bg)' : '1.5px solid var(--border-strong)',
                  boxShadow: isActive ? '0 0 0 3px rgba(84,197,248,0.25)' : 'none',
                }}
              />
            </span>
          </button>
        )
      })}
    </nav>
  )
}

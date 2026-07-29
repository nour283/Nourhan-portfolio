'use client'

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react'
import { translations } from '@/constants/translations'
import type { Language, Direction } from '@/types'

type TranslationShape = typeof translations.en | typeof translations.ar

interface LanguageContextType {
  lang: Language
  dir: Direction
  t: TranslationShape
  toggleLang: () => void
  setLang: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>('en')

  // Persist language preference
  useEffect(() => {
    const saved = localStorage.getItem('portfolio-lang') as Language | null
    if (saved === 'ar' || saved === 'en') {
      setLangState(saved)
    }
  }, [])

  const setLang = useCallback((l: Language) => {
    setLangState(l)
    localStorage.setItem('portfolio-lang', l)
  }, [])

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'ar' : 'en')
  }, [lang, setLang])

  const dir: Direction = lang === 'ar' ? 'rtl' : 'ltr'
  const t = translations[lang]

  // Update document direction and lang attribute
  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    document.documentElement.setAttribute('dir', dir)
  }, [lang, dir])

  return (
    <LanguageContext.Provider value={{ lang, dir, t, toggleLang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(): LanguageContextType {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

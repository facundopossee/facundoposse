'use client'

import { usePathname } from 'next/navigation'
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { Dictionary, Lang, translations } from '@/lib/i18n'

const STORAGE_KEY = 'lang'

interface LanguageContextValue {
  lang: Lang
  t: Dictionary
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({
  initialLang,
  children,
}: {
  initialLang: Lang
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    const syncLanguage = () => {
      const requested = new URLSearchParams(window.location.search).get('lang')
      const preferred = requested === 'es' || requested === 'en'
        ? requested
        : window.localStorage.getItem(STORAGE_KEY)
      setLangState(preferred === 'es' || preferred === 'en' ? preferred : initialLang)
    }

    syncLanguage()
    window.addEventListener('popstate', syncLanguage)
    return () => window.removeEventListener('popstate', syncLanguage)
  }, [initialLang, pathname])

  useEffect(() => {
    document.documentElement.lang = lang
    if (pathname === '/') document.title = translations[lang].meta.title
  }, [lang, pathname])

  const setLang = (next: Lang) => {
    setLangState(next)
    const url = new URL(window.location.href)
    url.searchParams.set('lang', next)
    window.history.replaceState(null, '', url)
    window.localStorage.setItem(STORAGE_KEY, next)
  }

  const value = useMemo(() => ({ lang, t: translations[lang], setLang }), [lang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

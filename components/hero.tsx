'use client'

import Stack from '@/components/stack'
import { useLanguage } from '@/lib/language-context'

export default function Hero() {
  const { t, lang } = useLanguage()
  return (
    <section className="intro">
      <div>
        <p className="about-label">{lang === 'es' ? 'Sobre mí' : 'About me'}</p>
        <h1>
          <span className="sr-only">Facundo Posse — </span>
          {t.role.replace('-', '‑')}
        </h1>
        <p>{t.intro}</p>
        <p>{t.personal}</p>
        <div className="actions">
          <a href="mailto:facundopossee@gmail.com">{t.email} ↗</a>
          <a href="https://linkedin.com/in/facundopossee">LinkedIn ↗</a>
          <a href="/Facundo-Posse-CV-2026.pdf" download aria-label={t.cv}>
            <span className="cv-full">{t.cv}</span>
            <span className="cv-short">CV</span> ↓
          </a>
        </div>
      </div>
      <Stack />
    </section>
  )
}

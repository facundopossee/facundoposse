'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/lib/language-context'

const linkClass = 'inline-flex min-h-11 items-center text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]'

export default function Header() {
  const { lang, t, setLang } = useLanguage()
  const path = usePathname()
  const profile = path === '/'
  const es = lang === 'es'
  const detail = path.startsWith('/services/')
  const destination = detail ? '/services' : '/'
  const anchor = detail ? `#${path.split('/').pop()}` : ''
  const label = detail ? (es ? 'Soluciones' : 'Solutions') : (es ? 'Sobre mí' : 'About me')
  const links = profile
    ? [['#approach', t.header.navApproach], ['#experience', t.header.navExperience]]
    : [
        ['#work', path === '/services' ? (es ? 'Servicios' : 'Services') : (es ? 'Alcance' : 'Scope')],
        ['#approach', path === '/services/ai-built-apps' ? (es ? 'Modalidades' : 'Options') : (es ? 'Cómo trabajo' : 'How I work')],
      ]

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[color:rgba(9,11,9,0.9)] backdrop-blur-md">
      <a href="#main-content" className="sr-only fixed left-4 top-4 z-30 bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--background)] focus:not-sr-only">
        {t.header.skipToContent}
      </a>
      <div className="mx-auto flex min-h-16 max-w-5xl items-center justify-between gap-2 px-5 sm:px-8">
        <a href="#main-content" aria-label={t.header.logoAriaLabel} className="inline-flex min-h-11 min-w-11 items-center gap-3">
          <img src="/icon.svg" alt="" width="28" height="28" />
          <span className="hidden text-sm font-medium min-[375px]:inline">Facundo Posse</span>
        </a>
        <nav aria-label={es ? 'Navegación principal' : 'Primary navigation'} className="flex items-center gap-3 sm:gap-6">
          {links.map(([href, text]) => (
            <a key={href} href={href} className={`${linkClass} ${href === '#experience' ? '' : 'max-md:hidden'}`}>{text}</a>
          ))}
          {!profile && (
            <Link href={`${destination}?lang=${lang}${anchor}`} className="inline-flex min-h-10 items-center gap-2 border border-[var(--border)] px-4 text-sm font-medium text-[var(--accent-strong)] transition-colors hover:border-[var(--accent)]">
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4 rotate-180">
                <path d="M2 10h15m-6-6 6 6-6 6" />
              </svg>
              {label}
            </Link>
          )}
          <button type="button" onClick={() => setLang(es ? 'en' : 'es')} aria-label={t.header.langToggleLabel}
            className={`${linkClass} min-w-11 justify-center font-mono uppercase`}>
            {es ? 'EN' : 'ES'}
          </button>
        </nav>
      </div>
    </header>
  )
}

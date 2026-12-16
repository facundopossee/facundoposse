'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/lib/language-context'

export default function Header() {
  const { lang, setLang } = useLanguage()
  const path = usePathname()
  const es = lang === 'es'
  const detail = path.startsWith('/services/')
  const back = detail ? `/services?lang=${lang}#${path.split('/').pop()}` : `/?lang=${lang}`
  return (
    <header className="wrap mast">
      <a className="skip" href="#main-content">
        {es ? 'Ir al contenido' : 'Skip to content'}
      </a>
      <div className="identity">
        <img src="/icon.svg" alt="" width="28" height="28" />
        <div>
          <strong>Facundo Posse</strong>
          <span>Buenos Aires, AR</span>
        </div>
      </div>
      <nav>
        {path !== '/' && (
          <Link href={back}>← {detail ? (es ? 'Soluciones' : 'Solutions') : es ? 'Perfil' : 'Profile'}</Link>
        )}
        <button
          onClick={() => setLang(es ? 'en' : 'es')}
          aria-label={es ? 'Switch to English' : 'Cambiar a español'}
        >
          <span className={!es ? 'current' : ''}>EN</span> / <span className={es ? 'current' : ''}>ES</span>
        </button>
      </nav>
    </header>
  )
}

import type { Metadata } from 'next'
import { translations } from '@/lib/i18n'
import { requestLanguage } from '@/lib/request-language'
import ProfileData from '@/components/profile-data'
import Header from '@/components/header'
import Hero from '@/components/hero'
import Projects from '@/components/projects'
import Experience from '@/components/experience'
import { Approach, SelectedWork, Connect } from '@/components/profile'
import Footer from '@/components/footer'

const site = 'https://www.facundoposse.com.ar/'

export async function generateMetadata(): Promise<Metadata> {
  const lang = await requestLanguage()
  const meta = translations[lang].meta
  const url = lang === 'es' ? site + '?lang=es' : site
  return {
    ...meta,
    alternates: {
      canonical: url,
      languages: { en: site, es: site + '?lang=es', 'x-default': site },
    },
    openGraph: {
      ...meta,
      url,
      siteName: 'Facundo Posse',
      locale: lang === 'es' ? 'es_AR' : 'en_US',
      type: 'profile',
    },
  }
}

export default function Page() {
  return (
    <div className="portfolio">
      <ProfileData />
      <Header />
      <main id="main-content" className="wrap">
        <Hero />
        <div className="profile-columns">
          <Approach />
          <SelectedWork />
          <Experience />
          <Projects />
        </div>
        <Connect />
      </main>
      <Footer />
    </div>
  )
}

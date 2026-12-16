'use client'

import { useLanguage } from '@/lib/language-context'
import { featured } from './projects'

export default function ProfileData() {
  const { t, lang } = useLanguage()
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    inLanguage: lang,
    name: t.meta.title,
    description: t.meta.description,
    mainEntity: {
      '@type': 'Person',
      name: 'Facundo Posse',
      jobTitle: t.role,
      worksFor: { '@type': 'Organization', name: 'N5 Now' },
      homeLocation: { '@type': 'City', name: 'Buenos Aires' },
      sameAs: ['https://github.com/facundopossee', 'https://linkedin.com/in/facundopossee'],
    },
    mentions: featured.map((project) => ({
      '@type': 'SoftwareApplication',
      name: project.name,
      description: project[lang],
      url: project.href,
      creator: { '@type': 'Person', name: 'Facundo Posse' },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }}
    />
  )
}

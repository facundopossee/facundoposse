import type { Metadata } from 'next'
import { requestLanguage } from '@/lib/request-language'
import Services from './services'

const copy = {
  en: {
    title: 'Solutions | Facundo Posse',
    description: 'Custom software, process automation, technical consulting and support for apps built with AI.',
  },
  es: {
    title: 'Soluciones | Facundo Posse',
    description: 'Desarrollo a medida, automatización de procesos, consultoría técnica y soporte para apps hechas con IA.',
  },
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await requestLanguage()
  const { title, description } = copy[lang]
  return {
    title,
    description,
    openGraph: { title, description, url: 'https://www.facundoposse.com.ar/services', type: 'website' },
  }
}

export default function Page() {
  return <Services />
}

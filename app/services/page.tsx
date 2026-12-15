import type { Metadata } from 'next'
import Services from './services'

const title = 'Solutions | Facundo Posse'
const description = 'Custom software, process automation, technical consulting and support for apps built with AI.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: 'https://www.facundoposse.com.ar/services', type: 'website' },
}

export default function Page() {
  return <Services />
}

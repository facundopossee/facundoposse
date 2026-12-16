export type Lang = 'en' | 'es'

const title = 'Facundo Posse — Technical Lead & Full-Stack Engineer'
const description =
  'I lead engineering teams in banking and healthcare at N5 Now and build my own software products, including Wistamp, Retail and RifaSaaS.'

const now = new Date()
const years = now.getFullYear() - 2018 - Number(now.getMonth() < 1)
const leadYears = now.getFullYear() - 2021 - Number(now.getMonth() < 11)

export const translations = {
  en: {
    meta: { title, description },
    role: 'Technical Lead & Full-Stack Engineer',
    intro: `I’ve spent ${years}+ years building software and ${leadYears}+ leading engineering teams. At N5 Now I lead up to 15 engineers across banking and healthcare projects.`,
    personal:
      'I also build and run my own products for small businesses, from the first prototype to the first sale and beyond.',
    projects: 'My products',
    cv: 'Download CV',
    email: 'Get in touch',
    experience: 'Experience',
    present: 'now',
  },
  es: {
    meta: {
      title: 'Facundo Posse — Líder técnico e ingeniero full-stack',
      description:
        'Lidero equipos de ingeniería en banca y salud en N5 Now y desarrollo productos propios como Wistamp, Retail y RifaSaaS.',
    },
    role: 'Líder técnico e ingeniero full-stack',
    intro: `Llevo más de ${years} años desarrollando software y más de ${leadYears} como líder técnico. En N5 Now trabajo con equipos de hasta 15 ingenieros en banca y salud.`,
    personal:
      'También desarrollo y mantengo mis propios productos para pequeños negocios, desde el primer prototipo hasta la primera venta y lo que viene después.',
    projects: 'Productos propios',
    cv: 'Descargar CV',
    email: 'Escribime',
    experience: 'Experiencia',
    present: 'hoy',
  },
}

export type Dictionary = (typeof translations)[Lang]

'use client'

import { useLanguage } from '@/lib/language-context'

export const featured = [
  {
    name: 'Wistamp',
    href: 'https://www.wistamp.com/',
    es: 'Tarjetas de fidelización para comercios en Apple Wallet y Google Wallet.',
    en: 'Digital loyalty cards for local businesses in Apple Wallet and Google Wallet.',
  },
  {
    name: 'Retail',
    es: 'Catálogos online, control de stock y gestión de pedidos por WhatsApp.',
    en: 'Online catalogs, inventory tracking and WhatsApp orders for retailers.',
  },
  {
    name: 'RifaSaaS',
    href: 'https://rifasaas.com.ar/',
    es: 'Los organizadores ya vendieron más de $50.000 en tickets para sorteos a través de la plataforma.',
    en: 'Organizers have sold over $50K in raffle tickets through the platform.',
  },
]

export default function Projects() {
  const { t, lang } = useLanguage()
  return (
    <section id="projects" className="block-section">
      <h2>{t.projects}</h2>
      {featured.map((project) => {
        const base = `/projects/${project.name.toLowerCase()}`
        const content = (
          <>
            <strong>{project.name}</strong>
            <span>{project[lang]}</span>
          </>
        )
        return project.href ? (
          <a
            className="product"
            key={project.name}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content}
            <i aria-hidden="true">↗</i>
            <img className="preview" width="320" height="200" alt="" src={`${base}.jpg`} />
          </a>
        ) : (
          <details key={project.name}>
            <summary className="product">{content}</summary>
            <p className="description">
              {lang === 'es'
                ? 'Cada local comparte su propio catálogo. El cliente arma el pedido y lo envía por WhatsApp. Desde un mismo panel, vendedores y encargados de preparar los pedidos ven qué les toca hacer según su rol.'
                : 'Each shop shares its own catalog. Customers build an order and send it via WhatsApp. Sales and packing staff use the same dashboard, with different views based on their roles.'}
            </p>
          </details>
        )
      })}
      <details className="more-projects">
        <summary>
          {lang === 'es' ? 'Y una tonelada de otros proyectos' : 'And a ton of other projects'}
        </summary>
        <div className="description">
          <p>
            {lang === 'es'
              ? 'Algunos nacen de una charla con alguien que me cuenta cómo trabaja. Así terminé explorando mundos bastante distintos, desde la planificación de entrenamientos hasta lo que pasa en el mostrador de una librería. También probé cómo conectar objetos cotidianos con la web usando QR y NFC.'
              : 'Some start with a conversation about how someone works. That’s taken me from the way coaches plan training sessions to what happens at a bookstore counter. I’ve also experimented with connecting everyday objects to the web using QR codes and NFC.'}
          </p>
          <p>
            {lang === 'es'
              ? 'Me gusta armar una primera versión rápido y ver cómo la usa alguien sin que yo le explique nada. ¿Dónde se traba la persona que lo usa? ¿Qué pasos se saltea? ¿Qué vuelve a usar al día siguiente? Eso me ayuda a decidir qué mejorar y qué sacar.'
              : 'I like building a first version quickly and watching someone use it without walking them through it. Where do they get stuck? What do they skip? What do they come back to the next day? That helps me decide what to improve and what to cut.'}
          </p>
          <p>
            {lang === 'es'
              ? 'Otros los hago para mí. Por ejemplo, hice una app para seguir mis pasos desde el Apple Watch. Por ahora soy el único usuario. Esa también cuenta.'
              : 'Others I build for myself, like a step tracker for my Apple Watch. For now, I’m its only user. That one counts too.'}
          </p>
        </div>
      </details>
    </section>
  )
}

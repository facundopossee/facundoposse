'use client'

import { useLanguage } from '@/lib/language-context'

export default function Experience() {
  const { t, lang } = useLanguage()
  const es = lang === 'es'
  return (
    <section id="experience" className="block-section">
      <h2>{t.experience}</h2>
      <details>
        <summary>
          <span>
            N5 Now<span>{es ? 'Líder técnico' : 'Technical Lead'}</span>
          </span>
          <small>2021 — {t.present}</small>
        </summary>
        <div className="description">
          <p>
            {es
              ? 'Entré como desarrollador full-stack y en diciembre de 2021 pasé a liderar equipos de frontend, backend y bases de datos. También participo en entrevistas, contrataciones y propuestas técnicas para nuevos clientes.'
              : 'I joined as a full-stack engineer. In December 2021 I began leading frontend, backend and database teams. I also interview candidates, hire engineers and prepare technical proposals for new clients.'}
          </p>
          <p>
            {es
              ? 'Coordino equipos paralelos de 2 a 10 personas con QA, UX, seguridad y arquitectura. Evalué a más de 20 candidatos y contraté a unos 10. Preparo propuestas técnicas para clientes nuevos y existentes, incluyendo licitaciones de modernización de datos.'
              : 'I coordinate parallel teams of 2 to 10 people with QA, UX, security and architecture. I’ve evaluated 20+ candidates and hired about 10. I prepare technical proposals for new and existing clients, including enterprise data-modernization bids.'}
          </p>
        </div>
      </details>
      <details>
        <summary>
          <span>
            {es ? 'Desarrollador independiente' : 'Independent Product Builder'}
            <span>{es ? 'Autónomo' : 'Self-employed'}</span>
          </span>
          <small>2024 — {t.present}</small>
        </summary>
        <p className="description">
          {es
            ? 'Diseño, construyo y opero más de 5 productos SaaS para pequeños negocios como equipo de una sola persona, desde plataformas de venta hasta gestión de stock y pedidos. También armé una app nativa de iOS en SwiftUI con integración a HealthKit.'
            : 'I design, build and run 5+ SaaS products for small businesses as a one-person team, from sales platforms to stock and order management. I also built a native iOS app in SwiftUI with HealthKit integration.'}
        </p>
      </details>
      <details>
        <summary>
          <span>
            Editorial ACES<span>{es ? 'Desarrollador full-stack' : 'Full-Stack Engineer'}</span>
          </span>
          <small>2018 — 2021</small>
        </summary>
        <p className="description">
          {es
            ? 'Construí herramientas de ventas, inventario y producción con .NET y Vue. Integré Dynamics AX y migré aplicaciones y bases de datos a Azure.'
            : 'I built sales, inventory and production tools with .NET and Vue. I integrated Dynamics AX and migrated applications and databases to Azure.'}
        </p>
      </details>
      <div className="education">
        <strong>{es ? 'Sistemas de Información' : 'Information Systems'}</strong>
        <span>Universidad Adventista del Plata</span>
        <small>2018</small>
      </div>
    </section>
  )
}

'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import Stack from '@/components/stack'
import { useLanguage } from '@/lib/language-context'
import { catalog, slugs, type Slug } from './copy'

const email = (subject: string) => `mailto:facundopossee@gmail.com?subject=${encodeURIComponent(subject)}`

function ContactLinks({ title, action }: { title: string; action: string }) {
  return (
    <div className="actions">
      <a href={email(title)}>{action} ↗</a>
      <a href="https://wa.me/5491172798435" target="_blank" rel="noopener noreferrer">
        WhatsApp ↗
      </a>
    </div>
  )
}

function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="steps">
      {items.map(([label, description]) => (
        <li key={label}>
          <h3>{label}</h3>
          <p>{description}</p>
        </li>
      ))}
    </ol>
  )
}

function Questions({ items, topic }: { items: [string, string][]; topic?: string }) {
  const { lang } = useLanguage()
  return items.map(([label, text]) => (
    <details key={label}>
      <summary>{label}</summary>
      <div className="description">
        <p>{text}</p>
        {topic && (
          <a href={email(`${topic} · ${label}`)} className="service-link">
            {lang === 'es' ? 'Consultar por este tema' : 'Ask about this topic'} ↗
          </a>
        )}
      </div>
    </details>
  ))
}

function Overview() {
  const { lang, t } = useLanguage()
  const es = lang === 'es'
  const formats: [string, string][] = es
    ? [
        [
          'Consultas puntuales',
          'Si necesitás una segunda opinión, reviso el material antes de la reunión. Después te mando por escrito mi recomendación y los motivos.',
        ],
        [
          'Trabajos con precio fijo',
          'Para un cambio bien definido, como conectar dos sistemas, acordamos qué tiene que pasar para darlo por terminado. Eso queda escrito en el presupuesto.',
        ],
        [
          'Proyectos por etapas',
          'Cuando hay varias cosas por hacer, elegimos por dónde empezar. Cada etapa tiene su propio presupuesto y al terminarla decidís si seguimos con la siguiente.',
        ],
      ]
    : [
        [
          'One-off advice',
          'If you need a second opinion, I review the material before we meet. Afterwards I send you my recommendation and the reasoning behind it.',
        ],
        [
          'Fixed-price work',
          'For a specific change, like connecting two systems, we agree on how to tell when the job is done. I include that in the quote.',
        ],
        [
          'Larger projects',
          'When there’s more than one piece of work, we choose where to start. I quote each part separately so you can decide whether to continue after each delivery.',
        ],
      ]
  return (
    <>
      <section className="intro">
        <div>
          <h1>
            {es
              ? 'Desarrollo de software y consultoría técnica'
              : 'Software development and technical consulting'}
          </h1>
          <p>
            {es
              ? 'Desarrollo aplicaciones a medida y automatizo tareas para profesionales y empresas. Si ya tenés una app, reviso qué conviene cambiar antes de que inviertas en otro desarrollo.'
              : 'I build custom apps and automate routine work for professionals and businesses. If you already have an app, I can help you decide what’s worth changing before you invest in a rebuild.'}
          </p>
          <ContactLinks title={es ? 'Consulta sobre un proyecto' : 'Project inquiry'} action={t.email} />
        </div>
        <Stack />
      </section>
      <section id="work" className="block-section">
        <h2>{es ? 'Soluciones' : 'Solutions'}</h2>
        {slugs.map((key) => {
          const service = catalog[lang][key]
          return (
            <Link key={key} id={key} href={`/services/${key}?lang=${lang}`} className="service-row">
              <h3>{service.name}</h3>
              <div>
                <p>{service.summary}</p>
                <p>{service.preview}</p>
              </div>
              <i aria-hidden="true">↗</i>
            </Link>
          )
        })}
      </section>
      <section id="approach" className="block-section">
        <h2>{es ? 'Cómo trabajo' : 'How I work'}</h2>
        <p className="copy">
          {es
            ? 'Trabajás directamente conmigo. Antes de empezar te paso el alcance, el precio y los plazos. La forma de organizar el trabajo depende de lo que necesites.'
            : 'You work directly with me. I send you the scope, price and timeline before we start. How we organize the work depends on what you need.'}
        </p>
        <Steps items={formats} />
      </section>
      <section className="block-section">
        <h2>{es ? 'Antes de empezar' : 'Before we start'}</h2>
        <Questions
          items={
            es
              ? [
                  [
                    '¿Puedo pedirte que revises algo sin contratar el desarrollo?',
                    'Sí. Podés contratar una revisión y llevarte la recomendación para discutirla con tu equipo o con otro proveedor.',
                  ],
                  [
                    '¿Qué necesitás para pasarme un presupuesto?',
                    'Depende del trabajo. Para una consulta, la decisión que tenés pendiente. Para un desarrollo, qué necesitás que haga la aplicación y quién la va a usar. Podemos definir los detalles juntos.',
                  ],
                  [
                    '¿Qué gastos quedan después de la entrega?',
                    'Depende del uso. El alojamiento, el dominio y los servicios de terceros van separados del desarrollo. Te detallo cuáles hacen falta y cuáles pueden variar con el volumen.',
                  ],
                  [
                    '¿Qué pasa si después necesito cambios?',
                    'Puedo cotizar mejoras puntuales o acordar un mantenimiento mensual. También podés continuar con tu equipo usando el código y la documentación de la entrega.',
                  ],
                ]
              : [
                  [
                    'Can I book a review without hiring you to build the software?',
                    'Yes. You can take the written recommendation to your team or another developer.',
                  ],
                  [
                    'What do you need for a quote?',
                    'For advice, tell me what decision you’re facing. For a new application, tell me what it should do and who will use it. We can work out the details together.',
                  ],
                  [
                    'What costs continue after delivery?',
                    'Hosting, domains and third-party services are separate from development. I list which ones you need and how the costs might change with usage.',
                  ],
                  [
                    'What if I need changes later?',
                    'I can quote individual changes or arrange monthly maintenance. Your own team can also continue with the code and documentation.',
                  ],
                ]
          }
        />
      </section>
    </>
  )
}

function Detail({ slug }: { slug: Slug }) {
  const { lang } = useLanguage()
  const es = lang === 'es'
  const service = catalog[lang][slug]
  const ai = slug === 'ai-built-apps'
  const approach = (
    <section id="approach" className="block-section">
      <h2>{ai ? (es ? 'Qué podés contratar' : 'Service options') : es ? 'Cómo trabajo' : 'How I work'}</h2>
      <p className="copy">{service.delivery}</p>
      <Steps items={service.steps} />
    </section>
  )
  return (
    <>
      <section className="intro">
        <div>
          <h1>{service.name}</h1>
          <p>{service.intro}</p>
          <div className="actions">
            <a href={email(service.name)}>{service.action} ↗</a>
            <a href="#work">{service.scope} ↓</a>
          </div>
        </div>
        <Stack />
      </section>
      {ai && approach}
      <section id="work" className="block-section">
        <h2>{service.scope}</h2>
        <Questions items={service.work} topic={service.name} />
        {ai && (
          <a href={`/services/checklist-${lang}.pdf`} download className="service-link">
            {es ? 'Checklist de riesgos antes de compartir tu app' : 'Risk checklist before sharing your app'}{' '}
            (PDF)
          </a>
        )}
      </section>
      {!ai && approach}
    </>
  )
}

export default function Services({ slug }: { slug?: Slug }) {
  const { lang } = useLanguage()
  const es = lang === 'es'
  const service = slug && catalog[lang][slug]
  const title = service?.name ?? (es ? 'Soluciones' : 'Solutions')

  useEffect(() => {
    document.title = `${title} | Facundo Posse`
  }, [title])

  return (
    <>
      {slug ? <Detail slug={slug} /> : <Overview />}
      <section id="contact" className="block-section">
        <h2>{es ? 'Contacto' : 'Contact'}</h2>
        <p className="copy">
          {service?.contact ??
            (es
              ? 'Escribime por correo o WhatsApp. Con una breve descripción del proyecto o de la consulta alcanza para empezar.'
              : 'Email me or send me a WhatsApp message. A short description of the project or question is enough to start.')}
        </p>
        <ContactLinks title={title} action={service?.action ?? 'Email'} />
      </section>
    </>
  )
}

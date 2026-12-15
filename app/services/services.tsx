'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { useLanguage } from '@/lib/language-context'
import { catalog, slugs, type Slug } from './copy'

const container = 'mx-auto max-w-5xl px-5 sm:px-8'
const section = `${container} py-20 sm:py-28`
const heading = 'text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl'
const body = 'max-w-2xl text-pretty leading-7 text-[var(--text-secondary)]'
const button = 'inline-flex min-h-11 items-center justify-center px-5 text-sm font-medium transition-colors active:translate-y-px'
const primary = `${button} bg-[var(--accent)] text-[var(--background)] hover:bg-[var(--accent-strong)]`
const secondary = `${button} border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent-strong)]`
const link = 'inline-flex min-h-11 items-center gap-2 text-sm text-[var(--accent-strong)] hover:underline underline-offset-4'
const email = (subject: string) => `mailto:facundopossee@gmail.com?subject=${encodeURIComponent(subject)}`

function ContactLinks({ title, action }: { title: string, action: string }) {
  return (
    <div className="mt-7 flex flex-wrap gap-4">
      <a href={email(title)} className={primary}>{action}</a>
      <a href="https://wa.me/5491172798435" target="_blank" rel="noopener noreferrer" className={secondary}>WhatsApp</a>
    </div>
  )
}

function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className={`mt-12 grid border-t border-[var(--border)] ${items.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}>
      {items.map(([label, description], index) => (
        <li key={label} className="border-b border-[var(--border)] py-7 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
          <span className="font-mono text-xs text-[var(--accent)]">0{index + 1}</span>
          <h3 className="mt-3 text-lg font-medium md:mt-8">{label}</h3>
          <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">{description}</p>
        </li>
      ))}
    </ol>
  )
}

function Questions({ items, topic }: { items: [string, string][], topic?: string }) {
  const { lang } = useLanguage()
  return (
    <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
      {items.map(([label, text]) => (
        <details key={label} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-medium hover:text-[var(--accent-strong)] sm:text-lg [&::-webkit-details-marker]:hidden">
            {label}
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 text-[var(--accent)]" stroke="currentColor" strokeWidth="1.5">
              <path d="M2 10h16" />
              <path d="M10 2v16" className="group-open:hidden" />
            </svg>
          </summary>
          <div className="pb-6">
            <p className={body}>{text}</p>
            {topic && <a href={email(`${topic} · ${label}`)} className={`${link} mt-2`}>{lang === 'es' ? 'Consultar por este tema' : 'Ask about this topic'}</a>}
          </div>
        </details>
      ))}
    </div>
  )
}

function Overview() {
  const { lang, t } = useLanguage()
  const es = lang === 'es'
  const facts = [
    {
      value: es ? 'Experiencia' : 'Experience',
      label: es ? `${t.hero.proof[0].value} en desarrollo de software` : `${t.hero.proof[0].value} in software development`,
    },
    {
      value: es ? 'Liderazgo técnico' : 'Technical leadership',
      label: es ? 'Experiencia liderando equipos de desarrollo multidisciplinarios.' : 'Experience leading cross-functional software development teams.',
    },
    { value: es ? 'Idiomas' : 'Languages', label: es ? 'Español e inglés' : 'English and Spanish' },
  ]
  const formats = es ? [
    ['Consultas puntuales', 'Si necesitás una segunda opinión, reviso el material antes de la reunión. Después te mando por escrito mi recomendación y los motivos.'],
    ['Trabajos con precio fijo', 'Para un cambio bien definido, como conectar dos sistemas, acordamos qué tiene que pasar para darlo por terminado. Eso queda escrito en el presupuesto.'],
    ['Proyectos por etapas', 'Cuando hay varias cosas por hacer, elegimos por dónde empezar. Cada etapa tiene su propio presupuesto y al terminarla decidís si seguimos con la siguiente.'],
  ] : [
    ['One-off advice', 'If you need a second opinion, I review the material before we meet. Afterwards I send you my recommendation and the reasoning behind it.'],
    ['Fixed-price work', 'For a specific change, like connecting two systems, we agree on how to tell when the job is done. I include that in the quote.'],
    ['Larger projects', 'When there’s more than one piece of work, we choose where to start. I quote each part separately so you can decide whether to continue after each delivery.'],
  ]
  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className={`${container} grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.35fr_0.65fr] lg:items-center lg:gap-20`}>
          <div className="hero-reveal">
            <h1 className="text-5xl font-semibold leading-none tracking-[-0.04em] sm:text-7xl">{es ? 'Soluciones' : 'Solutions'}</h1>
            <p className="mt-6 text-balance text-2xl font-medium leading-tight tracking-[-0.025em] text-[var(--accent-strong)] sm:text-3xl">
              {es ? 'Desarrollo de software y consultoría técnica' : 'Software development and technical consulting'}
            </p>
            <p className="mt-4 max-w-xl text-pretty leading-7 text-[var(--text-secondary)]">
              {es
                ? 'Desarrollo aplicaciones a medida y automatizo tareas para profesionales y empresas. También reviso software existente y asesoro a equipos que necesitan decidir qué conviene cambiar antes de invertir en un desarrollo.'
                : 'I build custom applications and automate routine work for independent professionals and businesses. I also review existing software and advise teams on which changes are worth the investment.'}
            </p>
            <ContactLinks title={es ? 'Consulta sobre un proyecto' : 'Project inquiry'} action={t.hero.emailCta} />
          </div>
          <dl className="hero-proof border-t border-[var(--border)] lg:border-t-0">
            {facts.map(({ value, label }) => (
              <div key={value} className="grid gap-1 border-b border-[var(--border)] py-5">
                <dt className="font-mono text-sm text-[var(--accent)]">{value}</dt>
                <dd className="text-sm leading-6 text-[var(--text-secondary)]">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section id="work" className={`${section} scroll-mt-16`}>
        <h2 className={heading}>{es ? 'Servicios' : 'Services'}</h2>
        <ul className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {slugs.map(key => {
            const service = catalog[lang][key]
            return (
              <li key={key} id={key} className="scroll-mt-20 target:bg-[var(--surface)]">
                <Link href={`/services/${key}?lang=${lang}`} className="group grid gap-4 py-9 md:grid-cols-[16rem_1fr] md:gap-12">
                  <h3 className="text-xl font-medium tracking-tight group-hover:text-[var(--accent-strong)]">{service.name}</h3>
                  <div>
                    <p className={body}>{service.summary}</p>
                    <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">{service.preview}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-strong)] group-hover:underline">
                      {es ? 'Ver servicio' : 'View service'}
                      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1">
                        <path d="M2 10h15m-6-6 6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
      <section id="approach" className="scroll-mt-16 border-y border-[var(--border)] bg-[var(--surface)]">
        <div className={section}>
          <h2 className={heading}>{es ? 'Cómo trabajo' : 'How I work'}</h2>
          <p className={`${body} mt-5`}>{es
            ? 'Trabajás directamente conmigo. Antes de empezar te paso el alcance, el precio y los plazos. La forma de organizar el trabajo depende de lo que necesites.'
            : 'You work directly with me. I send you the scope, price and timeline before we start. How we organize the work depends on what you need.'}</p>
          <dl className="mt-12 grid gap-8 border-t border-[var(--border)] pt-8 md:grid-cols-3 md:gap-12">
            {formats.map(([label, description]) => (
              <div key={label}>
                <dt className="text-lg font-medium">{label}</dt>
                <dd className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className={section}>
        <h2 className={heading}>{es ? 'Antes de empezar' : 'Before we start'}</h2>
        <Questions items={es ? [
          ['¿Puedo pedirte que revises algo sin contratar el desarrollo?', 'Sí. Podés contratar una revisión y llevarte la recomendación para discutirla con tu equipo o con otro proveedor.'],
          ['¿Qué necesitás para pasarme un presupuesto?', 'Depende del trabajo. Para una consulta, la decisión que tenés pendiente. Para un desarrollo, qué necesitás que haga la aplicación y quién la va a usar. Podemos definir los detalles juntos.'],
          ['¿Qué gastos quedan después de la entrega?', 'Depende del uso. El alojamiento, el dominio y los servicios de terceros van separados del desarrollo. Te detallo cuáles hacen falta y cuáles pueden variar con el volumen.'],
          ['¿Qué pasa si después necesito cambios?', 'Puedo cotizar mejoras puntuales o acordar un mantenimiento mensual. También podés continuar con tu equipo usando el código y la documentación de la entrega.'],
        ] : [
          ['Can I book a review without hiring you to build the software?', 'Yes. You can take the written recommendation to your team or another developer.'],
          ['What do you need for a quote?', 'For advice, tell me what decision you’re facing. For a new application, tell me what it should do and who will use it. We can work out the details together.'],
          ['What costs continue after delivery?', 'Hosting, domains and third-party services are separate from development. I list which ones you need and how the costs might change with usage.'],
          ['What if I need changes later?', 'I can quote individual changes or arrange monthly maintenance. Your own team can also continue with the code and documentation.'],
        ]} />
      </section>
    </>
  )
}

function Detail({ slug }: { slug: Slug }) {
  const { lang } = useLanguage()
  const es = lang === 'es'
  const service = catalog[lang][slug]
  const ai = slug === 'ai-built-apps'
  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className={`${container} py-12 sm:py-20`}>
          <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.04em] sm:text-6xl">{service.name}</h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-[var(--text-secondary)]">{service.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={email(service.name)} className={primary}>{service.action}</a>
            <a href="#work" className={link}>{service.scope}</a>
          </div>
        </div>
      </section>
      <section id="work" className={`${section} scroll-mt-16`}>
        <h2 className={heading}>{service.scope}</h2>
        <Questions items={service.work} topic={service.name} />
        {ai && (
          <a href={`/services/checklist-${lang}.pdf`} download className={`${link} mt-6 underline`}>
            {es ? 'Checklist de riesgos antes de compartir tu app' : 'Risk checklist before sharing your app'} (PDF)
          </a>
        )}
      </section>
      <section id="approach" className="scroll-mt-16 border-t border-[var(--border)] bg-[var(--surface)]">
        <div className={section}>
          <h2 className={heading}>{ai ? (es ? 'Qué podés contratar' : 'Service options') : (es ? 'Cómo trabajo' : 'How I work')}</h2>
          <p className={`${body} mt-5`}>{service.delivery}</p>
          <Steps items={service.steps} />
        </div>
      </section>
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
      <section id="contact" className="scroll-mt-16 border-t border-[var(--border)] bg-[var(--surface-strong)]">
        <div className={section}>
          <h2 className={heading}>{es ? 'Contacto' : 'Contact'}</h2>
          <p className={`${body} mt-5`}>{service?.contact ?? (es
            ? 'Escribime por correo o WhatsApp. Con una breve descripción del proyecto o de la consulta alcanza para empezar.'
            : 'Email me or send me a WhatsApp message. A short description of the project or question is enough to start.')}</p>
          <ContactLinks title={title} action={service?.action ?? 'Email'} />
        </div>
      </section>
    </>
  )
}

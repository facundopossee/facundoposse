'use client'

import { useLanguage } from '@/lib/language-context'

export function Approach() {
  const { lang } = useLanguage()
  const es = lang === 'es'
  return (
    <section id="approach" className="block-section">
      <h2>{es ? 'Qué hago' : 'What I do'}</h2>
      <div className="profile-copy">
        <p>
          <strong>{es ? 'Liderazgo técnico.' : 'Technical leadership.'}</strong>{' '}
          {es
            ? 'Trabajo con producto para decidir qué construir. Acompaño a los ingenieros en sesiones de programación en pareja y revisiones de código.'
            : 'I work with product teams to decide what to build. I mentor engineers through pair programming and code reviews.'}
        </p>
        <p>
          <strong>{es ? 'Arquitectura y desarrollo.' : 'Architecture and development.'}</strong>{' '}
          {es
            ? 'Diseño sistemas, escribo código y me ocupo de la infraestructura en AWS y Azure, desde los despliegues hasta el monitoreo.'
            : 'I design systems, write code and manage infrastructure on AWS and Azure, from deployment to monitoring.'}
        </p>
        <p>
          <strong>{es ? 'IA y automatización.' : 'AI and automation.'}</strong>{' '}
          {es
            ? 'Configuro agentes de IA para el equipo y automatizo tareas repetitivas. Armé más de 400 pruebas con Playwright que corremos antes de cada lanzamiento.'
            : 'I set up AI coding agents for the team and automate repetitive tasks. I built a suite of 400+ Playwright tests that run before every release.'}
        </p>
      </div>
      <details>
        <summary>{es ? 'Tecnologías que uso' : 'Tools I use'}</summary>
        <div className="description">
          <p>React, Next.js, React Native, SwiftUI, Vue.js</p>
          <p>Node.js, Python, .NET, PostgreSQL, Supabase</p>
          <p>AWS, Azure, Vercel, Playwright, Claude Code, Codex</p>
        </div>
      </details>
    </section>
  )
}

export function SelectedWork() {
  const { lang } = useLanguage()
  const es = lang === 'es'
  return (
    <section className="block-section" id="work">
      <h2>{es ? 'Trabajo destacado en N5 Now' : 'Selected work at N5 Now'}</h2>
      <article>
        <h3>
          Credicorp Bank <small>{es ? 'Banca · Panamá' : 'Banking · Panama'}</small>
        </h3>
        <p>
          {es
            ? 'Lidero el desarrollo de la app de banca móvil. Trabajamos en acceso biométrico, billeteras digitales e información de tarjetas en tiempo real.'
            : 'I lead development of the mobile banking app. Our work includes biometric sign-in, digital wallets and real-time card data.'}
        </p>
        <div className="metric">
          <span>{es ? '30.000 usuarios activos' : '30K active users'}</span>{' '}
          <span>{es ? '+$230M en transferencias al mes' : '$230M+ in transfers per month'}</span>
        </div>
      </article>
      <article>
        <h3>
          Hospital Británico <small>{es ? 'Salud · Argentina' : 'Healthcare · Argentina'}</small>
        </h3>
        <p>
          {es
            ? 'Desarrollé sistemas de turnos y recetas electrónicas e integré la facturación del portal de prestadores con los sistemas del hospital.'
            : 'I built appointment and e-prescription systems and integrated provider billing with the hospital’s systems.'}
        </p>
        <div className="metric">
          <span>{es ? '100.000 pacientes' : '100K patients'}</span>{' '}
          <span>{es ? '30.000 afiliados al plan de salud' : '30K health plan members'}</span>
        </div>
      </article>
    </section>
  )
}

export function Connect() {
  const { lang, t } = useLanguage()
  return (
    <section className="block-section connect" id="contact">
      <h2>{lang === 'es' ? 'Contacto' : 'Connect'}</h2>
      <div>
        <p>
          {lang === 'es'
            ? 'Me interesa sumarme cuando todavía hay decisiones de producto por tomar. Si estás armando un equipo o pensando qué construir, hablemos.'
            : 'I like getting involved while the product is still taking shape. If you’re building a team or figuring out what to build next, let’s talk.'}
        </p>
        <a href="/Facundo-Posse-CV-2026.pdf" download>
          {t.cv} ↓
        </a>
      </div>
    </section>
  )
}

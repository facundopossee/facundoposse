'use client'

import { useState } from 'react'
import { useLanguage } from '@/lib/language-context'

export default function Stack() {
  const { lang } = useLanguage()
  const [expanded, setExpanded] = useState(false)
  const [hover, setHover] = useState(false)

  return (
    <button
      className="stack"
      aria-label={lang === 'es' ? 'Separar las capas de la aplicación' : 'Separate the application layers'}
      aria-pressed={expanded}
      data-open={expanded || hover}
      onPointerEnter={(event) => setHover(event.pointerType === 'mouse')}
      onPointerLeave={() => setHover(false)}
      onClick={() => {
        setHover(false)
        setExpanded(!expanded)
      }}
    >
      <span aria-hidden="true">
        <span className="layer">
          <svg viewBox="0 0 100 100">
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={`M12 ${15 + i * 10}h76 M${15 + i * 10} 12v76`} opacity=".55" />
            ))}
          </svg>
        </span>
        <span className="layer">
          <svg viewBox="0 0 100 100">
            <path d="M8 72h24l12-12h12l12 12h24M8 83h32l10-10 10 10h32M20 8v24l15 15H8M80 8v24L65 47h27M50 8v48" />
            {[12, 50, 88].map((x) => (
              <circle key={x} cx={x} cy={x === 50 ? 56 : 72} r="3" fill="currentColor" />
            ))}
          </svg>
        </span>
        <span className="layer">
          <svg viewBox="0 0 100 100">
            <path d="M0 20h100" />
            {[10, 17, 24].map((x) => (
              <circle key={x} cx={x} cy="10" r="1.6" fill="currentColor" />
            ))}
            <path
              d="m36 46-14 13 14 13m28-26 14 13-14 13M55 39 45 79"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </button>
  )
}

import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { LanguageProvider } from '@/lib/language-context'
import { requestLanguage } from '@/lib/request-language'
import ScrollReveal from '@/components/scroll-reveal'
import './globals.css'

export const metadata: Metadata = {
  icons: {
    icon: '/icon.svg',
  },
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await requestLanguage()
  return (
    <html lang={lang} className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased">
        <LanguageProvider initialLang={lang}>{children}</LanguageProvider>
        <ScrollReveal />
      </body>
    </html>
  )
}

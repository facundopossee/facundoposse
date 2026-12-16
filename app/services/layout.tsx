import Header from '@/components/header'
import Footer from '@/components/footer'

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main-content" className="wrap">{children}</main>
      <Footer />
    </>
  )
}

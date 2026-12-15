import type { Metadata } from 'next'
import { catalog, slugs, type Slug } from '../copy'
import Services from '../services'

type Props = { params: Promise<{ slug: Slug }> }

export const dynamicParams = false

export function generateStaticParams() {
  return slugs.map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const { name, summary: description } = catalog.en[slug]
  const title = `${name} | Facundo Posse`
  return {
    title,
    description,
    openGraph: { title, description, url: `https://www.facundoposse.com.ar/services/${slug}`, type: 'website' },
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  return <Services slug={slug} />
}

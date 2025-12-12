import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/sections/hero'
import { Vision } from '@/components/sections/vision'
import { About } from '@/components/sections/about'
import { JoinUs } from '@/components/sections/join-us'
import { Footer } from '@/components/sections/footer'
import { Suspense } from 'react'
import { type Locale } from '@/lib/i18n/translations'

async function getLocale (searchParams: Promise<{ lang?: string }>): Promise<Locale> {
  const params = await searchParams
  const lang = params?.lang
  return lang === 'de' || lang === 'en' ? lang : 'en'
}

export default async function Home ({
  searchParams
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const locale = await getLocale(searchParams)

  return (
    <>
      <Suspense fallback={<div className='h-16' />}>
        <Navigation locale={locale} />
      </Suspense>
      <main>
        <Hero locale={locale} />
        <Vision locale={locale} />
        <About locale={locale} />
        <JoinUs locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  )
}

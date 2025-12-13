import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/sections/footer'
import { Suspense } from 'react'
import { type Locale } from '@/lib/i18n/translations'
import { getTranslations } from '@/lib/i18n/translations'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SectionWrapper } from '@/components/sections/section-wrapper'

function getLocale (lang: string | undefined): Locale {
  return lang === 'de' || lang === 'en' ? lang : 'en'
}

export default async function JoinPage ({
  params
}: {
  params: Promise<{ lang?: string }>
}) {
  const resolvedParams = await params
  const locale = getLocale(resolvedParams?.lang)
  const t = getTranslations(locale)

  return (
    <>
      <Suspense fallback={<div className='h-16' />}>
        <Navigation locale={locale} />
      </Suspense>
      <main>
        <SectionWrapper>
          <section className='py-24 px-4 sm:px-6 lg:px-8 pt-32'>
            <div className='container mx-auto max-w-6xl'>
              <h1 className='text-5xl sm:text-6xl font-bold text-center mb-6 text-amber-100'>
                {t.joinUs.page.hero.title}
              </h1>
              <p className='text-xl text-amber-200/80 text-center mb-16 max-w-3xl mx-auto leading-relaxed'>
                {t.joinUs.page.hero.introduction}
              </p>
            </div>
          </section>
        </SectionWrapper>

        <SectionWrapper>
          <section className='py-24 px-4 sm:px-6 lg:px-8'>
            <div className='container mx-auto max-w-6xl'>
              <h2 className='text-4xl sm:text-5xl font-bold text-center mb-8 text-amber-100'>
                {t.joinUs.page.donation.title}
              </h2>

              <div className='max-w-4xl mx-auto'>
                <Card className='mb-12'>
                  <CardHeader>
                    <CardTitle>{t.joinUs.page.donation.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className='text-base leading-relaxed mb-6'>
                      {t.joinUs.page.donation.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter>
                    <Button className='w-full' size='lg'>
                      {t.joinUs.page.donation.cta}
                    </Button>
                  </CardFooter>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>{t.joinUs.page.card10.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className='text-base leading-relaxed mb-4'>
                      {t.joinUs.page.card10.description}
                    </CardDescription>
                    <p className='text-sm text-amber-300/70 italic'>
                      {t.joinUs.page.card10.discountInfo}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button variant='secondary' className='w-full' size='lg'>
                      {t.joinUs.page.card10.cta}
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </section>
        </SectionWrapper>
      </main>
      <Footer locale={locale} />
    </>
  )
}


import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/sections/footer'
import { Suspense } from 'react'
import { type Locale } from '@/lib/i18n/translations'
import { getTranslations } from '@/lib/i18n/translations'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SectionWrapper } from '@/components/sections/section-wrapper'

function getLocale (lang: string | undefined): Locale {
  return lang === 'de' || lang === 'en' ? lang : 'en'
}

export default async function BusinessPage ({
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
                {t.business.page.hero.title}
              </h1>
              <p className='text-xl text-amber-200/80 text-center mb-12 max-w-3xl mx-auto leading-relaxed'>
                {t.business.page.hero.subtitle}
              </p>
              <div className='text-center'>
                <a href='mailto:hello@longevitystudio.com?subject=Business Program Inquiry'>
                  <Button size='lg'>
                    {t.business.page.hero.cta}
                  </Button>
                </a>
              </div>
            </div>
          </section>
        </SectionWrapper>

        <SectionWrapper>
          <section className='py-24 px-4 sm:px-6 lg:px-8'>
            <div className='container mx-auto max-w-6xl'>
              <h2 className='text-4xl sm:text-5xl font-bold text-center mb-8 text-amber-100'>
                {t.business.page.program.title}
              </h2>
              <p className='text-lg text-amber-200/80 text-center mb-12 max-w-3xl mx-auto leading-relaxed'>
                {t.business.page.program.description}
              </p>

              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12'>
                <Card>
                  <CardHeader>
                    <div className='w-20 h-20 rounded-full bg-gradient-to-br from-amber-800/40 to-amber-900/40 border border-amber-700/30 mx-auto mb-4 flex items-center justify-center'>
                      <div className='w-16 h-16 rounded-full bg-gradient-to-br from-amber-600/30 to-amber-700/30' />
                    </div>
                    <CardTitle className='text-center text-lg'>
                      {t.business.page.program.blocks.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className='text-center'>
                      {t.business.page.program.blocks.duration}
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className='w-20 h-20 rounded-full bg-gradient-to-br from-amber-800/40 to-amber-900/40 border border-amber-700/30 mx-auto mb-4 flex items-center justify-center'>
                      <div className='w-16 h-16 rounded-full bg-gradient-to-br from-amber-600/30 to-amber-700/30' />
                    </div>
                    <CardTitle className='text-center text-lg'>
                      {t.business.page.program.groupSize.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className='text-center'>
                      {t.business.page.program.groupSize.size}
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className='w-20 h-20 rounded-full bg-gradient-to-br from-amber-800/40 to-amber-900/40 border border-amber-700/30 mx-auto mb-4 flex items-center justify-center'>
                      <div className='w-16 h-16 rounded-full bg-gradient-to-br from-amber-600/30 to-amber-700/30' />
                    </div>
                    <CardTitle className='text-center text-lg'>
                      {t.business.page.program.physio.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className='text-center'>
                      {t.business.page.program.physio.experience}
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className='w-20 h-20 rounded-full bg-gradient-to-br from-amber-800/40 to-amber-900/40 border border-amber-700/30 mx-auto mb-4 flex items-center justify-center'>
                      <div className='w-16 h-16 rounded-full bg-gradient-to-br from-amber-600/30 to-amber-700/30' />
                    </div>
                    <CardTitle className='text-center text-lg'>
                      {t.business.page.program.focus.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className='text-sm text-amber-200/70 space-y-2 text-center'>
                      {t.business.page.program.focus.items.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                {t.business.page.program.features.map((feature) => (
                  <Card key={feature.id}>
                    <CardHeader>
                      <CardTitle className='text-lg mb-2'>{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription>{feature.description}</CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </SectionWrapper>

        <SectionWrapper>
          <section className='py-24 px-4 sm:px-6 lg:px-8'>
            <div className='container mx-auto max-w-6xl'>
              <h2 className='text-4xl sm:text-5xl font-bold text-center mb-12 text-amber-100'>
                {t.business.page.benefits.title}
              </h2>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                {t.business.page.benefits.items.map((benefit) => (
                  <Card key={benefit.id}>
                    <CardHeader>
                      <CardTitle>{benefit.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className='text-base leading-relaxed'>
                        {benefit.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </SectionWrapper>

        <SectionWrapper>
          <section className='py-24 px-4 sm:px-6 lg:px-8'>
            <div className='container mx-auto max-w-6xl'>
              <h2 className='text-4xl sm:text-5xl font-bold text-center mb-12 text-amber-100'>
                {t.business.page.howItWorks.title}
              </h2>

              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                {t.business.page.howItWorks.steps.map((step) => (
                  <Card key={step.id} className='relative'>
                    <CardHeader>
                      <div className='absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-amber-700/80 to-amber-900/80 border-2 border-amber-600/50 flex items-center justify-center text-amber-50 font-bold text-lg shadow-lg'>
                        {step.number}
                      </div>
                      <CardTitle className='mt-4 text-xl'>{step.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className='text-base leading-relaxed'>
                        {step.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        </SectionWrapper>

        <SectionWrapper>
          <section className='py-24 px-4 sm:px-6 lg:px-8'>
            <div className='container mx-auto max-w-4xl'>
              <h2 className='text-4xl sm:text-5xl font-bold text-center mb-6 text-amber-100'>
                {t.business.page.contact.title}
              </h2>
              <p className='text-lg text-amber-200/80 text-center mb-8 max-w-2xl mx-auto leading-relaxed'>
                {t.business.page.contact.description}
              </p>
              <div className='text-center'>
                <a href='mailto:hello@longevitystudio.com?subject=Business Program Inquiry'>
                  <Button size='lg'>
                    {t.business.page.contact.cta}
                  </Button>
                </a>
              </div>
            </div>
          </section>
        </SectionWrapper>
      </main>
      <Footer locale={locale} />
    </>
  )
}


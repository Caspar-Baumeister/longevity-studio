import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/sections/footer'
import { Suspense } from 'react'
import { type Locale } from '@/lib/i18n/translations'
import { getTranslations } from '@/lib/i18n/translations'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SectionWrapper } from '@/components/sections/section-wrapper'

function getLocale (lang: string | undefined): Locale {
  return lang === 'de' || lang === 'en' ? lang : 'en'
}

export default async function AboutPage ({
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
                {t.about.page.hero.title}
              </h1>
              <p className='text-xl text-amber-200/80 text-center mb-16 max-w-3xl mx-auto leading-relaxed'>
                {t.about.page.hero.introduction}
              </p>
            </div>
          </section>
        </SectionWrapper>

        <SectionWrapper>
          <section className='py-24 px-4 sm:px-6 lg:px-8'>
            <div className='container mx-auto max-w-6xl'>
              <h2 className='text-4xl sm:text-5xl font-bold text-center mb-4 text-amber-100'>
                {t.about.page.founders.title}
              </h2>
              <p className='text-lg text-amber-200/80 text-center mb-4 text-amber-300/70'>
                {t.about.page.founders.subtitle}
              </p>

              <div className='grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-16'>
                {t.about.page.founders.members.map((member) => (
                  <Card key={member.id}>
                    <CardHeader>
                      <div className='w-32 h-32 rounded-full bg-gradient-to-br from-amber-800/40 to-amber-900/40 border border-amber-700/30 mx-auto mb-4 flex items-center justify-center'>
                        <div className='w-24 h-24 rounded-full bg-gradient-to-br from-amber-600/30 to-amber-700/30' />
                      </div>
                      <CardTitle className='text-center'>{member.name}</CardTitle>
                      <CardDescription className='text-center text-amber-300/70'>
                        {member.role}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className='text-center text-amber-200/80 leading-relaxed'>
                        {member.bio}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className='mt-16 max-w-3xl mx-auto'>
                <Card>
                  <CardContent className='pt-6'>
                    <p className='text-lg text-amber-200/80 leading-relaxed text-center'>
                      {t.about.page.founders.story}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </SectionWrapper>

        <SectionWrapper>
          <section className='py-24 px-4 sm:px-6 lg:px-8'>
            <div className='container mx-auto max-w-4xl'>
              <h2 className='text-4xl sm:text-5xl font-bold text-center mb-8 text-amber-100'>
                {t.about.page.philosophy.title}
              </h2>
              <Card>
                <CardContent className='pt-6'>
                  <p className='text-lg text-amber-200/80 leading-relaxed'>
                    {t.about.page.philosophy.content}
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>
        </SectionWrapper>
      </main>
      <Footer locale={locale} />
    </>
  )
}


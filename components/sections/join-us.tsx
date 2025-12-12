import { getTranslations, type Locale } from '@/lib/i18n/translations'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SectionWrapper } from './section-wrapper'

export function JoinUs ({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)

  return (
    <SectionWrapper>
      <section id='join-us' className='py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20'>
      <div className='container mx-auto max-w-6xl'>
        <h2 className='text-4xl sm:text-5xl font-bold text-center mb-4 text-amber-100'>
          {t.joinUs.title}
        </h2>
        <p className='text-lg text-amber-200/80 text-center mb-16 max-w-2xl mx-auto'>
          {t.joinUs.subtitle}
        </p>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto'>
          <Card>
            <CardHeader>
              <CardTitle>{t.joinUs.donationTitle}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className='text-base leading-relaxed'>
                {t.joinUs.donationDescription}
              </CardDescription>
            </CardContent>
            <CardFooter>
              <Button className='w-full' size='lg'>
                {t.joinUs.donationCta}
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t.joinUs.card10Title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className='text-base leading-relaxed'>
                {t.joinUs.card10Description}
              </CardDescription>
            </CardContent>
            <CardFooter>
              <Button variant='secondary' className='w-full' size='lg'>
                {t.joinUs.card10Cta}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
    </SectionWrapper>
  )
}


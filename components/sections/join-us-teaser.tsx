import { getTranslations, type Locale } from '@/lib/i18n/translations'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SectionWrapper } from './section-wrapper'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function JoinUsTeaser ({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)

  return (
    <SectionWrapper>
      <section className='py-24 px-4 sm:px-6 lg:px-8'>
        <div className='container mx-auto max-w-6xl'>
          <h2 className='text-4xl sm:text-5xl font-bold text-center mb-4 text-amber-100'>
            {t.joinUs.teaser.title}
          </h2>
          <p className='text-lg text-amber-200/80 text-center mb-12 max-w-3xl mx-auto'>
            {t.joinUs.teaser.description}
          </p>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12'>
            <Card>
              <CardHeader>
                <CardTitle>{t.joinUs.page.donation.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className='text-base leading-relaxed'>
                  {t.joinUs.page.donation.description.substring(0, 150)}...
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t.joinUs.page.card10.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className='text-base leading-relaxed'>
                  {t.joinUs.page.card10.description.substring(0, 150)}...
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className='text-center'>
            <Link href={`/${locale}/join`}>
              <Button size='lg'>
                {t.joinUs.teaser.cta}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </SectionWrapper>
  )
}


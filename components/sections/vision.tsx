import { getTranslations, type Locale } from '@/lib/i18n/translations'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SectionWrapper } from './section-wrapper'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Vision ({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)

  return (
    <SectionWrapper>
      <section id='vision' className='py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20'>
      <div className='container mx-auto max-w-6xl'>
        <h2 className='text-4xl sm:text-5xl font-bold text-center mb-4 text-amber-100'>
          {t.vision.title}
        </h2>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16'>
          {t.vision.values.map((value) => (
            <Card key={value.id} className='flex flex-col'>
              <CardHeader className='flex items-center justify-center pb-4'>
                <div className='w-24 h-24 rounded-full bg-gradient-to-br from-amber-800/40 to-amber-900/40 border border-amber-700/30 flex items-center justify-center mb-4'>
                  <div className='w-16 h-16 rounded-full bg-gradient-to-br from-amber-600/30 to-amber-700/30' />
                </div>
              </CardHeader>
              <CardContent className='text-center flex-1'>
                <CardTitle className='mb-3'>{value.title}</CardTitle>
                <CardDescription>{value.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className='mt-12 text-center'>
          <Link href={`/${locale}/about`}>
            <Button variant='secondary' size='lg'>
              {t.vision.readMore}
            </Button>
          </Link>
        </div>
      </div>
    </section>
    </SectionWrapper>
  )
}

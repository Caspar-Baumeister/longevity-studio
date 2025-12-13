import { getTranslations, type Locale } from '@/lib/i18n/translations'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SectionWrapper } from './section-wrapper'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function AboutTeaser ({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)

  return (
    <SectionWrapper>
      <section className='py-24 px-4 sm:px-6 lg:px-8'>
        <div className='container mx-auto max-w-6xl'>
          <h2 className='text-4xl sm:text-5xl font-bold text-center mb-4 text-amber-100'>
            {t.about.teaser.title}
          </h2>
          <p className='text-lg text-amber-200/80 text-center mb-12 max-w-3xl mx-auto'>
            {t.about.teaser.description}
          </p>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12'>
            {t.founders.members.slice(0, 2).map((member) => (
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

          <div className='text-center'>
            <Link href={`/${locale}/about`}>
              <Button size='lg'>
                {t.about.teaser.readMore}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </SectionWrapper>
  )
}


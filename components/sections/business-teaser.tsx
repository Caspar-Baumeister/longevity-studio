import { getTranslations, type Locale } from '@/lib/i18n/translations'
import { SectionWrapper } from './section-wrapper'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function BusinessTeaser ({ locale }: { locale: Locale }) {
  const t = getTranslations(locale)

  return (
    <SectionWrapper>
      <section className='py-24 px-4 sm:px-6 lg:px-8'>
        <div className='container mx-auto max-w-4xl'>
          <h2 className='text-4xl sm:text-5xl font-bold text-center mb-4 text-amber-100'>
            {t.business.teaser.title}
          </h2>
          <p className='text-lg text-amber-200/80 text-center mb-8 max-w-3xl mx-auto leading-relaxed'>
            {t.business.teaser.description}
          </p>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto'>
            <div className='text-center'>
              <div className='w-20 h-20 rounded-full bg-gradient-to-br from-amber-800/40 to-amber-900/40 border border-amber-700/30 mx-auto mb-4 flex items-center justify-center'>
                <div className='w-16 h-16 rounded-full bg-gradient-to-br from-amber-600/30 to-amber-700/30' />
              </div>
              <h3 className='text-lg font-semibold text-amber-100 mb-2'>
                {t.business.page.program.blocks.title}
              </h3>
              <p className='text-sm text-amber-200/70'>
                {t.business.page.program.blocks.duration}
              </p>
            </div>

            <div className='text-center'>
              <div className='w-20 h-20 rounded-full bg-gradient-to-br from-amber-800/40 to-amber-900/40 border border-amber-700/30 mx-auto mb-4 flex items-center justify-center'>
                <div className='w-16 h-16 rounded-full bg-gradient-to-br from-amber-600/30 to-amber-700/30' />
              </div>
              <h3 className='text-lg font-semibold text-amber-100 mb-2'>
                {t.business.page.program.groupSize.title}
              </h3>
              <p className='text-sm text-amber-200/70'>
                {t.business.page.program.groupSize.size}
              </p>
            </div>

            <div className='text-center'>
              <div className='w-20 h-20 rounded-full bg-gradient-to-br from-amber-800/40 to-amber-900/40 border border-amber-700/30 mx-auto mb-4 flex items-center justify-center'>
                <div className='w-16 h-16 rounded-full bg-gradient-to-br from-amber-600/30 to-amber-700/30' />
              </div>
              <h3 className='text-lg font-semibold text-amber-100 mb-2'>
                {t.business.page.program.physio.title}
              </h3>
              <p className='text-sm text-amber-200/70'>
                {t.business.page.program.physio.experience}
              </p>
            </div>
          </div>

          <div className='text-center'>
            <Link href={`/${locale}/business`}>
              <Button size='lg'>
                {t.business.teaser.cta}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </SectionWrapper>
  )
}


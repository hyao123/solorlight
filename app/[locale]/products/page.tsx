import type { Metadata } from 'next'
import { getSiteSettings } from '@/lib/queries'
import { BreadcrumbJsonLd } from '@/components/StructuredData'
import { CompanyProfileRange } from '@/components/CompanyProfileRange'

export async function generateMetadata({ params }: { params: Promise<{ locale: 'en' | 'ru' }> }): Promise<Metadata> {
  const { locale } = await params
  const title = locale === 'en' ? 'Jiazun Solar Street, Garden & High-Mast Lights' : 'Солнечные и высокомачтовые фонари Jiazun'
  const description = locale === 'en'
    ? 'Compare ten featured Jiazun lighting products, view specifications and download the English catalogue.'
    : 'Сравните десять моделей Jiazun, изучите характеристики и скачайте каталог на английском.'

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/products`,
      languages: {
        en: '/en/products',
        ru: '/ru/products',
      },
    },
  }
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: 'en' | 'ru' }>
}) {
  const { locale } = await params
  const settings = await getSiteSettings()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://jiazun6888.com'

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: locale === 'ru' ? 'Главная' : 'Home', url: `${siteUrl}/${locale}` },
          { name: locale === 'ru' ? 'Продукты' : 'Products', url: `${siteUrl}/${locale}/products` },
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <CompanyProfileRange locale={locale} settings={settings} />
      </div>
    </>
  )
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }]
}

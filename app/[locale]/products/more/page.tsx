import { getProducts, getProductSeries } from '@/lib/queries'
import { ProductsFilter } from '@/components/ProductsFilter'
import { CatalogueShowcase } from '@/components/CatalogueShowcase'
import { BreadcrumbJsonLd } from '@/components/StructuredData'
import type { Metadata } from 'next'
import { Suspense } from 'react'
import { ProductGrid } from '@/components/ProductGrid'
import { JzCatalogueEntry } from '@/components/JzCatalogue'
import Link from 'next/link'

export async function generateMetadata({ params }: { params: Promise<{ locale: 'en' | 'ru' }> }): Promise<Metadata> {
  const { locale } = await params
  const title = locale === 'en' ? 'More products' : 'Другие товары'
  const description = locale === 'en'
    ? 'Browse our complete range of solar street lights. High-efficiency panels, long-life LiFePO4 batteries, and professional-grade construction.'
    : 'Просмотрите наш полный ассортимент солнечных уличных фонарей. Высокоэффективные панели, долговечные батареи LiFePO4 и конструкция профессионального уровня.'

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/products/more`,
      languages: {
        en: '/en/products/more',
        ru: '/ru/products/more',
      },
    },
  }
}

export default async function MoreProductsPage({
  params,
}: {
  params: Promise<{ locale: 'en' | 'ru' }>
}) {
  const { locale } = await params
  const [products, series] = await Promise.all([
    getProducts(),
    getProductSeries(),
  ])

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://jiazun6888.com'
  const subtitle = locale === 'en'
    ? 'High-efficiency monocrystalline solar street lighting solutions for roads, communities, rural areas, and industrial facilities.'
    : 'Высокоэффективные решения солнечного уличного освещения для дорог, жилых районов, сёл и промышленных объектов.'

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: locale === 'ru' ? 'Главная' : 'Home', url: `${siteUrl}/${locale}` },
          { name: locale === 'ru' ? 'Продукты' : 'Products', url: `${siteUrl}/${locale}/products` },
          { name: locale === 'en' ? 'More products' : 'Другие товары', url: `${siteUrl}/${locale}/products/more` },
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Link href={`/${locale}/products`} className="mb-6 inline-block text-sm font-semibold text-yellow-300 underline underline-offset-4">
          {locale === 'en' ? '← Featured products' : '← Основная коллекция'}
        </Link>
        <div id="more-products" className="mb-8 scroll-mt-24">
          <h1 className="text-3xl font-bold text-slate-50">
            {locale === 'en' ? 'More products' : 'Другие товары'}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-400">
            {subtitle}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href={`/downloads/solarlight-full-catalogue-${locale}.pdf`} download className="rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-yellow-300">
              {locale === 'en' ? 'Download previous catalogue (PDF)' : 'Скачать предыдущий каталог (PDF)'}
            </a>
            <span className="text-xs text-slate-400">{locale === 'en' ? 'Model comparison, specifications and selection conditions · November 2026' : 'Сравнение моделей, характеристики и условия подбора · Ноябрь 2026'}</span>
          </div>
        </div>

        <Suspense fallback={<ProductGrid products={products} locale={locale} />}>
          <ProductsFilter
            products={products}
            series={series}
            locale={locale}
          />
        </Suspense>
        <div className="mt-12">
          <JzCatalogueEntry locale={locale} />
        </div>
      </div>

      <CatalogueShowcase locale={locale} />
    </>
  )
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }]
}

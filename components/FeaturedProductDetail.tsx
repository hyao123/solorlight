import Image from 'next/image'
import Link from 'next/link'
import { BreadcrumbJsonLd, JsonLd } from '@/components/StructuredData'
import { companyProfilePdf, featuredCategories, featuredSpecRows, type FeaturedProduct } from '@/lib/featured-products'
import type { SiteSettings } from '@/types/product'

export function FeaturedProductDetail({
  product,
  locale,
  settings,
}: {
  product: FeaturedProduct
  locale: 'en' | 'ru'
  settings: SiteSettings
}) {
  const en = locale === 'en'
  const name = product.name[locale]
  const description = product.description[locale]
  const rows = featuredSpecRows(product, locale)
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://jiazun6888.com'
  const url = new URL(`/${locale}/products/${product.slug}`, siteUrl).href
  const message = en
    ? `Hello, please quote the ${name} from the Jiazun catalogue (page ${product.page}).`
    : `Здравствуйте! Прошу подготовить предложение на ${name} из каталога Jiazun (стр. ${product.page}).`
  const whatsapp = `https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
  const pdfPage = `${companyProfilePdf}#page=${product.page}`

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <BreadcrumbJsonLd items={[
        { name: en ? 'Home' : 'Главная', url: new URL(`/${locale}`, siteUrl).href },
        { name: en ? 'Products' : 'Продукция', url: new URL(`/${locale}/products`, siteUrl).href },
        { name, url },
      ]} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'Product',
        name,
        description,
        image: new URL(product.image, url).href,
        url,
        brand: { '@type': 'Brand', name: 'Jiazun Lighting' },
        additionalProperty: rows.map(({ label, value }) => ({ '@type': 'PropertyValue', name: label, value })),
      }} />

      <Link href={`/${locale}/products#featured-range`} className="text-sm font-medium text-yellow-300 underline underline-offset-4">
        {en ? '← Featured products' : '← Основная коллекция'}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white">
          <Image src={product.image} alt={name} fill fetchPriority="high"
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw" className="object-contain" />
        </div>
        <div>
          <p className="text-sm font-semibold text-yellow-300">{featuredCategories[product.category][locale]}</p>
          <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">{name}</h1>
          <p className="mt-4 text-slate-300">{description}</p>
          <h2 className="mt-5 font-semibold text-white">{en ? 'Applications' : 'Области применения'}</h2>
          <p className="mt-1 text-sm leading-6 text-slate-300">{product.applications[locale]}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer"
              className="rounded-xl bg-yellow-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-yellow-300">
              {en ? 'Request a quote on WhatsApp' : 'Запросить цену в WhatsApp'}
            </a>
            {settings.email && (
              <a href={`mailto:${settings.email}?subject=${encodeURIComponent(name)}&body=${encodeURIComponent(message)}`}
                className="rounded-xl border border-slate-600 px-5 py-3 text-sm font-semibold text-slate-100 hover:border-yellow-400">
                {en ? 'Email an inquiry' : 'Отправить запрос по почте'}
              </a>
            )}
          </div>
        </div>
      </div>

      <section className="mt-10" aria-labelledby="featured-specs">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="featured-specs" className="text-2xl font-bold text-white">{en ? 'Specifications' : 'Характеристики'}</h2>
          <a href={pdfPage} target="_blank" rel="noopener noreferrer" className="text-sm text-yellow-300 underline underline-offset-4">
            {en ? `English catalogue · page ${product.page}` : `Каталог на английском · стр. ${product.page}`}
          </a>
        </div>
        <dl className="mt-4 divide-y divide-slate-800 rounded-xl border border-slate-800 bg-slate-900">
          {rows.map(({ key, label, value }) => (
            <div key={key} className="grid gap-1 px-5 py-3 text-sm sm:grid-cols-[minmax(11rem,1fr)_2fr] sm:gap-5">
              <dt className="text-slate-400">{label}</dt>
              <dd className="text-slate-100">{value}</dd>
            </div>
          ))}
        </dl>
        {product.specs.autonomy && (
          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-300">
            {en
              ? 'Lighting time and autonomy are catalogue estimates. Confirm the dimming schedule, battery capacity and local solar yield for your project before ordering.'
              : 'Время освещения и автономность указаны ориентировочно. Перед заказом уточните график регулирования яркости, ёмкость аккумулятора и местную инсоляцию.'}
          </p>
        )}
      </section>
    </div>
  )
}

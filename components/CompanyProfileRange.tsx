import Image from 'next/image'
import Link from 'next/link'
import { companyProfilePdf, featuredCategories, featuredProducts, featuredSpecRows, type FeaturedCategory } from '@/lib/featured-products'
import type { SiteSettings } from '@/types/product'

type Locale = 'en' | 'ru'

export function CompanyProfileEntry({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  return (
    <section className="border-y border-amber-400/20 bg-slate-900 px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-400">JIAZUN LIGHTING / {en ? 'FEATURED RANGE' : 'ОСНОВНАЯ КОЛЛЕКЦИЯ'}</p>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">{en ? 'Lighting for roads, gardens and public spaces' : 'Освещение дорог, садов и общественных пространств'}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">{en ? 'Explore ten featured designs, from solar street and garden lights to mains-powered high-mast lighting.' : 'Десять основных моделей: солнечные дорожные и садовые фонари и сетевое высокомачтовое освещение.'}</p>
        </div>
        <Link href={`/${locale}/products#featured-range`} className="inline-flex shrink-0 justify-center rounded-xl bg-yellow-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-300">{en ? 'Explore featured products →' : 'Основная коллекция →'}</Link>
      </div>
      <div className="mx-auto mt-6 grid max-w-7xl gap-4 sm:grid-cols-3">
        {(['conch', 'openwork', 'high-mast']).map((id) => {
          const product = featuredProducts.find((item) => item.id === id)
          if (!product) return null
          return (
            <Link key={product.slug} href={`/${locale}/products/${product.slug}`}
              className="group flex items-center gap-4 overflow-hidden rounded-xl border border-slate-700 bg-slate-950/60 hover:border-yellow-400">
              <div className="relative h-20 w-24 shrink-0 bg-white">
                <Image src={product.image} alt="" fill sizes="96px" className="object-cover" />
              </div>
              <span className="py-2 pr-3 text-sm font-medium text-white group-hover:text-yellow-300">{product.name[locale]}</span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}

export function CompanyProfileRange({ locale, settings }: { locale: Locale; settings: SiteSettings }) {
  const en = locale === 'en'
  const wa = `https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`
  return (
    <section id="featured-range" className="scroll-mt-24 pb-14" aria-labelledby="featured-title">
      <div className="grid gap-8 rounded-3xl border border-yellow-400/25 bg-gradient-to-br from-slate-900 to-slate-950 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-yellow-400">JIAZUN LIGHTING / {en ? 'FEATURED COLLECTION' : 'ОСНОВНАЯ КОЛЛЕКЦИЯ'}</p>
          <h1 id="featured-title" className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">{en ? 'Lighting solutions for every kind of outdoor space' : 'Решения для наружного освещения'}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">{en ? 'Discover the ten featured designs in our company profile, with options for road, garden and project lighting. Pole height, power, color temperature and finish can be tailored to your project.' : 'Десять основных моделей из презентации компании: дорожное, садовое и проектное освещение. Высоту опоры, мощность, цветовую температуру и отделку можно подобрать под проект.'}</p>
          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-300"><span><strong className="text-white">15</strong> {en ? 'years’ experience' : 'лет опыта'}</span><span><strong className="text-white">18,000 m²</strong> {en ? 'production facility' : 'производства'}</span><span><strong className="text-white">OEM / ODM</strong></span></div>
        </div>
        <div className="flex flex-wrap gap-3 lg:flex-col">
          <a href={companyProfilePdf} download className="rounded-xl bg-yellow-400 px-5 py-3 text-center text-sm font-semibold text-slate-950 hover:bg-yellow-300">{en ? 'Download company profile (English PDF)' : 'Скачать презентацию (PDF на английском)'}</a>
          <Link id="more-products" href={`/${locale}/products/more`} prefetch={false} className="scroll-mt-24 px-3 py-2 text-center text-sm text-slate-300 underline underline-offset-4 hover:text-yellow-300">{en ? 'More products →' : 'Другие товары →'}</Link>
        </div>
      </div>
      {(Object.keys(featuredCategories) as FeaturedCategory[]).map((category) => (
        <section key={category} aria-labelledby={`featured-${category}`} className="mt-10 border-t border-slate-800 pt-7">
          <h2 id={`featured-${category}`} className="text-2xl font-bold text-white">
            {featuredCategories[category][locale]}
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {featuredProducts.filter((product) => product.category === category).map((product) => {
              const summaryKeys = category === 'project' ? ['height', 'fixtures', 'supply'] : ['height', 'mount', 'power', 'solarPanel']
              const summary = featuredSpecRows(product, locale).filter(({ key }) => summaryKeys.includes(key))
              return (
                <article key={product.slug} className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
                  <Link href={`/${locale}/products/${product.slug}`}
                    className="group block h-full focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-yellow-300">
                    <div className="relative aspect-[4/3] bg-white">
                      <Image src={product.image} alt="" fill className="object-contain"
                        sizes="(min-width: 1280px) 230px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold leading-6 text-white group-hover:text-yellow-300">{product.name[locale]}</h3>
                      <dl className="mt-3 space-y-2 text-xs leading-5 text-slate-300">
                        {summary.map(({ key, label, value }) => (
                          <div key={key}>
                            <dt className="text-slate-400">{label}</dt>
                            <dd>{value}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-4 text-sm font-semibold text-yellow-300">{en ? 'View details →' : 'Подробнее →'}</p>
                    </div>
                  </Link>
                </article>
              )
            })}
          </div>
        </section>
      ))}
      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5 text-sm leading-6 text-slate-300 sm:flex-row sm:items-center sm:justify-between">
        <p>{en ? 'Solar system sizing and runtime depend on local sunlight, operating hours and weather. Contact us for a project-specific configuration.' : 'Расчёт солнечной системы и автономности зависит от инсоляции, режима работы и погоды. Свяжитесь с нами для подбора комплектации.'}</p>
        <div className="flex shrink-0 flex-wrap gap-4"><a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold text-yellow-300">WhatsApp ↗</a>{settings.email && <a href={`mailto:${settings.email}`} className="font-semibold text-yellow-300">{en ? 'Email' : 'Эл. почта'} ↗</a>}</div>
      </div>
    </section>
  )
}

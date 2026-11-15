import Image from 'next/image'
import Link from 'next/link'
import models from '@/content/catalogues/company-profile.json'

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
    </section>
  )
}

export function CompanyProfileRange({ locale }: { locale: Locale }) {
  const en = locale === 'en'
  const wa = 'https://wa.me/8619806365286'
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
          <a href="/downloads/jiazun-company-profile-en.pdf" download className="rounded-xl bg-yellow-400 px-5 py-3 text-center text-sm font-semibold text-slate-950 hover:bg-yellow-300">{en ? 'Download company profile (English PDF)' : 'Скачать презентацию (PDF на английском)'}</a>
          <a href="#more-products" className="px-3 py-2 text-center text-sm text-slate-300 underline underline-offset-4 hover:text-yellow-300">{en ? 'Browse more products ↓' : 'Другие товары ↓'}</a>
        </div>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {models.map((model) => (
          <article key={model.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
            <div className="relative aspect-[4/3] overflow-hidden bg-white"><Image src={model.image} alt={model.name[locale]} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw" className="object-contain" /></div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-yellow-400">{model.id === 'high-mast' ? (en ? 'Mains powered' : 'Питание от сети') : (en ? 'Solar lighting' : 'Солнечное освещение')}</p>
              <h2 className="mt-2 text-base font-semibold leading-6 text-white">{model.name[locale]}</h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">{model.spec[locale]}</p>
              {model.slug ? <Link href={`/${locale}/products/${model.slug}`} className="mt-5 text-sm font-semibold text-yellow-300 underline underline-offset-4">{en ? 'View model details →' : 'Подробнее →'}</Link> : <a href={`${wa}?text=${encodeURIComponent(en ? `Hello, I would like details and a quote for the ${model.name.en}.` : `Здравствуйте, интересует ${model.name.ru}.`)}`} target="_blank" rel="noopener noreferrer" className="mt-5 text-sm font-semibold text-yellow-300 underline underline-offset-4">{en ? 'Ask about this model →' : 'Запросить информацию →'}</a>}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-5 text-sm leading-6 text-slate-300 sm:flex-row sm:items-center sm:justify-between">
        <p>{en ? 'Solar system sizing and runtime depend on local sunlight, operating hours and weather. Contact us for a project-specific configuration.' : 'Расчёт солнечной системы и автономности зависит от инсоляции, режима работы и погоды. Свяжитесь с нами для подбора комплектации.'}</p>
        <div className="flex shrink-0 flex-wrap gap-4"><a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold text-yellow-300">WhatsApp ↗</a><a href="mailto:jiazun6888@gmail.com" className="font-semibold text-yellow-300">Email ↗</a></div>
      </div>
    </section>
  )
}

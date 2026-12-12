import type { BilingualString, LocalizedSpecValue } from '@/types/product'
import models from '@/content/catalogues/company-profile.json'

export const companyProfilePdf = '/downloads/jiazun-company-profile-en.pdf'

export const featuredCategories = {
  street: { en: 'Solar street lights', ru: 'Солнечные уличные фонари' },
  garden: { en: 'Solar garden and landscape lights', ru: 'Солнечные садовые и ландшафтные фонари' },
  project: { en: 'High-mast lighting', ru: 'Высокомачтовое освещение' },
}

export const featuredSpecLabels = {
  height: { en: 'Pole height', ru: 'Высота опоры' },
  mount: { en: 'Mounting', ru: 'Крепление' },
  fixtures: { en: 'Number of lights', ru: 'Число светильников' },
  power: { en: 'LED power', ru: 'Мощность LED' },
  totalPower: { en: 'Total power', ru: 'Общая мощность' },
  cct: { en: 'Color temperature', ru: 'Цветовая температура' },
  cctOptions: { en: 'Custom color temperatures', ru: 'Цветовая температура под заказ' },
  solarPanel: { en: 'Solar panel', ru: 'Солнечная панель' },
  panelEfficiency: { en: 'Panel efficiency', ru: 'КПД панели' },
  battery: { en: 'Battery', ru: 'Аккумулятор' },
  batteryCycles: { en: 'Battery cycle life', ru: 'Ресурс аккумулятора' },
  runtime: { en: 'Nightly lighting time', ru: 'Время освещения за ночь' },
  autonomy: { en: 'Rainy-day autonomy', ru: 'Автономность в пасмурные дни' },
  supply: { en: 'Power supply', ru: 'Питание' },
  construction: { en: 'Pole construction', ru: 'Конструкция опоры' },
  protection: { en: 'Protection', ru: 'Класс защиты' },
} satisfies Record<string, BilingualString>

export type FeaturedCategory = keyof typeof featuredCategories
type SpecKey = keyof typeof featuredSpecLabels

export interface FeaturedProduct {
  id: string
  slug: string
  category: FeaturedCategory
  name: BilingualString
  image: string
  description: BilingualString
  applications: BilingualString
  page: number
  specs: Partial<Record<SpecKey, LocalizedSpecValue>>
}

export const featuredProducts = models as FeaturedProduct[]

export function localizedSpec(value: LocalizedSpecValue, locale: keyof BilingualString) {
  return typeof value === 'string' ? value : value[locale]
}

export function featuredSpecRows(product: FeaturedProduct, locale: keyof BilingualString) {
  return (Object.keys(featuredSpecLabels) as SpecKey[]).flatMap((key) => {
    const value = product.specs[key]
    return value ? [{ key, label: featuredSpecLabels[key][locale], value: localizedSpec(value, locale) }] : []
  })
}

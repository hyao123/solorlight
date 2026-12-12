import type { MetadataRoute } from 'next'
import { getProducts } from '@/lib/queries'
import { featuredProducts } from '@/lib/featured-products'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || 'https://jiazun6888.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts()
  const now = new Date()

  const pagePaths = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/products', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/products/more', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/catalogue/jz-split', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/solutions', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/about', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.7, changeFrequency: 'monthly' as const },
  ]

  const staticRoutes: MetadataRoute.Sitemap = pagePaths.flatMap(({ path, priority, changeFrequency }) => [
    {
      url: `${BASE_URL}/en${path}`,
      lastModified: now,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          en: `${BASE_URL}/en${path}`,
          ru: `${BASE_URL}/ru${path}`,
          'x-default': `${BASE_URL}/en${path}`,
        },
      },
    },
    {
      url: `${BASE_URL}/ru${path}`,
      lastModified: now,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          en: `${BASE_URL}/en${path}`,
          ru: `${BASE_URL}/ru${path}`,
          'x-default': `${BASE_URL}/en${path}`,
        },
      },
    },
  ])

  const slugs = [...featuredProducts.map((p) => p.slug), ...products.map((p) => p.slug.current)]
  const productRoutes: MetadataRoute.Sitemap = slugs.flatMap((slug) => [
    {
      url: `${BASE_URL}/en/products/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
      alternates: {
        languages: {
          en: `${BASE_URL}/en/products/${slug}`,
          ru: `${BASE_URL}/ru/products/${slug}`,
        },
      },
    },
    {
      url: `${BASE_URL}/ru/products/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
      alternates: {
        languages: {
          en: `${BASE_URL}/en/products/${slug}`,
          ru: `${BASE_URL}/ru/products/${slug}`,
        },
      },
    },
  ])

  return [...staticRoutes, ...productRoutes]
}

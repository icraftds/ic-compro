interface PageSeoOptions {
  title: string
  description: string
  /** Absolute path or URL of the share image. Defaults to the site-wide OG image. */
  image?: string
  /** Set true for private/admin pages. */
  noindex?: boolean
}

export const DEFAULT_OG_IMAGE = '/images/portfolio-mockup.png'

/**
 * Per-page SEO: title, description, canonical, Open Graph and Twitter Card.
 * Site origin comes from runtimeConfig.public.siteUrl (env NUXT_PUBLIC_SITE_URL).
 */
export function usePageSeo(options: PageSeoOptions) {
  const route = useRoute()
  const siteUrl = String(useRuntimeConfig().public.siteUrl || '').replace(/\/+$/, '')

  const toAbsolute = (path: string) => (/^https?:\/\//i.test(path) ? path : `${siteUrl}${path}`)
  const canonical = `${siteUrl}${route.path === '/' ? '/' : route.path.replace(/\/+$/, '')}`
  const image = toAbsolute(options.image || DEFAULT_OG_IMAGE)

  useHead({
    title: options.title,
    link: options.noindex ? [] : [{ rel: 'canonical', href: canonical }]
  })

  if (options.noindex) {
    useSeoMeta({
      description: options.description,
      robots: 'noindex, nofollow'
    })
    return
  }

  useSeoMeta({
    description: options.description,
    robots: 'index, follow, max-image-preview:large',
    ogTitle: options.title,
    ogDescription: options.description,
    ogUrl: canonical,
    ogType: 'website',
    ogSiteName: 'iCraft Digital Service',
    ogLocale: 'id_ID',
    ogImage: image,
    ogImageAlt: options.title,
    twitterCard: 'summary_large_image',
    twitterTitle: options.title,
    twitterDescription: options.description,
    twitterImage: image
  })
}

import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: process.env.VERCEL === '1' ? ['@vercel/analytics/nuxt'] : [],
  routeRules: {
    '/studio': { redirect: '/' },
    '/about': { redirect: { to: '/#about', statusCode: 301 } },
    '/contact': { redirect: { to: '/#kontak', statusCode: 301 } },
    '/admin/login': { redirect: { to: '/internal/login', statusCode: 301 } },
    '/admin': { redirect: { to: '/internal', statusCode: 301 } },
    '/admin/**': { redirect: { to: '/internal/**', statusCode: 301 } },
    '/internal': { headers: { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'private, no-store' } },
    '/internal/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow', 'Cache-Control': 'private, no-store' } },
    '/api/**': { headers: { 'X-Robots-Tag': 'noindex, nofollow' } }
  },
  runtimeConfig: {
    public: {
      // Production origin used for canonical / Open Graph / JSON-LD. Override with NUXT_PUBLIC_SITE_URL.
      siteUrl: 'https://icraftds.id'
    }
  },
  devServer: {
    host: '0.0.0.0'
  },
  css: ['~/assets/css/main.css', '~/assets/css/site.css'],
  vite: {
    plugins: [tailwindcss()]
  },
  app: {
    head: {
      title: 'iCraft Digital Service | Jasa Website & Hosting',
      htmlAttrs: {
        lang: 'id'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
        { name: 'theme-color', content: '#1472FF' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'facebook-domain-verification', content: 'zxafr3wa4auryntq6ux5zgtytr98oo' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/favicon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'preconnect', href: 'https://cdnjs.cloudflare.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@400..700&family=Inter:wght@400..800&family=JetBrains+Mono:wght@400..500&family=Outfit:wght@400..800&display=swap'
        },
        {
          rel: 'stylesheet',
          href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
        }
      ]
    }
  }
})

import tailwindcss from '@tailwindcss/vite'
import { variantIds } from './app/data/variants'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: ['@nuxt/fonts'],
  fonts: {
    defaults: { weights: [400, 500, 700], subsets: ['latin', 'cyrillic'] },
  },
  $production: {
    modules: ['nuxt-yandex-metrika'],
    app: {
      head: {
        script: [{ innerHTML: 'window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)};window.ym.l=Date.now();' }],
      },
    },
    yandexMetrika: {
      id: '114863764',
      options: {
        webvisor: true,
        clickmap: true,
        accurateTrackBounce: true,
        trackLinks: true,
      },
    },
  },
  runtimeConfig: {
    public: {
      siteUrl: 'https://perchikkirill.github.io',
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
    },
  },
  css: ['~/assets/styles/tailwind/index.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  postcss: {
    plugins: {
      'postcss-pxtorem': {
        rootValue: 16,
        selectorBlackList: ['html'],
        propList: ['*', '!border-left', '!border-right', '!border-top', '!border-bottom', '!border', '!outline'],
      },
    },
  },
  nitro: {
    prerender: {
      crawlLinks: false,
      routes: ['/', '/resume.md', '/llms.txt', ...variantIds.map(id => `/r/${id}/`)],
    },
  },
})

export interface Variant {
  title?: string
  summary?: string
  skillOrder?: string[] // id групп навыков, которые поднять наверх
  jobOrder?: string[] // id мест работы и продуктов, которые показать первыми
  focus?: string[] // 2–4 пункта «Что могу дать команде»
}

export const variants: Record<string, Variant> = {
  '5vyu': {
    title: 'Frontend Developer · Vue 3 / Nuxt 4 / TypeScript',
    skillOrder: ['core', 'arch', 'data', 'forms'],
    jobOrder: ['voronka', 'referof'],
    focus: [
      'Nuxt 4 в продакшене: SSR, Nuxt Layers, FSD, TanStack Query v5 вместо самописных сторов для серверных данных.',
      'Архитектура, которую можно передать команде: единые стандарты, code review, онбординг новых разработчиков.',
    ],
  },
  '938v': {
    title: 'Frontend / Fullstack Developer · TypeScript, Vue, React',
    skillOrder: ['core', 'data', 'infra', 'forms'],
    jobOrder: ['voronka', 'div'],
    focus: [
      'Платёжные интеграции: BNPL-сервис «Долями», вебхуки, маппинг статусов оплаты.',
      'Строгая типизация на границе клиент–сервер: data-слой на TanStack Query v5 с единым источником типов.',
      'Многошаговые формы с валидацией (Vee-Validate, Yup, Zod).',
    ],
  },
  '4fnj': {
    title: 'Frontend Developer · React / Next.js / Vue',
    skillOrder: ['core', 'anim', 'style', 'data'],
    jobOrder: ['museum', 'div'],
    focus: [
      'Next.js-интерфейс выставки в Музее Победы: 21 000+ документов на клиенте, работа 24/7 без утечек памяти.',
      'SEO, real-time обновления и сложная анимация (GSAP, Lenis) на крупном маркетплейсе.',
    ],
  },
  'gr0y': {
    title: 'Senior Frontend Developer / Team Lead · Vue, Nuxt, React',
    skillOrder: ['core', 'arch', 'anim', 'infra'],
    jobOrder: ['div', 'referof'],
    focus: [
      'Вытаскиваю просроченные проекты: аудит кода, план исправлений, процесс с обязательным code review.',
      'Технические собеседования, менторство и онбординг разработчиков.',
    ],
  },
}

export const variantIds = Object.keys(variants)

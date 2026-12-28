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
      'Vue/Nuxt: поэтапные миграции, Nuxt Layers, FSD и работа с серверными данными через TanStack Query v5.',
      'Архитектура, которую можно передать команде: единые стандарты, code review, онбординг новых разработчиков.',
    ],
  },
  '938v': {
    title: 'Frontend Developer · TypeScript, Vue, React',
    skillOrder: ['core', 'data', 'infra', 'forms'],
    jobOrder: ['voronka', 'div'],
    focus: [
      'Платёжные интеграции: BNPL-сервис «Долями», обработка состояний и статусов оплаты на клиенте.',
      'Слой работы с API на TanStack Query v5: типизация, фабрика ключей запросов и кэширование.',
      'Многошаговые формы с валидацией (Vee-Validate, Yup, Zod).',
    ],
  },
  '4fnj': {
    title: 'Frontend Developer · React / Next.js / Vue',
    skillOrder: ['core', 'anim', 'style', 'data'],
    jobOrder: ['museum', 'div'],
    focus: [
      'Разрабатывал Next.js-интерфейсы информационных терминалов для экспозиции «Путь к Победе» в команде «МассПроект» × Grata Adv.',
      'SEO, real-time обновления и сложная анимация (GSAP, Lenis) на крупном маркетплейсе.',
    ],
  },
  'gr0y': {
    title: 'Senior Frontend Developer · Vue, Nuxt, React',
    skillOrder: ['core', 'arch', 'anim', 'infra'],
    jobOrder: ['div', 'referof'],
    focus: [
      'Работал с проектами с сорванными сроками: аудит кода, план исправлений, декомпозиция задач и code review.',
      'Технические собеседования, менторство и онбординг разработчиков.',
    ],
  },
}

export const variantIds = Object.keys(variants)

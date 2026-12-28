export interface Job {
  id: string
  period: string
  start: string // ISO для <time datetime>
  end?: string
  company: string
  role: string
  intro?: string
  groups: { title?: string, items: string[] }[]
  highlight?: string
  stack?: string
  link?: string
  badge?: string
}

export interface SkillGroup {
  id: string
  title: string
  items: string[]
  primary?: number
  note?: string
}

export const person = {
  name: 'Кирилл Лапшин',
  title: 'Frontend Developer · Vue / Nuxt / TypeScript / React / Next.js',
  city: 'Ставрополь',
  country: 'Россия',
  countryCode: 'RU',
  get location() { return `${this.city}, ${this.country}` },
  format: 'Удалённо; гибрид в Ставрополе',
  email: 'kirill-dev2020@yandex.ru',
  phone: '+7 988 113-07-17',
  phoneHref: '+79881130717',
  telegram: 'uhojenniy',
  summary:
    'В коммерческой frontend-разработке с 2021 года. Последние три года преимущественно Vue, Nuxt и TypeScript; раньше работал с React и Next.js. Проектировал архитектуру приложений, мигрировал проекты, проводил code review и занимался интеграциями с API.', // typograf-off
  facts: [
    'Коммерческий опыт с марта 2021 года (5+ лет)',
    'Архитектурные решения, code review и менторство',
    'Unit-тесты на Vitest (личный проект)',
    'Запуск продуктов с нуля как co-founder',
  ],
}

export const aiNote =
  'Использую AI-инструменты для разбора ТЗ, прототипирования и реализации интерфейсов с последующей проверкой. Написал MCP-сервер на Node.js для таск-трекера: обработка сообщений через сокет, фильтрация задач и отчёты. С его помощью разобрали поток из 300+ задач. Собственные skills автоматизируют changelog, проверку обновлений зависимостей, SVG, типографику и чистку веток.'

export const skills: SkillGroup[] = [
  { id: 'core', title: 'Фреймворки и библиотеки', primary: 2, items: ['Vue 2/3', 'Nuxt 2/3/4', 'React', 'Next.js'] },
  { id: 'languages', title: 'Языки', primary: 2, items: ['TypeScript', 'JavaScript', 'HTML5', 'CSS3'] },
  { id: 'data', title: 'Данные и API', items: ['Pinia', 'TanStack Query v5', 'VueUse', 'REST API', 'GraphQL', 'WebSocket', 'postMessage API'] },
  { id: 'style', title: 'Стилизация', items: ['SCSS', 'Tailwind CSS', 'CSS Modules'] },
  { id: 'anim', title: 'Анимация / UI', items: ['GSAP', 'Lenis', 'Splide', 'Swiper'] },
  { id: 'forms', title: 'Формы и валидация', items: ['Vee-Validate', 'Yup', 'Zod', 'Maska'] },
  { id: 'arch', title: 'Архитектура', items: ['FSD', 'Nuxt Layers', 'SSR/SSG'] },
  { id: 'infra', title: 'Инструменты и инфраструктура', items: ['Vite', 'Docker', 'Traefik', 'CI/CD', 'Git', 'Vercel', 'Figma'] },
  { id: 'testing', title: 'Тестирование', items: ['Vitest (личный проект)'] },
  { id: 'ai', title: 'AI-инструменты', note: aiNote, items: ['Claude Code', 'Codex', 'Figma MCP', 'MCP', 'Skills', 'Sub-Agents', 'Superpowers'] },
]

export const jobs: Job[] = [
  {
    id: 'div',
    period: 'дек. 2023 — дек. 2026',
    start: '2023-12',
    end: '2026-12',
    company: 'ООО «МассПроект»',
    badge: 'NDA',
    role: 'Frontend Developer',
    groups: [
      {
        title: 'Стабилизация проектов с отставанием от сроков',
        items: [
          'Подключался к проектам с сорванными сроками и нестабильной разработкой. Задача — довести продукт до релиза и выстроить устойчивый процесс.',
          'Проводил аудит кодовой базы и архитектуры: находил технический долг, который тормозил разработку, и составлял план исправлений по приоритетам.',
          'Перестраивал процесс разработки: декомпозиция задач, приоритизация бэклога, code review, единые стандарты кода.',
          'Выбирал и обосновывал технологический стек. Мигрировал проекты с Nuxt 2 на Nuxt 3/4 и с Vue 2 на Vue 3 поэтапно.', // typograf-off
        ],
      },
      {
        title: 'Работа в команде',
        items: [
          'На крупном маркетплейсе (команда до 6 человек) отвечал за архитектуру фронтенда и code review, участвовал в технических собеседованиях, вводил в проект новых разработчиков.',
          'Сложная анимация (GSAP, Lenis), интеграция Яндекс Карт, real-time обновления, SEO, рефакторинг legacy-кода.',
        ],
      },
    ],
  },
  {
    id: 'museum',
    period: '2025',
    start: '2025',
    end: '2025',
    company: 'Команда «МассПроект» × Grata Adv — экспозиция «Путь к Победе»',
    role: 'Frontend Developer в команде «МассПроект» × Grata Adv',
    groups: [
      {
        items: [
          'Разрабатывал интерфейсы информационных терминалов на Next.js для экспозиции «Путь к Победе» Музея Победы.',
          'Масштаб экспозиции: 4 400 м², комплекс «Реликвии Победы» с 32 сенсорными экранами и системой смарт-стёкол, более 21 000 страниц архивных документов и более 12 000 историй подвигов. Данные заполняли менеджеры музея.',
        ],
      },
    ],
  },
  {
    id: 'freelance',
    period: 'авг. 2022 — нояб. 2023',
    start: '2022-08',
    end: '2023-11',
    company: 'Фриланс',
    role: 'Frontend Developer (Vue 2/3, React)',
    groups: [
      {
        items: [
          'Адаптивная вёрстка по макетам Figma и CMS-панели для управления контентом: клиенты из образования, юриспруденции и медицины.',
          'Самостоятельно спроектировал и собрал admin-панель на Strapi с GraphQL API.',
        ],
      },
    ],
  },
  {
    id: 'game',
    period: 'март 2021 — авг. 2022',
    start: '2021-03',
    end: '2022-08',
    company: 'MetaVillage',
    role: 'Frontend Developer',
    groups: [
      {
        items: [
          'Фронтенд многопользовательской браузерной игры: фермерские механики, внутриигровая экономика, торговая площадка активов, система прогресса и построек, авторизация через кошелёк.',
          'Вёрстка игровых интерфейсов по макетам Figma, оптимизация и поддержка UI.',
        ],
      },
    ],
  },
]

export const products: Job[] = [
  {
    id: 'referof',
    period: '2023 — н. в.',
    start: '2023',
    company: 'Referof',
    link: 'https://referof.ru',
    role: 'Co-founder & Frontend Developer',
    intro: 'Referof — B2B-сервис. Более 30 000 пользователей и несколько десятков бизнесов.',
    groups: [
      {
        items: [
          'Разработал лендинг, административную панель и Telegram/MAX Mini Apps: реферальные механики, кешбэк, геймификация.',
          'Сделал адаптер Telegram и MAX с общим интерфейсом и хуками, многошаговый онбординг и формы с Vee-Validate и Yup.',
          'Проектировал архитектуру фронтенда и интегрировал backend API, настраивал инфраструктуру Docker Compose, Traefik и CI/CD.',
          'Ввёл в проект второго разработчика: онбординг, менторство, code review.',
        ],
      },
    ],
    stack: 'Nuxt 4, Vue 3, TypeScript, Pinia',
  },
  {
    id: 'voronka',
    period: '2024 — н. в.',
    start: '2024',
    company: 'Voronka',
    link: 'https://voronka.org',
    role: 'Co-founder & Sole Frontend Developer',
    groups: [
      {
        items: [
          'SaaS-платформа для создания и продажи образовательных продуктов (MVP).',
          'Архитектура на Nuxt 4 с Nuxt Layers и Feature-Sliced Design (FSD).',
          'Согласовал контракт данных с backend-разработчиком и реализовал слой работы с API на TanStack Query v5: типизация, фабрика ключей запросов, кэширование.',
          'Page Builder с iframe-превью через postMessage API (handshake-паттерн, обработка DataCloneError).',
          'Интеграция оплаты «Долями» (BNPL), обработка состояний и статусов на клиенте.',
        ],
      },
    ],
    stack: 'Vue 3, Nuxt 4, TypeScript, TanStack Query v5, FSD, Nuxt Layers, REST API, Vercel',
  },
]

export const education = {
  degree: 'Высшее техническое',
  field: 'Информационные системы и технологии (09.03.02)',
  city: 'Ростов-на-Дону',
}

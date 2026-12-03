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
  title: 'Frontend Developer · Vue 3 / Nuxt 4 / React / Next.js',
  city: 'Ставрополь',
  country: 'Россия',
  countryCode: 'RU',
  get location() { return `${this.city}, ${this.country}` },
  format: 'Удалённо или офис, Full-time',
  email: 'kirill-dev2020@yandex.ru',
  phone: '+7 988 113-07-17',
  phoneHref: '+79881130717',
  telegram: 'uhojenniy',
  summary:
    'Разрабатываю веб-приложения с 2021 года. Специализируюсь на Vue 3 и Nuxt 4, есть коммерческий опыт с React и Next.js. Строю архитектуру по FSD, проектирую data-слои на TanStack Query, запускаю собственные продукты и участвую в проектах федерального уровня.',
  facts: [
    'Коммерческий опыт с марта 2021 года (5+ лет)',
    'Архитектурные решения, code review и менторство',
    'Запуск продуктов с нуля как co-founder',
  ],
}

export const aiNote =
  'Использую AI для ускорения написания кода с последующим ревью, прототипирования, генерации тестов, поиска багов и уязвимостей.'

export const skills: SkillGroup[] = [
  { id: 'core', title: 'Основной стек', primary: 3, items: ['Vue 3', 'Nuxt 3/4', 'TypeScript', 'React', 'Next.js'] },
  { id: 'data', title: 'State/Data', items: ['Pinia', 'TanStack Query v5', 'VueUse', 'GraphQL', 'REST API', 'gRPC'] },
  { id: 'style', title: 'Стилизация', items: ['Tailwind CSS', 'SCSS', 'CSS Modules', 'postcss-pxtorem'] },
  { id: 'anim', title: 'Анимация / UI', items: ['GSAP', 'Lenis', 'Splide', 'Swiper'] },
  { id: 'forms', title: 'Формы и валидация', items: ['Vee-Validate', 'Yup', 'Zod', 'Maska'] },
  { id: 'arch', title: 'Архитектура', items: ['FSD', 'Nuxt Layers', 'DDD'] },
  { id: 'infra', title: 'Инфраструктура', items: ['Docker', 'Traefik', 'CI/CD', 'Vercel', 'Vite', 'pnpm'] },
  { id: 'misc', title: 'Интеграции / Прочее', items: ['Vitest', 'Yandex Maps API', 'postMessage API', 'WebSockets', 'WAX / Anchor', 'Figma'] },
  { id: 'ai', title: 'AI-инструменты', note: aiNote, items: ['Claude Code', 'Codex', 'MCP', 'Skills', 'Sub-Agents'] },
]

export const jobs: Job[] = [
  {
    id: 'div',
    period: 'дек. 2023 — дек. 2026',
    start: '2023-12',
    end: '2026-12',
    company: 'ООО «МассПроект»',
    badge: 'NDA',
    role: 'Frontend Developer, детали проектов защищены NDA',
    groups: [
      {
        title: 'Стабилизация проектов с отставанием от сроков',
        items: [
          'Подключался к проектам с сорванными сроками и нестабильной разработкой. Задача — довести продукт до релиза и выстроить устойчивый процесс.',
          'Проводил аудит кодовой базы и архитектуры: находил технический долг, который тормозил разработку, и составлял план исправлений по приоритетам.',
          'Перестраивал процесс разработки: декомпозиция задач, приоритизация бэклога, обязательный code review, единые стандарты кода.',
          'Выбирал и обосновывал технологический стек, проводил поэтапную миграцию без остановки разработки.',
          'Кейс: продукт, который до меня несколько разработчиков не смогли довести до результата. Провёл аудит, стабилизировал кодовую базу, выстроил процесс и вывел проект из просрочки до релиза.',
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
    highlight: 'Мой стиль кода стал негласным стандартом команды: коллеги ориентировались на него без формального требования.',
  },
  {
    id: 'museum',
    period: '2025',
    start: '2025',
    end: '2025',
    company: 'Команда «МассПроект» × Grata Adv — экспозиция «Путь к Победе»',
    role: 'Frontend Developer, Музей Победы, Москва',
    groups: [
      {
        items: [
          'UI информационных терминалов на Next.js для историко-мультимедийной выставки федерального уровня (4 400 м²).',
          'Интерфейс комплекса «Реликвии Победы»: 32 тач-экрана и система смарт-стёкол.',
          'Работа с большими объёмами данных на клиенте: 21 000+ документов, 12 000+ медиа-историй.',
          'Оптимизация под автономную работу 24/7 без утечек памяти.',
        ],
      },
    ],
  },
  {
    id: 'freelance',
    period: 'авг. 2022 — 2023',
    start: '2022-08',
    end: '2023',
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
    company: 'MetaVillage — Play-to-Earn игра; многопользовательский игровой проект',
    role: 'Frontend Developer',
    groups: [
      {
        items: [
          'Фронтенд экономической игры с фермерскими механиками: внутриигровая экономика, торговая площадка активов, система прогресса и построек, авторизация через кошелёк с автовходом.',
          'Вёрстка игровых интерфейсов по макетам Figma, оптимизация и поддержка UI.',
          'Результат: 10 000+ человек в комьюнити до релиза, DAU 1 000+, конверсия онбординга 82%.',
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
    groups: [
      {
        items: [
          'AI-система лояльности для малого бизнеса: кешбэк, геймификация, реферальная механика через Telegram Mini App.',
          'Многоуровневые формы онбординга с пошаговой валидацией (Vee-Validate и Yup).',
          'Срочно добавил поддержку мессенджера Max: написал адаптер, который настраивается в одном месте, а кастомные хуки работают одинаково в Telegram и Max.',
          'Спроектировал и настроил инфраструктуру с нуля: Docker Compose, Traefik, CI/CD.',
          'Ввёл в проект второго разработчика: онбординг, менторство, code review.',
          'Продукт окупает себя; подключение нового клиента занимает 1 день.',
        ],
      },
    ],
    highlight: 'Один закрывал весь фронтенд: лендинг, админ-панель, мини-приложения в Telegram и Max. От идеи до MVP — несколько недель. Продукт используют салоны красоты, рестораны и холдинг Т1.',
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
          'Спроектировал контракт данных между фронтом и бэком: data-слой на TanStack Query v5 с фабрикой ключей и юзкейсами, единый источник типов на границе клиент–сервер.',
          'Page Builder с iframe-превью через postMessage API (handshake-паттерн, обработка DataCloneError).',
          'BNPL-интеграция с сервисом «Долями»: API flow, вебхуки, маппинг статусов.',
        ],
      },
    ],
    highlight: 'Архитектура на FSD и Nuxt Layers расширяется без накопления технического долга.',
    stack: 'Nuxt 4, FSD, Nuxt Layers, TanStack Query v5, Vercel',
  },
]

export const education = {
  degree: 'Высшее техническое',
  field: 'Информационные системы и технологии (09.03.02)',
  city: 'Ростов-на-Дону',
}

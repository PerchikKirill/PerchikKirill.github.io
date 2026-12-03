import { person } from '../../app/data/resume'

export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return `# ${person.name}

> ${person.title}. ${person.summary}

## Резюме

- [Резюме в Markdown](${siteUrl}/resume.md): полный текст без вёрстки
- [Резюме на сайте](${siteUrl}/)

## Контакты

- Email: ${person.email}
- Телефон: ${person.phone}
- Telegram: @${person.telegram}
`
})

import { aiNote, education, jobs, person, products, skills } from '../../app/data/resume'
import type { Job } from '../../app/data/resume'

function job(j: Job): string {
  const lines = [`### ${j.company}`, `${j.role} · ${j.period}${j.link ? ` · ${j.link}` : ''}`, '']
  if (j.intro) lines.push(j.intro, '')
  for (const g of j.groups) {
    if (g.title) lines.push(`**${g.title}**`, '')
    for (const i of g.items) lines.push(`- ${i}`)
    lines.push('')
  }
  if (j.stack) lines.push(`Стек: ${j.stack}`, '')
  if (j.highlight) lines.push(`Главное достижение: ${j.highlight}`, '')
  return lines.join('\n')
}

export default defineEventHandler((event) => {
  setHeader(event, 'Content-Type', 'text/markdown; charset=utf-8')
  return [
    `# ${person.name}`,
    '',
    person.title,
    '',
    `Город: ${person.location}. Формат: ${person.format}.`,
    `Email: ${person.email}. Телефон: ${person.phone}. Telegram: @${person.telegram}.`,
    '',
    person.summary,
    '',
    '## Навыки',
    '',
    ...skills.map(s => `- ${s.title}: ${s.items.join(', ')}`),
    '',
    aiNote,
    '',
    '## Опыт работы',
    '',
    ...jobs.map(job),
    '## Собственные продукты',
    '',
    ...products.map(job),
    '## Образование',
    '',
    `${education.degree}: ${education.field}, ${education.city}.`,
    '',
    ...person.facts.map(f => `- ${f}`),
    '',
  ].join('\n')
})

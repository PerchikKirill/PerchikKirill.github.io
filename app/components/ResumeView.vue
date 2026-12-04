<script setup lang="ts">
import { education, jobs, person, products, skills } from '~/data/resume'
import type { Job, SkillGroup } from '~/data/resume'
import type { Variant } from '~/data/variants'

const props = defineProps<{ variant?: Variant }>()
const config = useRuntimeConfig()
const siteHost = config.public.siteUrl.replace('https://', '')
const { reachGoal } = useYandexMetrika()
const goal = (name: string) => reachGoal(name, {})

const contacts = [
  { value: person.telegram, href: `https://t.me/${person.telegram}`, goal: 'contact_telegram', tg: true },
  { value: person.phone, href: `tel:${person.phoneHref}`, goal: 'contact_phone' },
  { value: person.email, href: `mailto:${person.email}`, goal: 'contact_email' },
]

function ordered<T extends { id: string }>(list: T[], order?: string[]): T[] {
  if (!order?.length) return list
  const rank = (id: string) => {
    const i = order.indexOf(id)
    return i === -1 ? order.length : i
  }
  return [...list].sort((a, b) => rank(a.id) - rank(b.id))
}

const title = computed(() => props.variant?.title ?? person.title)
const summary = computed(() => props.variant?.summary ?? person.summary)
const skillList = computed<SkillGroup[]>(() => ordered(skills, props.variant?.skillOrder))
const jobOrder = computed(() => props.variant?.jobOrder ?? [])
const jobList = computed<Job[]>(() => ordered(jobs, jobOrder.value))
const productsFirst = computed(() => products.some(p => jobOrder.value[0] === p.id))
const productList = computed<Job[]>(() => ordered(products, jobOrder.value))
const jobBlocks = computed(() => {
  const blocks = [
    { id: 'experience', heading: 'Опыт работы', items: jobList.value },
    { id: 'products', heading: 'Собственные продукты, параллельно с работой', items: productList.value },
  ]
  return productsFirst.value ? blocks.reverse() : blocks
})

const jsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: person.name,
    jobTitle: title.value,
    email: `mailto:${person.email}`,
    telephone: person.phone,
    address: { '@type': 'PostalAddress', addressLocality: person.city, addressCountry: person.countryCode },
    knowsAbout: skills.flatMap(s => s.items),
    alumniOf: { '@type': 'EducationalOrganization', name: `${education.field}, ${education.city}` },
    url: config.public.siteUrl,
    image: `${config.public.siteUrl}/photo.jpg`,
  },
}))

useSeoMeta({
  ogType: 'profile',
  ogSiteName: person.name,
  ogLocale: 'ru_RU',
  ogTitle: () => `${person.name} — ${title.value}`,
  ogDescription: () => summary.value,
  ogUrl: `${config.public.siteUrl}${useRoute().path}`,
  ogImage: `${config.public.siteUrl}/og.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `${person.name}, Frontend Developer`,
  twitterCard: 'summary_large_image',
})

useHead({
  script: [{ type: 'application/ld+json', innerHTML: () => JSON.stringify(jsonLd.value) }],
  link: [{ rel: 'alternate', type: 'text/markdown', href: '/resume.md' }],
})
</script>

<template>
  <main class="mx-auto flex max-w-208 flex-col gap-1.5 px-3.5 pt-3.5 pb-10 tablet:max-w-none tablet:px-3 tablet:pt-3 tablet:pb-8 mobile:px-2 mobile:pt-2 mobile:pb-6">

    <header class="card grid grid-cols-[auto_1fr] content-start gap-x-8.5 pt-9.5 pb-9 tablet:gap-x-6 mobile:gap-x-4 mobile:gap-y-4 mobile:py-5">
      <img
        class="row-span-2 mt-0.5 size-28 mobile:row-span-1 mobile:mt-0 shrink-0 rounded-full object-cover tablet:size-25 mobile:size-20"
        src="/photo.jpg"
        :alt="person.name"
        width="112"
        height="112"
      >
      <div class="mb-2.5 flex flex-wrap gap-x-7.5 gap-y-1 text-13_5 text-soft mobile:mb-0 mobile:flex-col mobile:gap-y-1 mobile:self-center mobile:text-13">
        <span class="inline-flex items-center gap-2 before:size-[7px] before:rounded-full before:bg-status before:content-['']">В поиске</span>
        <span>{{ person.location }}</span>
        <span>{{ person.format }}</span>
      </div>
      <div class="mobile:col-span-full">
        <h1 class="text-40 leading-[1.15] font-medium tracking-[-0.01em] tablet:text-36 mobile:text-30">{{ person.name }}</h1>
        <p class="mt-2 mb-5.5 text-22 text-muted tablet:text-20 mobile:mt-1.5 mobile:mb-3.5 mobile:text-16">{{ title }}</p>
        <p class="text-16 leading-[25px] mobile:text-14 mobile:leading-[21px]">{{ summary }}</p>
      </div>
    </header>

    <section class="card" aria-labelledby="contacts">
      <h2 id="contacts" class="section-label">Контакты</h2>
      <div class="flex flex-wrap gap-1.5">
        <a
          v-for="c in contacts"
          :key="c.goal"
          class="inline-flex items-center gap-2 rounded-[12px] bg-brand-soft px-4 py-2 text-15 text-brand transition-colors duration-200 hover:bg-brand-soft-hover mobile:text-14"
          :href="c.href"
          @click="goal(c.goal)"
        >
          <TgIcon v-if="c.tg" />
          {{ c.value }}
        </a>
      </div>
    </section>

    <section v-if="variant?.focus?.length" class="card" aria-labelledby="focus">
      <h2 id="focus" class="section-label">Что могу дать команде</h2>
      <ul class="bullets">
        <li v-for="f in variant.focus" :key="f">{{ f }}</li>
      </ul>
    </section>

    <section class="card" aria-labelledby="skills">
      <h2 id="skills" class="section-label">Технологии</h2>
      <div class="grid grid-cols-2 gap-2.5 mobile:grid-cols-1 mobile:gap-2">
        <div
          v-for="g in skillList"
          :key="g.id"
          class="rounded-[22px] border border-line px-3 py-3.5"
          :class="{ 'col-span-full': g.note }"
        >
          <h3 class="mb-3 text-20 font-normal mobile:text-18">{{ g.title }}</h3>
          <p v-if="g.note" class="-mt-0.5 mb-3 text-14 leading-6 text-soft">{{ g.note }}</p>
          <ul class="flex flex-wrap gap-1">
            <li
              v-for="(s, i) in g.items"
              :key="s"
              class="tag"
              :class="{ 'tag-dark': g.primary && i < g.primary }"
            >
              {{ s }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <JobsBlock v-for="b in jobBlocks" :key="b.id" :heading-id="b.id" :heading="b.heading" :items="b.items" />

    <section class="card" aria-labelledby="edu">
      <h2 id="edu" class="section-label">Дополнительно</h2>
      <h3 class="mb-3 text-22 font-normal mobile:text-18">Образование</h3>
      <p class="text-16 leading-6 mobile:text-14 mobile:leading-[21px]">
        <strong>{{ education.degree }}:</strong> {{ education.field }}<br>{{ education.city }}
      </p>
      <hr class="my-4.5 border-0 border-t border-line">
      <ul class="bullets">
        <li v-for="f in person.facts" :key="f">{{ f }}</li>
      </ul>
      <hr class="my-4.5 border-0 border-t border-line print:hidden">
      <div class="flex flex-col items-start gap-1 text-14 text-muted print:hidden">
        <span>
          Текстовая версия резюме:
          <a class="contact-link text-soft underline underline-offset-3" href="/resume.md">{{ siteHost }}/resume.md</a>
        </span>
        <NuxtLink class="contact-link text-soft underline underline-offset-3" to="/privacy/">Политика обработки данных</NuxtLink>
      </div>
    </section>
  </main>
</template>

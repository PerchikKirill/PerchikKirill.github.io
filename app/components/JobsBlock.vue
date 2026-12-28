<script setup lang="ts">
import type { Job } from '~/data/resume'

defineProps<{ heading: string, headingId: string, items: Job[] }>()
</script>

<template>
  <section class="card" :aria-labelledby="headingId">
    <h2 :id="headingId" class="section-label">{{ heading }}</h2>
    <article
      v-for="job in items"
      :key="job.id"
      class="pb-7 not-first:border-t not-first:border-line not-first:pt-8 last:pb-0"
    >
      <time class="text-16 text-accent mobile:text-13" :datetime="job.start">{{ job.period }}</time>
      <h3 class="flex flex-wrap items-center gap-2 text-22 font-medium mobile:text-18">
        {{ job.company }}
        <span v-if="job.badge" class="rounded-full border border-accent px-1.5 text-13 leading-4.5 font-normal text-accent">{{ job.badge }}</span>
        <a v-if="job.link" class="site-pill ml-1.5" :href="job.link">{{ job.link.replace('https://', '') }}</a>
      </h3>
      <p class="mt-0.5 mb-4 text-15 text-muted mobile:text-13">{{ job.role }}</p>
      <p v-if="job.intro" class="mb-3 text-16 leading-6 mobile:text-14 mobile:leading-[21px]">{{ job.intro }}</p>
      <div v-for="(g, i) in job.groups" :key="i">
        <h4 v-if="g.title" class="mt-4 mb-1.5 text-15 font-medium mobile:text-13">{{ g.title }}</h4>
        <ul class="bullets">
          <li v-for="item in g.items" :key="item">{{ item }}</li>
          <li v-if="job.stack && i === job.groups.length - 1">Стек: {{ job.stack }}</li>
        </ul>
      </div>
      <div
        v-if="job.highlight"
        class="mt-3.5 rounded-[22px] border border-line px-3.5 pt-4 pb-4.5 text-16 leading-6 mobile:text-14 mobile:leading-[21px]"
      >
        <span class="mb-2.5 inline-block rounded-full bg-accent-soft px-2 py-1 text-12_5 leading-4.5 text-accent">★ Главное достижение</span>
        <p>{{ job.highlight }}</p>
      </div>
    </article>
  </section>
</template>

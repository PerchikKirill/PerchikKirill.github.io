<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error?.statusCode === 404)
const siteUrl = useRuntimeConfig().public.siteUrl

useSeoMeta({
  title: is404.value ? 'Страница не найдена — Кирилл Лапшин' : 'Ошибка — Кирилл Лапшин',
  robots: 'noindex',
})
</script>

<template>
  <main class="mx-auto flex min-h-screen max-w-208 flex-col justify-center px-3.5 py-10 tablet:max-w-none mobile:px-2">
    <section class="card">
      <p class="section-label">Ошибка</p>
      <div class="rounded-[22px] border border-line px-5 py-6">
        <span class="mb-4 inline-block rounded-[7px] bg-accent-soft px-3 py-1 text-20 leading-7 text-accent">{{ error?.statusCode || 500 }}</span>
        <h1 class="mb-2.5 text-32 font-medium leading-[1.15] mobile:text-26">{{ is404 ? 'Страница не найдена' : 'Что-то пошло не так' }}</h1>
        <p class="mb-4.5 text-16 leading-6 text-soft mobile:text-14">
          {{ is404
            ? 'Ссылка устарела или в ней опечатка. Резюме целиком лежит на главной.'
            : 'Попробуйте обновить страницу или откройте главную.' }}
        </p>
        <a class="site-pill inline-block" href="/" @click.prevent="clearError({ redirect: '/' })">{{ siteUrl.replace('https://', '') }}</a>
      </div>
    </section>
  </main>
</template>

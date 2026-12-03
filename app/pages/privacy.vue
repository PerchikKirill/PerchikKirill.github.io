<script setup lang="ts">
import { person } from '~/data/resume'

useSeoMeta({
  title: `Политика обработки данных — ${person.name}`,
  robots: 'noindex',
})
</script>

<template>
  <main class="mx-auto flex max-w-208 flex-col gap-1.5 px-3.5 pt-3.5 pb-10 tablet:max-w-none tablet:px-3 tablet:pt-3 tablet:pb-8 mobile:px-2 mobile:pt-2 mobile:pb-6">
    <article class="card text-16 leading-6 mobile:text-14 mobile:leading-5.5">
      <p class="section-label">Политика обработки данных</p>
      <h1 class="mb-5 text-32 leading-[1.15] font-medium mobile:text-26">Какие данные собирает сайт</h1>

      <div class="flex flex-col gap-4">
        <p>
          Сайт — личное резюме. Оператор данных: {{ person.name }}, {{ person.email }}.
          Форм на сайте нет, имя, телефон и почту посетителей сайт не запрашивает.
        </p>

        <h2 class="mt-2 text-20 font-medium mobile:text-18">Яндекс Метрика</h2>
        <p>
          Для подсчёта посещений подключена Яндекс Метрика (ООО «Яндекс»). Она ставит cookie
          <code>_ym_uid</code>, <code>_ym_d</code> и служебные cookie <code>_ym_*</code> и передаёт Яндексу:
        </p>
        <ul class="bullets">
          <li>IP-адрес, браузер, устройство, размер экрана;</li>
          <li>какие страницы открыты, откуда пришёл посетитель, сколько времени провёл на сайте;</li>
          <li>клики по странице и по контактам.</li>
        </ul>
        <p>
          Данные нужны только для обезличенной статистики: сколько человек открыли резюме.
          Записи сессий (Вебвизор) не ведутся. Данные хранит Яндекс по своим
          <a class="text-brand underline underline-offset-3" href="https://yandex.ru/legal/confidential/">правилам</a>.
        </p>

        <h2 class="mt-2 text-20 font-medium mobile:text-18">Как отказаться</h2>
        <p>
          Запретите cookie для этого сайта в настройках браузера или поставьте
          <a class="text-brand underline underline-offset-3" href="https://yandex.ru/support/metrica/general/opt-out.html">блокировщик Метрики</a>
          от Яндекса. Сайт продолжит работать.
        </p>
        <p>
          Чтобы узнать, какие данные о вас есть, или попросить их удалить, напишите на
          <a class="text-brand underline underline-offset-3" :href="`mailto:${person.email}`">{{ person.email }}</a>.
        </p>

        <p class="text-14 text-muted">Обновлено 4 декабря 2026 года.</p>
      </div>

      <NuxtLink class="site-pill mt-6 inline-block" to="/">На главную</NuxtLink>
    </article>
  </main>
</template>

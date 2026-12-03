<script setup lang="ts">
const KEY = 'cookie-notice'
const visible = ref(false)

onMounted(() => {
  if (localStorage.getItem(KEY)) return
  setTimeout(() => (visible.value = true), 1000)
})

function close() {
  localStorage.setItem(KEY, '1')
  visible.value = false
}
</script>

<template>
  <Transition
    enter-from-class="translate-y-4 opacity-0"
    leave-to-class="translate-y-4 opacity-0"
    enter-active-class="transition duration-300"
    leave-active-class="transition duration-200"
  >
    <div
      v-if="visible"
      class="fixed right-3.5 bottom-3.5 z-10 max-w-75 rounded-2xl bg-black/90 p-6 print:hidden mobile:right-2 mobile:bottom-2 mobile:left-2 mobile:max-w-none mobile:p-4"
      role="region"
      aria-label="Уведомление о cookie"
    >
      <p class="text-16 font-medium text-white">Используем cookies</p>
      <p class="mt-2 text-14 leading-5.5 text-white/70">
        Сайт использует cookie Яндекс Метрики. Подробнее в
        <NuxtLink class="underline underline-offset-3" to="/privacy/">политике обработки данных</NuxtLink>.
      </p>
      <button
        class="tag mt-4 w-full cursor-pointer py-2 transition-colors duration-200 hover:bg-accent hover:text-white"
        type="button"
        @click="close"
      >
        Хорошо
      </button>
    </div>
  </Transition>
</template>

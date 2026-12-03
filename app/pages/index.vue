<script setup lang="ts">
import { person } from '~/data/resume'

useSeoMeta({
  title: `${person.name} — Frontend Developer (Vue 3, Nuxt 4, React)`,
  description: person.summary,
})
</script>

<template>
  <ResumeView />
</template>

<script setup lang="ts">
import { person } from '~/data/resume'

useSeoMeta({
  title: `${person.name} — ${person.title}`,
  description: person.summary,
})
</script>

<template>
  <ResumeView />
</template>

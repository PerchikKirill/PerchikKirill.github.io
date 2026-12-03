<script setup lang="ts">
import { person } from '~/data/resume'
import { variants } from '~/data/variants'

const route = useRoute()
const id = String(route.params.id)
const variant = variants[id]
if (!variant) throw createError({ statusCode: 404, statusMessage: 'Страница не найдена' })

useSeoMeta({
  title: `${person.name} — ${variant.title ?? 'Frontend Developer'}`,
  description: variant.summary ?? person.summary,
  robots: 'noindex, follow',
})

const { params } = useYandexMetrika()
onMounted(() => params({ variant: id }))
</script>

<template>
  <ResumeView :variant="variant" />
</template>

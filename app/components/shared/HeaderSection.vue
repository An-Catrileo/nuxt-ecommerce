<script setup lang="ts">
defineProps<{ title?: string, description: string }>()
</script>

<template>
  <section class="my-20">
    <h1 class="text-5xl font-semibold text-white mb-6">
      <span v-if="title" class="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
        {{ title }}
      </span>
    </h1>
    <p class="text-slate-300 text-lg mt-6 leading-relaxed">
      {{ description }}
    </p>
  </section>
</template>

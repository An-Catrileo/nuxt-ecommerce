<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Admin · Marketing' })
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4 text-white">Marketing</h1>
    <UAlert color="neutral" variant="soft" title="Campañas" description="Gestiona campañas, newsletters y automatizaciones." />
  </div>
</template>



<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Admin · Informes' })
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4 text-white">Informes</h1>
    <UAlert color="neutral" variant="soft" title="Métricas y reportes" description="Resumen de ventas, conversión y rendimiento." />
  </div>
</template>



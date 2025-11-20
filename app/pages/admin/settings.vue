<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Admin · Configuración' })
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4 text-white">Configuración</h1>
    <UAlert color="neutral" variant="soft" title="Preferencias" description="Ajustes generales del marketplace, branding y conexiones." />
  </div>
</template>



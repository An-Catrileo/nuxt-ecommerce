<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Admin · Descuentos' })
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4 text-white">Descuentos</h1>
    <UAlert color="neutral" variant="soft" title="Códigos y reglas" description="Crea y administra descuentos y promociones." />
  </div>
</template>



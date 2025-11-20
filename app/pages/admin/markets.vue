<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Admin · Markets' })
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4 text-white">Markets</h1>
    <UAlert color="neutral" variant="soft" title="Regiones y canales" description="Configura países, monedas y canales de venta." />
  </div>
</template>



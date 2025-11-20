<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Admin · Productos' })
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4 text-white">Productos</h1>
    <UAlert color="neutral" variant="soft" title="Listado de productos" description="Conecta con tu catálogo (Shopify) o tus servicios (marketplace) para gestionar ítems." />
  </div>
</template>



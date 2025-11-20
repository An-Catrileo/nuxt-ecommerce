<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Admin · Pedidos' })
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4 text-white">Pedidos</h1>
    <UAlert color="neutral" variant="soft" title="Sin datos" description="Integra tu fuente de pedidos (Shopify Storefront/Admin API) para poblar esta vista." />
  </div>
</template>



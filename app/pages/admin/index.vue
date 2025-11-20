<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Admin · Inicio' })
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4 text-white">Panel de administración</h1>
    <p class="opacity-80">Resumen rápido del estado de tu tienda/marketplace.</p>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
      <UCard><p class="font-medium">Pedidos hoy</p><p class="text-3xl mt-2">—</p></UCard>
      <UCard><p class="font-medium">Nuevos clientes</p><p class="text-3xl mt-2">—</p></UCard>
      <UCard><p class="font-medium">Ingresos</p><p class="text-3xl mt-2">—</p></UCard>
    </div>
  </div>
</template>



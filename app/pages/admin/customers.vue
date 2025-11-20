<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Admin · Clientes' })
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4 text-white">Clientes</h1>
    <UAlert color="neutral" variant="soft" title="Gestión de clientes" description="Sincroniza o consulta la API para ver historial y segmentos." />
  </div>
</template>



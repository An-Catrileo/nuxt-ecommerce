<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Admin · Contenido' })
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold mb-4 text-white">Contenido</h1>
    <UAlert color="neutral" variant="soft" title="Páginas y media" description="Gestiona páginas, blog y activos multimedia." />
  </div>
</template>



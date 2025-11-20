<script setup lang="ts">
// Esta página es pública, no requiere autenticación
const { providers, loading, fetchProviders } = useMarketplace()
await fetchProviders()
</script>

<template>
  <div class="max-w-7xl mx-auto px-6 py-10">
    <SharedHeaderSection
      title="Empresas que ofrecen servicios"
      description="Explora proveedores verificados y solicita el servicio que necesitas."
    />

    <div v-if="loading" class="mt-8">
      <USkeleton class="h-24 mb-3" />
      <USkeleton class="h-24 mb-3" />
      <USkeleton class="h-24" />
    </div>

    <div
      v-else
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8"
    >
      <UCard
        v-for="p in providers"
        :key="p.slug"
        class="flex flex-col card-glass hover:border-blue-400/50 transition-all duration-300"
      >
        <template #header>
          <div class="flex items-center gap-3">
            <NuxtImg
              v-if="p.logo"
              :src="p.logo"
              alt="Logo proveedor"
              class="w-10 h-10 rounded"
            />
            <div>
              <h3 class="font-semibold">{{ p.name }}</h3>
              <p class="text-xs opacity-70">{{ p.location || 'Remoto' }}</p>
            </div>
          </div>
        </template>

        <p class="text-sm opacity-90">
          {{ p.description }}
        </p>

        <div class="flex flex-wrap gap-2 mt-4">
          <UBadge
            v-for="c in p.categories"
            :key="c"
            variant="soft"
          >
            {{ c }}
          </UBadge>
        </div>

        <template #footer>
          <div class="flex justify-between items-center w-full">
            <span class="text-xs opacity-70">
              {{ (p as any).serviceCount || 0 }} servicios
            </span>
            <UButton 
              :to="`/providers/${p.slug}`" 
              color="primary"
              class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Ver perfil
            </UButton>
          </div>
        </template>
      </UCard>
    </div>
  </div>
</template>



<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string
const { fetchProvider } = useMarketplace()
const { provider, offerings } = await fetchProvider(slug)
</script>

<template>
  <div class="max-w-5xl mx-auto px-6 py-10">
    <div class="flex items-start gap-4">
      <NuxtImg
        v-if="provider.logo"
        :src="provider.logo"
        alt="Logo proveedor"
        class="w-16 h-16 rounded"
      />
      <div>
        <h1 class="text-3xl font-bold text-white">
          {{ provider.name }}
        </h1>
        <p class="opacity-80">
          {{ provider.description }}
        </p>
        <div class="flex flex-wrap gap-2 mt-2">
          <UBadge
            v-for="c in provider.categories"
            :key="c"
            variant="soft"
          >
            {{ c }}
          </UBadge>
        </div>
        <div class="flex gap-3 mt-4">
          <UButton
            v-if="provider.website"
            :to="provider.website"
            target="_blank"
            icon="i-heroicons-arrow-top-right-on-square-20-solid"
          >
            Sitio web
          </UButton>
          <UButton
            v-if="provider.contactEmail"
            :to="`mailto:${provider.contactEmail}`"
            color="primary"
            class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Contactar
          </UButton>
        </div>
      </div>
    </div>

    <h2 class="text-xl font-semibold mt-10 mb-4 text-white">
      Servicios
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <UCard
        v-for="s in offerings"
        :key="s.id"
        class="flex flex-col card-glass hover:border-emerald-400/50 transition-all duration-300"
      >
        <template #header>
          <div class="flex items-center justify-between">
            <h3 class="font-semibold">
              {{ s.title }}
            </h3>
            <UBadge variant="soft">
              {{ s.category }}
            </UBadge>
          </div>
        </template>
        <p class="text-sm opacity-90">
          {{ s.description }}
        </p>
        <div class="flex flex-wrap gap-2 mt-3">
          <UBadge
            v-for="t in s.tags"
            :key="t"
            size="xs"
            variant="subtle"
          >
            #{{ t }}
          </UBadge>
        </div>
        <template #footer>
          <div class="flex justify-between items-center w-full">
            <span class="text-xs opacity-70">
              {{ s.pricingModel }} • {{ s.priceHint || 'A convenir' }}
            </span>
            <UButton
              :to="provider.contactEmail ? `mailto:${provider.contactEmail}` : provider.website || '#'"
              color="primary"
              class="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Solicitar
            </UButton>
          </div>
        </template>
      </UCard>
    </div>
  </div>
</template>



<script setup lang="ts">
useSeoMeta({
  title: 'Marketplace de Servicios',
  description:
    'Conecta con empresas especializadas: desarrollo, diseño, marketing y más.',
  ogTitle: 'Marketplace de Servicios',
  ogDescription:
    'Conecta con empresas especializadas: desarrollo, diseño, marketing y más.',
  twitterCard: 'summary_large_image',
})

defineOgImageComponent('Nuxt', {
  title: 'Marketplace de Servicios',
  description: 'Conecta con empresas especializadas para impulsar tu proyecto.',
  theme: '#4ADE80',
  headline: '',
  colorMode: 'dark',
})

const { providers } = useMarketplace()
const { data: providersList } = await useAsyncData('providers-home', () => providers.getAll())
</script>

<template>
  <div class="max-w-7xl px-6 mx-auto text-center">
    <HomeHeroBanner />
    <NuxtLazyHydrate when-visible>
      <section class="justify-center">
        <div v-if="providersList?.length" class="mt-12">
          <h2 class="text-3xl mb-6 text-white">
            Empresas destacadas
          </h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <NuxtLink
              v-for="provider in providersList.slice(0, 6)"
              :key="provider.slug"
              :to="`/providers/${provider.slug}`"
              class="block p-6 card-glass hover:border-blue-400/50 transition-all duration-300 text-left animate-fade-in-up"
            >
              <h3 class="text-xl font-semibold text-white mb-2">
                {{ provider.name }}
              </h3>
              <p class="text-gray-400 text-sm mb-4">
                {{ provider.description }}
              </p>
              <div class="flex items-center justify-between">
                <span class="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent font-semibold text-sm">
                  {{ provider.services?.length || 0 }} servicios
                </span>
                <UIcon
                  name="i-heroicons-arrow-small-right-solid"
                  class="text-blue-400 group-hover:text-emerald-400 transition-colors"
                />
              </div>
            </NuxtLink>
          </div>
          <NuxtLink
            to="/providers"
            class="inline-block mt-8 hover:text-primary-500 text-white justify-center flex items-center"
          >
            Ver todas las empresas
            <UIcon
              name="i-heroicons-arrow-small-right-solid"
              class="ml-2"
              size="20"
            />
          </NuxtLink>
        </div>

        <HomeContactOptions />
      </section>
    </NuxtLazyHydrate>
  </div>
</template>

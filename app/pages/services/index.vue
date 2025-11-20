<script setup lang="ts">
// Esta página es pública, no requiere autenticación
import type { ServiceCategory, ServiceSubcategory } from '../../../server/data/providers'

const searchQuery = ref('')
const selectedCategory = ref<ServiceCategory | undefined>(undefined)
const selectedSubcategory = ref<ServiceSubcategory | undefined>(undefined)
const selectedTags = ref<string[]>([])
const services = ref<any[]>([])
const loading = ref(false)
const total = ref(0)

const route = useRoute()

// Cargar filtros desde query params
onMounted(() => {
  if (route.query.q) searchQuery.value = route.query.q as string
  if (route.query.category) selectedCategory.value = route.query.category as ServiceCategory
  if (route.query.subcategory) selectedSubcategory.value = route.query.subcategory as ServiceSubcategory
  if (route.query.tags) {
    selectedTags.value = Array.isArray(route.query.tags) 
      ? route.query.tags as string[]
      : [route.query.tags as string]
  }
  performSearch()
})

async function performSearch() {
  loading.value = true
  try {
    const params = new URLSearchParams()
    if (searchQuery.value) params.append('q', searchQuery.value)
    if (selectedCategory.value) params.append('category', selectedCategory.value)
    if (selectedSubcategory.value) params.append('subcategory', selectedSubcategory.value)
    selectedTags.value.forEach(tag => params.append('tags', tag))

    const queryString = params.toString()
    const url = queryString ? `/api/services/search?${queryString}` : '/api/services/search'
    
    const res = await $fetch<{ services: any[], total: number }>(url)
    services.value = res.services
    total.value = res.total

    // Actualizar URL sin recargar
    const newQuery: Record<string, any> = {}
    if (searchQuery.value) newQuery.q = searchQuery.value
    if (selectedCategory.value) newQuery.category = selectedCategory.value
    if (selectedSubcategory.value) newQuery.subcategory = selectedSubcategory.value
    if (selectedTags.value.length > 0) newQuery.tags = selectedTags.value

    await navigateTo({ query: newQuery }, { replace: true })
  } catch (error) {
    console.error('Error searching services:', error)
  } finally {
    loading.value = false
  }
}

function handleSearch(query: string, category?: ServiceCategory, subcategory?: ServiceSubcategory, tags?: string[]) {
  searchQuery.value = query
  selectedCategory.value = category
  selectedSubcategory.value = subcategory
  selectedTags.value = tags || []
  performSearch()
}

function getPricingLabel(model: string) {
  const labels: Record<string, string> = {
    por_hora: 'Por hora',
    por_proyecto: 'Por proyecto',
    suscripción: 'Suscripción',
  }
  return labels[model] || model
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-6 py-10">
    <SharedHeaderSection
      title="Buscar servicios"
      description="Encuentra el servicio perfecto para tu proyecto. Filtra por categoría, busca por palabras clave o explora tags populares."
    />

    <!-- Componente de búsqueda -->
    <div class="mb-8">
      <ServicesServiceSearch 
        :initial-query="searchQuery"
        :initial-category="selectedCategory"
        :initial-subcategory="selectedSubcategory"
        :initial-tags="selectedTags"
        @search="handleSearch" 
      />
    </div>

    <!-- Resultados -->
    <div v-if="loading" class="mt-8">
      <USkeleton class="h-32 mb-4" v-for="i in 3" :key="i" />
    </div>

    <div v-else>
      <!-- Contador de resultados -->
      <div class="mb-6 flex items-center justify-between">
        <p class="text-gray-400">
          <span class="font-semibold text-white">{{ total }}</span>
          {{ total === 1 ? 'servicio encontrado' : 'servicios encontrados' }}
        </p>
      </div>

      <!-- Lista de servicios -->
      <div v-if="services.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <UCard
          v-for="service in services"
          :key="service.id"
          class="flex flex-col card-glass hover:border-emerald-400/50 transition-all duration-300"
        >
          <template #header>
            <div class="flex items-start justify-between">
              <div class="flex-1">
                <h3 class="font-semibold text-lg text-white mb-2">
                  {{ service.title }}
                </h3>
                <div class="flex items-center gap-2 mb-2 flex-wrap">
                  <UBadge
                    color="blue"
                    variant="soft"
                  >
                    {{ service.category }}
                  </UBadge>
                  <UBadge
                    v-if="service.subcategory"
                    color="emerald"
                    variant="soft"
                    size="sm"
                  >
                    {{ service.subcategory }}
                  </UBadge>
                  <UBadge variant="subtle" size="xs">
                    {{ getPricingLabel(service.pricingModel) }}
                  </UBadge>
                </div>
              </div>
            </div>
          </template>

          <p class="text-sm text-gray-300 mb-4 flex-1">
            {{ service.description }}
          </p>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2 mb-4">
            <UBadge
              v-for="tag in service.tags"
              :key="tag"
              size="xs"
              variant="subtle"
              class="text-xs"
            >
              #{{ tag }}
            </UBadge>
          </div>

          <!-- Información del proveedor -->
          <div v-if="service.provider" class="flex items-center gap-2 mb-4 p-2 bg-slate-800/50 rounded">
            <NuxtImg
              v-if="service.provider.logo"
              :src="service.provider.logo"
              alt="Logo"
              class="w-6 h-6 rounded"
            />
            <div class="flex-1">
              <p class="text-xs font-medium text-white">
                {{ service.provider.name }}
              </p>
              <p class="text-xs text-gray-400">
                {{ service.provider.location || 'Remoto' }}
              </p>
            </div>
            <div v-if="service.provider.rating" class="flex items-center gap-1">
              <UIcon name="i-heroicons-star-20-solid" class="w-4 h-4 text-yellow-400" />
              <span class="text-xs text-gray-300">{{ service.provider.rating }}</span>
            </div>
          </div>

          <!-- Precio -->
          <div v-if="service.priceHint" class="mb-4">
            <p class="text-sm font-semibold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              {{ service.priceHint }}
            </p>
          </div>

          <template #footer>
            <div class="flex gap-2 w-full">
              <UButton
                :to="`/providers/${service.provider?.slug || service.providerSlug}`"
                color="primary"
                variant="outline"
                class="flex-1 border-blue-400/50 text-blue-300 hover:bg-blue-500/10"
              >
                Ver proveedor
              </UButton>
              <UButton
                v-if="service.provider?.slug"
                :to="service.provider.contactEmail ? `mailto:${service.provider.contactEmail}?subject=Solicitud: ${service.title}` : `#`"
                color="primary"
                class="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Solicitar
              </UButton>
            </div>
          </template>
        </UCard>
      </div>

      <!-- Sin resultados -->
      <div v-else class="text-center py-20">
        <UIcon
          name="i-heroicons-magnifying-glass-20-solid"
          class="w-16 h-16 text-gray-600 mx-auto mb-4"
        />
        <h3 class="text-xl font-semibold text-white mb-2">
          No se encontraron servicios
        </h3>
        <p class="text-gray-400 mb-6">
          Intenta ajustar tus filtros o términos de búsqueda
        </p>
        <UButton
          color="primary"
          variant="outline"
          @click="searchQuery = ''; selectedCategory = undefined; selectedTags = []; performSearch()"
        >
          Limpiar filtros
        </UButton>
      </div>
    </div>
  </div>
</template>


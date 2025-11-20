<script setup lang="ts">
import { watchDebounced } from '@vueuse/core'
import type { ServiceCategory, ServiceSubcategory, Category } from '../../../server/data/providers'

const props = defineProps<{
  initialQuery?: string
  initialCategory?: ServiceCategory
  initialSubcategory?: ServiceSubcategory
  initialTags?: string[]
}>()

const emit = defineEmits<{
  (e: 'search', query: string, category?: ServiceCategory, subcategory?: ServiceSubcategory, tags?: string[]): void
}>()

const searchQuery = ref(props.initialQuery || '')
const selectedCategory = ref<ServiceCategory | undefined>(props.initialCategory)
const selectedSubcategory = ref<ServiceSubcategory | undefined>(props.initialSubcategory)
const selectedTags = ref<string[]>(props.initialTags || [])
const showSubcategories = ref(false)

// Cargar categorías desde el endpoint
const { data: categoriesData, pending: categoriesPending } = await useFetch<{ categories: Category[] }>('/api/categories', {
  default: () => ({ categories: [] }),
})
const categories = computed(() => categoriesData.value?.categories || [])

const selectedCategoryData = computed(() => 
  categories.value.find(c => c.id === selectedCategory.value)
)

const availableSubcategories = computed(() => 
  selectedCategoryData.value?.subcategories || []
)

const popularTags = ['web', 'soporte', 'consultoría', 'reparación', 'instalación', 'diseño', 'construcción']

function handleSearch() {
  emit('search', searchQuery.value, selectedCategory.value, selectedSubcategory.value, selectedTags.value)
}

function toggleCategory(category: ServiceCategory) {
  if (selectedCategory.value === category) {
    selectedCategory.value = undefined
    selectedSubcategory.value = undefined
    showSubcategories.value = false
  } else {
    selectedCategory.value = category
    selectedSubcategory.value = undefined
    showSubcategories.value = true
  }
  handleSearch()
}

function toggleSubcategory(subcategory: ServiceSubcategory) {
  if (selectedSubcategory.value === subcategory) {
    selectedSubcategory.value = undefined
  } else {
    selectedSubcategory.value = subcategory
  }
  handleSearch()
}

function toggleTag(tag: string) {
  const index = selectedTags.value.indexOf(tag)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  } else {
    selectedTags.value.push(tag)
  }
  handleSearch()
}

function clearFilters() {
  searchQuery.value = ''
  selectedCategory.value = undefined
  selectedSubcategory.value = undefined
  selectedTags.value = []
  showSubcategories.value = false
  handleSearch()
}

// Sincronizar props con estado interno
watch(() => props.initialQuery, (val) => {
  if (val !== undefined) searchQuery.value = val
}, { immediate: true })

watch(() => props.initialCategory, (val) => {
  selectedCategory.value = val
  if (val) showSubcategories.value = true
}, { immediate: true })

watch(() => props.initialSubcategory, (val) => {
  selectedSubcategory.value = val
}, { immediate: true })

watch(() => props.initialTags, (val) => {
  if (val) selectedTags.value = val
}, { immediate: true })

watchDebounced([searchQuery, selectedCategory, selectedSubcategory], () => {
  handleSearch()
}, { debounce: 300 })
</script>

<template>
  <div class="space-y-4">
    <!-- Barra de búsqueda compacta con categorías -->
    <div class="flex flex-col md:flex-row gap-3 items-end">
      <!-- Input de búsqueda -->
      <div class="flex-1 w-full">
        <UInput
          v-model="searchQuery"
          placeholder="Buscar servicios..."
          icon="i-heroicons-magnifying-glass-20-solid"
          size="lg"
          class="w-full"
          autocomplete="off"
        >
          <template #trailing>
            <UButton
              v-if="searchQuery"
              color="neutral"
              variant="ghost"
              icon="i-heroicons-x-mark-20-solid"
              :padded="false"
              size="xs"
              @click="searchQuery = ''; handleSearch()"
            />
          </template>
        </UInput>
      </div>

      <!-- Botones de categorías -->
      <div v-if="categories.length > 0" class="flex flex-wrap gap-2 md:flex-nowrap overflow-x-auto pb-2">
        <UButton
          v-for="cat in categories"
          :key="cat.id"
          :variant="selectedCategory === cat.id ? 'solid' : 'outline'"
          :color="selectedCategory === cat.id ? 'primary' : 'neutral'"
          size="lg"
          class="transition-all duration-200 whitespace-nowrap flex-shrink-0"
          :class="selectedCategory === cat.id 
            ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg' 
            : 'border-slate-600 hover:border-blue-400'"
          @click="toggleCategory(cat.id)"
        >
          {{ cat.name }}
        </UButton>
      </div>
      <div v-else class="flex items-center gap-2 text-gray-400 text-sm">
        <UIcon name="i-heroicons-arrow-path-20-solid" class="w-4 h-4 animate-spin" />
        Cargando categorías...
      </div>

      <!-- Botón limpiar -->
      <UButton
        v-if="searchQuery || selectedCategory || selectedTags.length > 0"
        color="neutral"
        variant="ghost"
        icon="i-heroicons-x-mark-20-solid"
        size="lg"
        class="whitespace-nowrap"
        @click="clearFilters"
      >
        Limpiar
      </UButton>
    </div>

    <!-- Subcategorías (cuando hay una categoría seleccionada) -->
    <div v-if="showSubcategories && availableSubcategories.length > 0" class="flex flex-wrap gap-2 items-center">
      <span class="text-sm text-gray-400 mr-2">Subcategorías:</span>
      <UBadge
        v-for="subcat in availableSubcategories"
        :key="subcat"
        :color="selectedSubcategory === subcat ? 'emerald' : 'blue'"
        :variant="selectedSubcategory === subcat ? 'soft' : 'subtle'"
        class="cursor-pointer transition-all duration-200"
        size="sm"
        @click="toggleSubcategory(subcat)"
      >
        {{ subcat }}
        <UIcon 
          v-if="selectedSubcategory === subcat"
          name="i-heroicons-x-mark-20-solid" 
          class="ml-1 w-3 h-3" 
        />
      </UBadge>
    </div>

    <!-- Tags populares -->
    <div v-if="selectedTags.length > 0" class="flex flex-wrap gap-2 items-center">
      <span class="text-xs text-gray-400 mr-2">Tags:</span>
      <UBadge
        v-for="tag in popularTags"
        :key="tag"
        :color="selectedTags.includes(tag) ? 'emerald' : 'neutral'"
        :variant="selectedTags.includes(tag) ? 'soft' : 'subtle'"
        class="cursor-pointer transition-all duration-200"
        size="sm"
        @click="toggleTag(tag)"
      >
        #{{ tag }}
        <UIcon 
          v-if="selectedTags.includes(tag)"
          name="i-heroicons-x-mark-20-solid" 
          class="ml-1 w-3 h-3" 
        />
      </UBadge>
    </div>
  </div>
</template>


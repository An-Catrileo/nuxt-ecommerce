<script setup lang="ts">
import type { Category } from '../../../server/data/providers'

definePageMeta({
  middleware: 'user',
})

// Verificar autenticación al montar
onMounted(async () => {
  const { isAuthenticated, fetchUser } = useAuth()
  if (!isAuthenticated.value) {
    await fetchUser()
  }
})

const { registerProvider } = useMarketplace()
const { user } = useAuth()
const state = reactive({
  name: '',
  slug: '',
  description: '',
  website: '',
  contactEmail: '',
  location: '',
  categories: [] as string[],
})

const toast = useToast()
const loading = ref(false)

// Cargar categorías desde el endpoint
const { data: categoriesData, pending: categoriesLoading } = await useFetch<{ categories: Category[] }>('/api/categories', {
  default: () => ({ categories: [] }),
})

const categoryOptions = computed(() => {
  if (!categoriesData.value?.categories) return []
  return categoriesData.value.categories.map(cat => ({
    label: cat.name,
    value: cat.id,
  }))
})

async function onSubmit() {
  loading.value = true
  try {
    await registerProvider(state)
    toast.add({ title: 'Registro enviado', description: 'Revisaremos tu perfil y te contactaremos.' })
    navigateTo(`/providers/${state.slug}`)
  } catch (e: any) {
    toast.add({ title: 'Error', description: e?.statusMessage || 'No se pudo registrar' })
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="max-w-3xl mx-auto px-6 py-10">
    <SharedHeaderSection
      title="Ofrecer servicios en el marketplace"
      description="Crea el perfil de tu empresa y publica tus servicios."
    />

    <UForm :state="state" class="mt-6 space-y-4" @submit.prevent="onSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <UFormGroup label="Nombre de la empresa" required>
          <UInput v-model="state.name" placeholder="Mi Empresa S.A." />
        </UFormGroup>
        <UFormGroup label="Slug" required>
          <UInput v-model="state.slug" placeholder="mi-empresa" />
        </UFormGroup>
      </div>

      <UFormGroup label="Descripción" required>
        <UTextarea v-model="state.description" :rows="4" placeholder="¿Qué servicios ofreces y a quiénes?" />
      </UFormGroup>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <UFormGroup label="Website">
          <UInput v-model="state.website" placeholder="https://..." />
        </UFormGroup>
        <UFormGroup label="Email de contacto">
          <UInput v-model="state.contactEmail" type="email" placeholder="contacto@empresa.com" />
        </UFormGroup>
        <UFormGroup label="Ubicación">
          <UInput v-model="state.location" placeholder="Ciudad, País / Remoto" />
        </UFormGroup>
      </div>

      <UFormGroup label="Categorías">
        <USelectMenu
          v-model="state.categories"
          :items="categoryOptions"
          :loading="categoriesLoading"
          multiple
          searchable
          placeholder="Selecciona categorías"
          class="w-full"
          value-attribute="value"
        >
          <template #label>
            <span v-if="state.categories && state.categories.length > 0">
              {{ state.categories.length }} {{ state.categories.length === 1 ? 'categoría seleccionada' : 'categorías seleccionadas' }}
            </span>
            <span v-else class="text-gray-400">Selecciona categorías</span>
          </template>
        </USelectMenu>
        <p v-if="categoriesLoading" class="text-xs text-gray-400 mt-1">
          Cargando categorías...
        </p>
        <p v-else-if="categoryOptions.length === 0" class="text-xs text-red-400 mt-1">
          No se pudieron cargar las categorías. Intenta recargar la página.
        </p>
        <p v-else class="text-xs text-gray-500 mt-1">
          {{ categoryOptions.length }} categorías disponibles
        </p>
      </UFormGroup>

      <UButton 
        type="submit" 
        color="primary" 
        :loading="loading"
        class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 w-full md:w-auto"
        size="xl"
      >
        Enviar registro
      </UButton>
    </UForm>
  </div>
  </template>



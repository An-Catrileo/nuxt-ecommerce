<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Admin · Empresas' })

const { providers, loading, fetchProviders } = useMarketplace()
await fetchProviders()

const editingProvider = ref<any>(null)
const editForm = reactive({
  name: '',
  description: '',
  location: '',
  website: '',
  contactEmail: '',
  categories: [] as string[],
})

async function startEdit(provider: any) {
  editingProvider.value = provider
  editForm.name = provider.name
  editForm.description = provider.description
  editForm.location = provider.location || ''
  editForm.website = provider.website || ''
  editForm.contactEmail = provider.contactEmail || ''
  editForm.categories = provider.categories || []
}

async function saveProvider() {
  const toast = useToast()
  try {
    await $fetch(`/api/admin/providers/${editingProvider.value.slug}`, {
      method: 'PUT',
      body: editForm,
    })
    toast.add({ title: 'Empresa actualizada', color: 'green' })
    editingProvider.value = null
    await fetchProviders()
  } catch (error: any) {
    toast.add({ 
      title: 'Error', 
      description: error.data?.message || 'No se pudo actualizar',
      color: 'red',
    })
  }
}

function cancelEdit() {
  editingProvider.value = null
}
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-white">Empresas</h1>
    </div>

    <div v-if="loading" class="space-y-4">
      <USkeleton class="h-24" v-for="i in 3" :key="i" />
    </div>

    <div v-else class="space-y-4">
      <UCard
        v-for="provider in providers"
        :key="provider.slug"
        class="card-glass"
      >
        <template #header>
          <div class="flex justify-between items-start">
            <div>
              <h3 class="font-semibold text-lg text-white">{{ provider.name }}</h3>
              <p class="text-sm text-gray-400 mt-1">{{ provider.location || 'Remoto' }}</p>
            </div>
            <UButton
              variant="outline"
              size="sm"
              @click="startEdit(provider)"
            >
              Editar
            </UButton>
          </div>
        </template>

        <div v-if="editingProvider?.slug === provider.slug" class="space-y-4">
          <UFormGroup label="Nombre">
            <UInput v-model="editForm.name" />
          </UFormGroup>
          <UFormGroup label="Descripción">
            <UTextarea v-model="editForm.description" :rows="3" />
          </UFormGroup>
          <UFormGroup label="Ubicación">
            <UInput v-model="editForm.location" />
          </UFormGroup>
          <UFormGroup label="Website">
            <UInput v-model="editForm.website" />
          </UFormGroup>
          <UFormGroup label="Email de contacto">
            <UInput v-model="editForm.contactEmail" type="email" />
          </UFormGroup>
          <div class="flex gap-2">
            <UButton @click="saveProvider" color="primary">Guardar</UButton>
            <UButton @click="cancelEdit" variant="outline">Cancelar</UButton>
          </div>
        </div>

        <div v-else>
          <p class="text-gray-300 mb-4">{{ provider.description }}</p>
          <div class="flex flex-wrap gap-2">
            <UBadge
              v-for="cat in provider.categories"
              :key="cat"
              variant="soft"
            >
              {{ cat }}
            </UBadge>
          </div>
          <div class="mt-4 text-sm text-gray-400">
            <p v-if="provider.website">Website: {{ provider.website }}</p>
            <p v-if="provider.contactEmail">Email: {{ provider.contactEmail }}</p>
          </div>
        </div>
      </UCard>
    </div>
  </div>
</template>


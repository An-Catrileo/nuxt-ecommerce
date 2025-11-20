<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: 'admin' })
useSeoMeta({ title: 'Admin · Categorías' })

const { data: categoriesData } = await useFetch<{ categories: any[] }>('/api/categories')
const categories = computed(() => categoriesData.value?.categories || [])

const editingCategory = ref<any>(null)
const editForm = reactive({
  name: '',
  subcategories: [] as string[],
  newSubcategory: '',
})

function startEdit(category: any) {
  editingCategory.value = category
  editForm.name = category.name
  editForm.subcategories = [...category.subcategories]
}

function addSubcategory() {
  if (editForm.newSubcategory.trim()) {
    editForm.subcategories.push(editForm.newSubcategory.trim())
    editForm.newSubcategory = ''
  }
}

function removeSubcategory(index: number) {
  editForm.subcategories.splice(index, 1)
}

async function saveCategory() {
  const toast = useToast()
  try {
    await $fetch(`/api/admin/categories/${editingCategory.value.id}`, {
      method: 'PUT',
      body: {
        name: editForm.name,
        subcategories: editForm.subcategories,
      },
    })
    toast.add({ title: 'Categoría actualizada', color: 'green' })
    editingCategory.value = null
    await refresh()
  } catch (error: any) {
    toast.add({ 
      title: 'Error', 
      description: error.data?.message || 'No se pudo actualizar',
      color: 'red',
    })
  }
}

function cancelEdit() {
  editingCategory.value = null
}
</script>

<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-white">Categorías</h1>
    </div>

    <div class="space-y-4">
      <UCard
        v-for="category in categories"
        :key="category.id"
        class="card-glass"
      >
        <template #header>
          <div class="flex justify-between items-start">
            <h3 class="font-semibold text-lg text-white">{{ category.name }}</h3>
            <UButton
              variant="outline"
              size="sm"
              @click="startEdit(category)"
            >
              Editar
            </UButton>
          </div>
        </template>

        <div v-if="editingCategory?.id === category.id" class="space-y-4">
          <UFormGroup label="Nombre de la categoría">
            <UInput v-model="editForm.name" />
          </UFormGroup>

          <UFormGroup label="Subcategorías">
            <div class="space-y-2">
              <div class="flex gap-2">
                <UInput
                  v-model="editForm.newSubcategory"
                  placeholder="Nueva subcategoría"
                  @keyup.enter="addSubcategory"
                />
                <UButton @click="addSubcategory">Agregar</UButton>
              </div>
              <div class="flex flex-wrap gap-2 mt-2">
                <UBadge
                  v-for="(sub, index) in editForm.subcategories"
                  :key="index"
                  color="blue"
                  variant="soft"
                  class="cursor-pointer"
                  @click="removeSubcategory(index)"
                >
                  {{ sub }}
                  <UIcon name="i-heroicons-x-mark-20-solid" class="ml-1 w-3 h-3" />
                </UBadge>
              </div>
            </div>
          </UFormGroup>

          <div class="flex gap-2">
            <UButton @click="saveCategory" color="primary">Guardar</UButton>
            <UButton @click="cancelEdit" variant="outline">Cancelar</UButton>
          </div>
        </div>

        <div v-else>
          <div class="flex flex-wrap gap-2">
            <UBadge
              v-for="sub in category.subcategories"
              :key="sub"
              variant="soft"
              color="emerald"
            >
              {{ sub }}
            </UBadge>
          </div>
        </div>
      </UCard>
    </div>
  </div>
</template>


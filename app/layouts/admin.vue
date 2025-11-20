<script setup lang="ts">
definePageMeta({
  middleware: 'admin',
})

const { user, logout } = useAuth()

const items = [
  { label: 'Inicio', to: '/admin' },
  { label: 'Empresas', to: '/admin/providers' },
  { label: 'Categorías', to: '/admin/categories' },
  { label: 'Pedidos', to: '/admin/orders' },
  { label: 'Productos', to: '/admin/products' },
  { label: 'Clientes', to: '/admin/customers' },
  { label: 'Marketing', to: '/admin/marketing' },
  { label: 'Descuentos', to: '/admin/discounts' },
  { label: 'Contenido', to: '/admin/content' },
  { label: 'Markets', to: '/admin/markets' },
  { label: 'Informes', to: '/admin/analytics' },
  { label: 'Configuración', to: '/admin/settings' },
]

async function handleLogout() {
  await logout()
  navigateTo('/admin/login')
}
</script>

<template>
  <div class="min-h-screen flex">
    <aside class="w-64 border-r border-slate-800 p-4 hidden md:block">
      <NuxtLink to="/" class="inline-flex items-center mb-6">
        <NuxtImg src="/logo.svg" alt="Logo" width="28" height="28" class="mr-2" />
        <span class="font-semibold">Marketplace</span>
      </NuxtLink>
      <nav class="space-y-1">
        <NuxtLink
          v-for="link in items"
          :key="link.to"
          :to="link.to"
          class="block px-3 py-2 rounded hover:bg-slate-800/60"
          exact-active-class="bg-slate-800"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
      <div class="mt-auto pt-6 border-t border-slate-800">
        <div class="px-3 py-2 text-sm text-gray-400">
          <p class="font-medium text-white">{{ user?.name }}</p>
          <p class="text-xs">{{ user?.email }}</p>
        </div>
        <UButton
          variant="ghost"
          color="neutral"
          class="w-full mt-2 justify-start"
          @click="handleLogout"
        >
          <UIcon name="i-heroicons-arrow-right-on-rectangle-20-solid" class="mr-2" />
          Cerrar sesión
        </UButton>
      </div>
    </aside>
    <main class="flex-1">
      <div class="md:hidden sticky top-0 z-10 border-b border-slate-800 bg-slate-900/70 backdrop-blur p-2">
        <USelectMenu :options="items" option-attribute="label" by="to" :model-value="null" placeholder="Ir a..." @update:model-value="(v:any) => navigateTo(v?.to)" />
      </div>
      <div class="p-6">
        <slot />
      </div>
    </main>
  </div>
</template>



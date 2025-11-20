<script lang="ts" setup>
const { user, isAuthenticated, logout } = useAuth()
const toast = useToast()

const isCategoryMenuOpen = ref(false)

function closeCategoryMenu() {
  isCategoryMenuOpen.value = false
}

const links = [
  {
    label: 'Buscar servicios',
    to: '/services',
    onSelect: closeCategoryMenu,
  },
  {
    label: 'Empresas',
    to: '/providers',
    onSelect: closeCategoryMenu,
  },
  {
    label: 'Ofrecer servicios',
    to: isAuthenticated ? '/providers/register' : '/login',
    onSelect: closeCategoryMenu,
  },
]

if (user.value?.role === 'admin') {
  links.push({
    label: 'Admin',
    to: '/admin',
    onSelect: closeCategoryMenu,
  })
}

async function handleLogout() {
  await logout()
  toast.add({ title: 'Sesión cerrada', color: 'blue' })
  navigateTo('/')
}
</script>

<template>
  <header
    class="flex justify-center w-full py-2 lg:py-5 border-b border-slate-700/50 bg-slate-900/30 backdrop-blur-md"
  >
    <div
      class="flex flex-wrap lg:flex-nowrap items-center justify-between flex-row h-full w-full py-2 lg:py-0 max-w-7xl px-6"
    >
      <div class="flex items-center flex-1 gap-1.5">
        <UButton
          color="neutral"
          variant="ghost"
          aria-label="Abrir menú de categorías"
          class="lg:hidden mr-2"
          icon="i-heroicons-bars-3-20-solid"
          @click="isCategoryMenuOpen = true"
        />
        <NuxtLink
          to="/"
          aria-label="Inicio"
          class="inline-block focus-visible:outline focus-visible:outline-offset focus-visible:rounded-sm shrink-0 lg:w-52"
        >
          <picture>
            <source
              srcset="/logo-nuxt-commerce.svg"
              media="(min-width: 768px)"
            >
            <NuxtImg
              src="/logo.svg"
              alt="Nuxt Commerce Logo"
              class="w-8 h-8 md:h-6 md:w-[176px] lg:w-[13.5rem] lg:h-[1.75rem]"
            />
          </picture>
        </NuxtLink>
      </div>

      <USlideover
        v-model:open="isCategoryMenuOpen"
        side="left"
        title="Navegación"
        description="Explora nuestras categorías"
        close-icon="i-heroicons-x-mark-20-solid"
      >
        <template #body>
          <div class="text-left h-full flex flex-col">
            <div class="block justify-between items-end">
              <UNavigationMenu
                orientation="vertical"
                :items="links"
              />
            </div>
          </div>
        </template>
      </USlideover>

      <UNavigationMenu
        :items="links"
        class="hidden lg:flex w-fit text-white"
      />

      <div class="flex items-center relative flex-1 gap-1.5 justify-end">
        <div v-if="isAuthenticated" class="flex items-center gap-3">
          <div class="text-right hidden sm:block">
            <p class="text-sm text-white font-medium">{{ user?.name }}</p>
            <p class="text-xs text-gray-400">{{ user?.email }}</p>
          </div>
          <UButton
            variant="ghost"
            color="neutral"
            size="sm"
            @click="handleLogout"
          >
            <UIcon name="i-heroicons-arrow-right-on-rectangle-20-solid" class="mr-1" />
            Salir
          </UButton>
        </div>
        <div v-else class="flex items-center gap-2">
          <UButton
            to="/login"
            variant="outline"
            size="sm"
            class="border-blue-400/50 text-blue-300 hover:bg-blue-500/10"
          >
            Iniciar sesión
          </UButton>
          <UButton
            to="/register"
            size="sm"
            class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white"
          >
            Registrarse
          </UButton>
        </div>
      </div>
    </div>
  </header>
</template>

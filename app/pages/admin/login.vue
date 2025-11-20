<script setup lang="ts">
const { login, loading } = useAuth()
const toast = useToast()

const email = ref('')
const password = ref('')
const error = ref('')

async function handleLogin() {
  error.value = ''
  try {
    const user = await login(email.value, password.value)
    
    if (user.role !== 'admin') {
      error.value = 'No tienes permisos de administrador'
      return
    }

    toast.add({ 
      title: '¡Bienvenido Admin!', 
      description: 'Has iniciado sesión correctamente',
      color: 'green',
    })
    navigateTo('/admin')
  } catch (e: any) {
    error.value = e.message || 'Error al iniciar sesión'
    toast.add({ 
      title: 'Error', 
      description: error.value,
      color: 'red',
    })
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-4">
    <div class="max-w-md w-full">
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold mb-2">
          <span class="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
            Admin Login
          </span>
        </h1>
        <p class="text-gray-400">
          Acceso exclusivo para administradores
        </p>
      </div>

      <UCard class="card-glass">
        <UForm @submit.prevent="handleLogin" class="space-y-4">
          <UFormGroup label="Email" required>
            <UInput
              v-model="email"
              type="email"
              placeholder="admin@marketplace.com"
              size="lg"
              autocomplete="email"
            />
          </UFormGroup>

          <UFormGroup label="Contraseña" required>
            <UInput
              v-model="password"
              type="password"
              placeholder="••••••••"
              size="lg"
              autocomplete="current-password"
            />
          </UFormGroup>

          <div v-if="error" class="p-3 bg-red-500/10 border border-red-500/50 rounded text-red-400 text-sm">
            {{ error }}
          </div>

          <UButton
            type="submit"
            :loading="loading"
            class="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            size="lg"
          >
            Iniciar Sesión Admin
          </UButton>

          <div class="text-center text-sm text-gray-400">
            <NuxtLink to="/" class="text-blue-400 hover:text-blue-300">
              Volver al inicio
            </NuxtLink>
          </div>
        </UForm>
      </UCard>
    </div>
  </div>
</template>


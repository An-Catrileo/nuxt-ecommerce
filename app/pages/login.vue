<script setup lang="ts">
const { login, loading } = useAuth()
const toast = useToast()

const email = ref('')
const password = ref('')
const error = ref('')

async function handleLogin() {
  error.value = ''
  try {
    const loggedUser = await login(email.value, password.value)
    
    if (!loggedUser) {
      throw new Error('No se pudo iniciar sesión')
    }

    toast.add({ 
      title: '¡Bienvenido!', 
      description: 'Has iniciado sesión correctamente',
      color: 'green',
    })
    
    // Esperar a que el estado se actualice completamente
    await nextTick()
    await new Promise(resolve => setTimeout(resolve, 100))
    
    // Redirigir según el rol o a la página de registro de proveedores
    if (loggedUser.role === 'admin') {
      await navigateTo('/admin')
    } else {
      await navigateTo('/providers/register')
    }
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
            Iniciar Sesión
          </span>
        </h1>
        <p class="text-gray-400">
          Accede a tu cuenta para ofrecer servicios
        </p>
      </div>

      <UCard class="card-glass">
        <form @submit.prevent="handleLogin" class="space-y-4">
          <UFormGroup label="Email" required>
            <UInput
              v-model="email"
              type="email"
              placeholder="tu@email.com"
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
            <p class="font-semibold mb-1">Error de autenticación</p>
            <p>{{ error }}</p>
            <p class="text-xs mt-2 text-gray-400">
              Credenciales de prueba:<br>
              Admin: admin@marketplace.com / admin123<br>
              Usuario: user@example.com / user123
            </p>
          </div>

          <UButton
            type="submit"
            :loading="loading"
            class="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            size="lg"
          >
            Iniciar Sesión
          </UButton>

          <div class="text-center text-sm text-gray-400">
            ¿No tienes cuenta?
            <NuxtLink to="/register" class="text-blue-400 hover:text-blue-300">
              Regístrate aquí
            </NuxtLink>
          </div>
        </form>
      </UCard>
    </div>
  </div>
</template>


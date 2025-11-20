<script setup lang="ts">
const { register, loading } = useAuth()
const toast = useToast()

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')

async function handleRegister() {
  error.value = ''
  
  // Validaciones del cliente
  if (!name.value.trim()) {
    error.value = 'El nombre es requerido'
    return
  }

  if (!email.value.trim()) {
    error.value = 'El email es requerido'
    return
  }

  if (!password.value) {
    error.value = 'La contraseña es requerida'
    return
  }

  if (password.value !== confirmPassword.value) {
    error.value = 'Las contraseñas no coinciden'
    return
  }

  if (password.value.length < 6) {
    error.value = 'La contraseña debe tener al menos 6 caracteres'
    return
  }

  try {
    const registeredUser = await register(email.value.trim(), password.value, name.value.trim())
    
    if (!registeredUser) {
      throw new Error('No se pudo completar el registro')
    }

    toast.add({ 
      title: '¡Registro exitoso!', 
      description: 'Tu cuenta ha sido creada correctamente',
      color: 'green',
    })
    
    // Esperar a que el estado se actualice
    await nextTick()
    await new Promise(resolve => setTimeout(resolve, 100))
    
    // Redirigir a la página de registro de proveedores
    await navigateTo('/providers/register')
  } catch (e: any) {
    error.value = e.message || 'Error al registrarse'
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
            Crear Cuenta
          </span>
        </h1>
        <p class="text-gray-400">
          Regístrate para comenzar a ofrecer servicios
        </p>
      </div>

      <UCard class="card-glass">
        <form @submit.prevent="handleRegister" class="space-y-4">
          <UFormGroup label="Nombre completo" required>
            <UInput
              v-model="name"
              placeholder="Tu nombre"
              size="lg"
              autocomplete="name"
            />
          </UFormGroup>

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
              autocomplete="new-password"
            />
          </UFormGroup>

          <UFormGroup label="Confirmar contraseña" required>
            <UInput
              v-model="confirmPassword"
              type="password"
              placeholder="••••••••"
              size="lg"
              autocomplete="new-password"
            />
          </UFormGroup>

          <div v-if="error" class="p-3 bg-red-500/10 border border-red-500/50 rounded text-red-400 text-sm">
            <p class="font-semibold mb-1">Error de registro</p>
            <p>{{ error }}</p>
          </div>

          <UButton
            type="submit"
            :loading="loading"
            class="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            size="lg"
          >
            Registrarse
          </UButton>

          <div class="text-center text-sm text-gray-400">
            ¿Ya tienes cuenta?
            <NuxtLink to="/login" class="text-blue-400 hover:text-blue-300">
              Inicia sesión aquí
            </NuxtLink>
          </div>
        </form>
      </UCard>
    </div>
  </div>
</template>


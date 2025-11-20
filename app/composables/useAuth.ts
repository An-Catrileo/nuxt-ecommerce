export interface AuthUser {
  id: string
  email: string
  name: string
  role: 'user' | 'admin'
  providerSlug?: string
}

export const useAuth = () => {
  const user = useState<AuthUser | null>('auth:user', () => null)
  const loading = useState<boolean>('auth:loading', () => false)

  async function fetchUser() {
    loading.value = true
    try {
      const data = await $fetch<{ user: AuthUser }>('/api/auth/me')
      user.value = data.user
      return data.user
    } catch (error) {
      user.value = null
      return null
    } finally {
      loading.value = false
    }
  }

  async function login(email: string, password: string) {
    loading.value = true
    try {
      const data = await $fetch<{ success: boolean, user: AuthUser }>('/api/auth/login', {
        method: 'POST',
        body: { email, password },
      })
      if (data.user) {
        user.value = data.user
        // Forzar actualización del estado
        await nextTick()
        return data.user
      } else {
        throw new Error('No se recibió información del usuario')
      }
    } catch (error: any) {
      // Mejor manejo de errores
      let errorMessage = 'Error al iniciar sesión'
      
      if (error.status === 401 || error.statusCode === 401) {
        errorMessage = error.data?.statusMessage || 'Credenciales inválidas. Verifica tu email y contraseña.'
      } else if (error.status === 400 || error.statusCode === 400) {
        errorMessage = error.data?.statusMessage || 'Datos incompletos'
      } else if (error.data?.statusMessage) {
        errorMessage = error.data.statusMessage
      } else if (error.data?.message) {
        errorMessage = error.data.message
      } else if (error.message) {
        errorMessage = error.message
      }
      
      throw new Error(errorMessage)
    } finally {
      loading.value = false
    }
  }

  async function register(email: string, password: string, name: string) {
    loading.value = true
    try {
      const data = await $fetch<{ success: boolean, user: AuthUser }>('/api/auth/register', {
        method: 'POST',
        body: { email, password, name },
      })
      if (data.user) {
        user.value = data.user
        await nextTick()
        return data.user
      } else {
        throw new Error('No se recibió información del usuario')
      }
    } catch (error: any) {
      // Mejor manejo de errores
      let errorMessage = 'Error al registrarse'
      
      if (error.status === 400 || error.statusCode === 400) {
        errorMessage = error.data?.statusMessage || 'Datos inválidos. Verifica la información.'
      } else if (error.data?.statusMessage) {
        errorMessage = error.data.statusMessage
      } else if (error.data?.message) {
        errorMessage = error.data.message
      } else if (error.message) {
        errorMessage = error.message
      }
      
      throw new Error(errorMessage)
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    loading.value = true
    try {
      await $fetch('/api/auth/logout', { method: 'POST' })
      user.value = null
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    } finally {
      loading.value = false
    }
  }

  const isAuthenticated = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  return {
    user: readonly(user),
    loading: readonly(loading),
    isAuthenticated,
    isAdmin,
    fetchUser,
    login,
    register,
    logout,
  }
}


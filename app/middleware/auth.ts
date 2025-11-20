export default defineNuxtRouteMiddleware((to, from) => {
  const { isAuthenticated, fetchUser } = useAuth()
  
  // Intentar cargar el usuario si no está cargado
  if (!isAuthenticated.value) {
    fetchUser()
  }
})


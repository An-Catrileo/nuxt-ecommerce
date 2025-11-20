export default defineNuxtRouteMiddleware(async (to, from) => {
  const { isAdmin, fetchUser } = useAuth()
  
  // Cargar usuario si no está cargado
  const user = await fetchUser()
  
  if (!user || !isAdmin.value) {
    return navigateTo('/admin/login')
  }
})


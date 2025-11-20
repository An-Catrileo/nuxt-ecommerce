export default defineNuxtRouteMiddleware(async (to, from) => {
  const { isAuthenticated, fetchUser, user } = useAuth()
  
  // Si ya tenemos el usuario en el estado, verificar directamente
  if (user.value && isAuthenticated.value) {
    return
  }
  
  // Si no, intentar cargar desde el servidor
  const fetchedUser = await fetchUser()
  
  if (!fetchedUser || !isAuthenticated.value) {
    return navigateTo('/login')
  }
})


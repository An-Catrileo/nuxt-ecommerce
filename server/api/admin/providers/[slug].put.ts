import { providers } from '../../../data/providers'
import { findUserById } from '../../../data/users'

export default defineEventHandler(async (event) => {
  // Verificar autenticación admin
  const token = getCookie(event, 'auth-token')
  if (!token) {
    throw createError({ statusCode: 401, statusMessage: 'No autenticado' })
  }

  const session = JSON.parse(token)
  const user = findUserById(session.userId)
  if (!user || user.role !== 'admin') {
    throw createError({ statusCode: 403, statusMessage: 'No autorizado' })
  }

  const slug = getRouterParam(event, 'slug')
  const body = await readBody(event)

  const providerIndex = providers.findIndex(p => p.slug === slug)
  if (providerIndex === -1) {
    throw createError({ statusCode: 404, statusMessage: 'Proveedor no encontrado' })
  }

  // Actualizar proveedor
  providers[providerIndex] = {
    ...providers[providerIndex],
    ...body,
  }

  return { success: true, provider: providers[providerIndex] }
})


import { categories } from '../../../data/providers'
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

  const id = getRouterParam(event, 'id')
  const body = await readBody(event)

  const categoryIndex = categories.findIndex(c => c.id === id)
  if (categoryIndex === -1) {
    throw createError({ statusCode: 404, statusMessage: 'Categoría no encontrada' })
  }

  // Actualizar categoría
  categories[categoryIndex] = {
    ...categories[categoryIndex],
    ...body,
  }

  return { success: true, category: categories[categoryIndex] }
})


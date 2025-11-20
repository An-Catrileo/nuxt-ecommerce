import { findUserById } from '../../data/users'

export default defineEventHandler((event) => {
  const token = getCookie(event, 'auth-token')
  
  if (!token) {
    throw createError({
      statusCode: 401,
      statusMessage: 'No autenticado',
    })
  }

  try {
    const session = JSON.parse(token)
    const user = findUserById(session.userId)

    if (!user) {
      throw createError({
        statusCode: 401,
        statusMessage: 'Usuario no encontrado',
      })
    }

    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        providerSlug: user.providerSlug,
      },
    }
  } catch (error) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Sesión inválida',
    })
  }
})


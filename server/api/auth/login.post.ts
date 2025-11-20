import { findUserByEmail } from '../../data/users'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, password } = body

  if (!email || !password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email y contraseña son requeridos',
    })
  }

  // Normalizar email (lowercase, trim)
  const normalizedEmail = email.toLowerCase().trim()
  const user = findUserByEmail(normalizedEmail)

  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Usuario no encontrado',
    })
  }

  if (user.password !== password) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Contraseña incorrecta',
    })
  }

  // Crear sesión (en producción usar JWT o sesiones seguras)
  const session = {
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  }

  // Guardar en cookie
  setCookie(event, 'auth-token', JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7, // 7 días
  })

  return {
    success: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      providerSlug: user.providerSlug,
    },
  }
})


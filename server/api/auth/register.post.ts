import { users, type User } from '../../data/users'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, password, name } = body

  if (!email || !password || !name) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email, contraseña y nombre son requeridos',
    })
  }

  // Normalizar email
  const normalizedEmail = email.toLowerCase().trim()

  // Validar formato de email básico
  if (!normalizedEmail.includes('@') || !normalizedEmail.includes('.')) {
    throw createError({
      statusCode: 400,
      statusMessage: 'El formato del email no es válido',
    })
  }

  // Validar longitud de contraseña
  if (password.length < 6) {
    throw createError({
      statusCode: 400,
      statusMessage: 'La contraseña debe tener al menos 6 caracteres',
    })
  }

  // Verificar si el usuario ya existe
  const existingUser = users.find(u => u.email.toLowerCase() === normalizedEmail)
  if (existingUser) {
    throw createError({
      statusCode: 400,
      statusMessage: 'El email ya está registrado',
    })
  }

  // Crear nuevo usuario
  const newUser: User = {
    id: String(users.length + 1),
    email: normalizedEmail,
    name: name.trim(),
    password, // En producción: hash
    role: 'user',
    createdAt: new Date(),
  }

  users.push(newUser)

  // Crear sesión
  const session = {
    userId: newUser.id,
    email: newUser.email,
    name: newUser.name,
    role: newUser.role,
  }

  setCookie(event, 'auth-token', JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7, // 7 días
  })

  return {
    success: true,
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
    },
  }
})


export interface User {
  id: string
  email: string
  name: string
  password: string // En producción usar hash
  role: 'user' | 'admin'
  createdAt: Date
  providerSlug?: string // Si es proveedor, su slug
}

export interface AdminUser {
  id: string
  email: string
  name: string
  password: string
  role: 'admin'
  createdAt: Date
}

// Usuarios de ejemplo (en producción esto estaría en una base de datos)
export const users: User[] = [
  {
    id: '1',
    email: 'admin@marketplace.com',
    name: 'Administrador',
    password: 'admin123', // En producción: hash
    role: 'admin',
    createdAt: new Date(),
  },
  {
    id: '2',
    email: 'user@example.com',
    name: 'Usuario Ejemplo',
    password: 'user123', // En producción: hash
    role: 'user',
    createdAt: new Date(),
  },
]

// Helper para encontrar usuario por email
export function findUserByEmail(email: string): User | undefined {
  return users.find(u => u.email === email)
}

// Helper para encontrar usuario por ID
export function findUserById(id: string): User | undefined {
  return users.find(u => u.id === id)
}


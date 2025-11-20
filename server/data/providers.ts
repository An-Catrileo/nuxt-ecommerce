export interface Category {
  id: string
  name: string
  subcategories: string[]
}

export const categories: Category[] = [
  {
    id: 'hogar',
    name: 'Servicios para el Hogar',
    subcategories: [
      'Electricidad',
      'Gasfitería',
      'Carpintería',
      'Pintura',
      'Aseo y Limpieza',
      'Alfombras y Pisos',
      'Mudanzas',
      'Cerrajería',
      'Reparaciones Generales',
    ],
  },
  {
    id: 'construccion',
    name: 'Construcción y Obras',
    subcategories: [
      'Maestro Constructor',
      'Albañilería',
      'Obras Menores',
      'Techumbres',
      'Instalaciones Sanitarias',
      'Montaje Industrial',
      'Excavaciones',
      'Remodelaciones',
    ],
  },
  {
    id: 'automotriz',
    name: 'Servicios Automotrices',
    subcategories: [
      'Mecánica General',
      'Electricidad Automotriz',
      'Alineación y Balanceo',
      'Lavado y Detailing',
      'Cerrajería Automotriz',
      'Instalación de Accesorios',
    ],
  },
  {
    id: 'tecnologia',
    name: 'Tecnología y Computación',
    subcategories: [
      'Reparación de Computadores',
      'Reparación de Celulares',
      'Redes e Internet',
      'Soporte Técnico',
      'Desarrollo Web',
      'Ciberseguridad',
      'Instalación de Sistemas',
    ],
  },
  {
    id: 'belleza',
    name: 'Belleza y Bienestar',
    subcategories: [
      'Peluquería',
      'Manicure / Pedicure',
      'Depilación',
      'Masajes',
      'Tratamientos Faciales',
      'Maquillaje Profesional',
    ],
  },
  {
    id: 'educacion',
    name: 'Clases y Educación',
    subcategories: [
      'Clases Particulares',
      'Tutorías Escolares',
      'Idiomas',
      'Música',
      'Preparación PSU/PAES',
      'Capacitaciones',
      'Habilidades Digitales',
    ],
  },
  {
    id: 'eventos',
    name: 'Eventos y Entretenimiento',
    subcategories: [
      'Animación',
      'DJ',
      'Fotografía',
      'Banquetería',
      'Arriendo de Equipos',
      'Decoración de Eventos',
      'Producción Audiovisual',
    ],
  },
  {
    id: 'salud',
    name: 'Salud y Servicios Profesionales',
    subcategories: [
      'Kinesiología',
      'Nutrición',
      'Enfermería',
      'Psicología',
      'Fonoaudiología',
      'Terapias Alternativas',
    ],
  },
  {
    id: 'turismo',
    name: 'Turismo y Outdoor',
    subcategories: [
      'Tours Guiados',
      'Transporte Turístico',
      'Arriendo de Equipos Outdoor',
      'Guías Locales',
      'Camping / Aventura',
    ],
  },
  {
    id: 'otros',
    name: 'Otros Servicios',
    subcategories: [
      'Costurería',
      'Asesorías',
      'Trámites',
      'Redacción y Diseño',
      'Servicios Freelance',
      'Gestión y Consultoría',
    ],
  },
]

export type ServiceCategory = Category['id']
export type ServiceSubcategory = string

export interface ServiceOffering {
  id: string
  providerSlug: string
  title: string
  description: string
  category: ServiceCategory
  subcategory?: ServiceSubcategory
  tags: string[]
  pricingModel: 'por_hora' | 'por_proyecto' | 'suscripción'
  priceHint?: string
}

export interface Provider {
  slug: string
  name: string
  logo?: string
  banner?: string
  description: string
  location?: string
  rating?: number
  categories: ServiceCategory[]
  subcategories?: ServiceSubcategory[]
  website?: string
  contactEmail?: string
}

export const providers: Provider[] = [
  {
    slug: 'acme-digital',
    name: 'ACME Digital',
    description: 'Agencia full-stack especializada en e-commerce, performance y UX.',
    location: 'CDMX, MX',
    rating: 4.8,
    categories: ['tecnologia'],
    subcategories: ['Desarrollo Web', 'Soporte Técnico'],
    website: 'https://example.com',
    contactEmail: 'contacto@acme.example',
    logo: '/logo.svg',
    banner: '/og-image.png',
  },
  {
    slug: 'andromeda-consulting',
    name: 'Andrómeda Consulting',
    description: 'Consultoría estratégica y analítica para escalar tu negocio digital.',
    location: 'Remoto',
    rating: 4.6,
    categories: ['otros'],
    subcategories: ['Asesorías', 'Gestión y Consultoría'],
    contactEmail: 'hola@andromeda.example',
  },
]

export const services: ServiceOffering[] = [
  {
    id: 'srv-web-dev',
    providerSlug: 'acme-digital',
    title: 'Desarrollo Web Profesional',
    description: 'Desarrollo de sitios web modernos, responsivos y optimizados para SEO.',
    category: 'tecnologia',
    subcategory: 'Desarrollo Web',
    tags: ['web', 'responsive', 'seo'],
    pricingModel: 'por_proyecto',
    priceHint: 'Desde 1,500 USD',
  },
  {
    id: 'srv-soporte-tec',
    providerSlug: 'acme-digital',
    title: 'Soporte Técnico IT',
    description: 'Soporte técnico especializado en sistemas, redes y equipos informáticos.',
    category: 'tecnologia',
    subcategory: 'Soporte Técnico',
    tags: ['soporte', 'it', 'redes'],
    pricingModel: 'por_hora',
    priceHint: '50–80 USD/h',
  },
  {
    id: 'srv-asesoria',
    providerSlug: 'andromeda-consulting',
    title: 'Asesoría Empresarial',
    description: 'Consultoría estratégica para optimizar procesos y mejorar resultados.',
    category: 'otros',
    subcategory: 'Asesorías',
    tags: ['consultoría', 'estrategia', 'negocios'],
    pricingModel: 'por_proyecto',
    priceHint: 'Desde 4,000 USD',
  },
]



import { services, providers, categories, type ServiceCategory, type ServiceSubcategory } from '../../data/providers'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const searchQuery = (query.q as string) || ''
  const category = (query.category as ServiceCategory | undefined)
  const subcategory = (query.subcategory as ServiceSubcategory | undefined)
  const tags = query.tags ? (Array.isArray(query.tags) ? query.tags : [query.tags]) as string[] : []

  let filtered = services

  // Filtrar por texto de búsqueda
  if (searchQuery) {
    const lowerQuery = searchQuery.toLowerCase()
    filtered = filtered.filter(s =>
      s.title.toLowerCase().includes(lowerQuery) ||
      s.description.toLowerCase().includes(lowerQuery) ||
      s.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
      (s.subcategory && s.subcategory.toLowerCase().includes(lowerQuery))
    )
  }

  // Filtrar por categoría
  if (category) {
    filtered = filtered.filter(s => s.category === category)
  }

  // Filtrar por subcategoría
  if (subcategory) {
    filtered = filtered.filter(s => s.subcategory === subcategory)
  }

  // Filtrar por tags
  if (tags.length > 0) {
    filtered = filtered.filter(s =>
      tags.some(tag => s.tags.some(st => st.toLowerCase().includes(tag.toLowerCase())))
    )
  }

  // Enriquecer con información del proveedor
  const enriched = filtered.map(service => {
    const provider = providers.find(p => p.slug === service.providerSlug)
    return {
      ...service,
      provider: provider ? {
        name: provider.name,
        slug: provider.slug,
        logo: provider.logo,
        location: provider.location,
        rating: provider.rating,
      } : null,
    }
  })

  return {
    services: enriched,
    total: enriched.length,
    categories,
  }
})


import { providers, services } from '../../data/providers'

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')
  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: 'slug is required' })
  }
  const provider = providers.find(p => p.slug === slug)
  if (!provider) {
    throw createError({ statusCode: 404, statusMessage: 'provider not found' })
  }
  const offerings = services.filter(s => s.providerSlug === slug)
  return { provider, services: offerings }
})



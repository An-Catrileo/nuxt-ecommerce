import { providers, type Provider } from '../../data/providers'

export default defineEventHandler(async (event) => {
  const body = await readBody<Partial<Provider>>(event)
  if (!body?.name || !body?.slug || !body?.description) {
    throw createError({ statusCode: 400, statusMessage: 'name, slug and description are required' })
  }
  if (providers.some(p => p.slug === body.slug)) {
    throw createError({ statusCode: 409, statusMessage: 'slug already exists' })
  }
  const created: Provider = {
    slug: body.slug,
    name: body.name,
    description: body.description,
    categories: body.categories ?? [],
    contactEmail: body.contactEmail,
    location: body.location,
    website: body.website,
    logo: body.logo,
    banner: body.banner,
    rating: 0,
  }
  providers.push(created)
  return { ok: true, provider: created }
})



import { providers, services } from '../../data/providers'

export default defineEventHandler(() => {
  const items = providers.map((p) => {
    const serviceCount = services.filter(s => s.providerSlug === p.slug).length
    return { ...p, serviceCount }
  })
  return { items }
})



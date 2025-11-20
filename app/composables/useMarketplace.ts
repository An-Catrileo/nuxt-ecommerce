import type { Provider, ServiceOffering } from '../../server/data/providers'

export const useMarketplace = () => {
  const providersState = useState<Provider[]>('mkp:providers', () => [])
  const loading = useState<boolean>('mkp:loading', () => false)

  async function fetchProviders() {
    loading.value = true
    try {
      const res = await $fetch<{ items: Provider[] }>('/api/providers')
      providersState.value = res.items
      return providersState.value
    } finally {
      loading.value = false
    }
  }

  async function fetchProvider(slug: string) {
    const res = await $fetch<{ provider: Provider, services: ServiceOffering[] }>(`/api/providers/${slug}`)
    return res
  }

  async function registerProvider(payload: Partial<Provider>) {
    const res = await $fetch<{ ok: boolean, provider: Provider }>('/api/providers/register', {
      method: 'POST',
      body: payload,
    })
    return res.provider
  }

  return {
    providers: providersState,
    loading,
    fetchProviders,
    fetchProvider,
    registerProvider,
  }
}



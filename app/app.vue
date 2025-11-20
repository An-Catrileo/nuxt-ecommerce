<script setup lang="ts">
const { getCart, isCartOpen } = useShopifyCart()
const { fetchUser } = useAuth()

await getCart()
await fetchUser()

useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - Nuxt Commerce` : 'Nuxt Commerce'
  },
})
</script>

<template>
  <UApp>
    <Body class="bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900" />
    <main id="main" class="relative">
      <LayoutNavbarTop class="mb-5" />

      <USlideover
        v-model:open="isCartOpen"
        title="Order Summary"
        description="Review items in your cart"
        close-icon="i-heroicons-x-mark-20-solid"
      >
        <template #body>
          <LazyCartOrderSummary />
        </template>
      </USlideover>

      <NuxtPage />

      <LayoutCookieConsent />
      <LazyLayoutTheFooter class="mt-5" />
    </main>
  </UApp>
</template>

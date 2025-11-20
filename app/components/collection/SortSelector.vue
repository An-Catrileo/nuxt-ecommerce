<script lang="ts" setup>
defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
})

const router = useRouter()
const route = useRoute()

const options = [
  {
    label: 'Relevancia',
    value: ShopifyCollectionSortKeys.RELEVANCE,
  },
  {
    label: 'Título',
    value: ShopifyCollectionSortKeys.TITLE,
  },
  {
    label: 'Precio',
    value: ShopifyCollectionSortKeys.PRICE,
  },
  {
    label: 'Más vendidos',
    value: ShopifyCollectionSortKeys.BEST_SELLING,
  },
  {
    label: 'Más reciente',
    value: ShopifyCollectionSortKeys.CREATED,
  },
]

const selected = ref(
  route.query.sortKey
    ? options.find(option => option.value === route.query.sortKey)?.value
    : options[0]?.value,
)

watch(selected, (newSortKey) => {
  if (!newSortKey) return
  router.replace({ query: { sortKey: newSortKey } })
})
</script>

<template>
  <USelect
    v-model="selected"
    value-key="value"
    :items="options"
    trailing-icon="i-heroicons-chevron-down-20-solid"
    selected-icon="i-heroicons-check-20-solid"
    :disabled="disabled"
    class="w-44"
    aria-label="Selecciona cómo ordenar los productos"
  />
</template>

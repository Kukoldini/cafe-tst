import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { MenuData, MenuItem } from '@/types/menu'
import { fetchMenuData } from '@/mocks/menu'
import { useDebounce } from '@/composables/useDebounce'

export interface MenuState {
  data: MenuData | null
  loading: boolean
  error: string | null
  selectedCategoryId: number | null
  searchQuery: string
  sortBy: 'default' | 'price-asc' | 'price-desc'
  availableOnly: boolean
}

export const useMenuStore = defineStore('menu', () => {
  const data = ref<MenuData | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const selectedCategoryId = ref<number | null>(null)
  const searchQueryRaw = ref('')
  const searchQuery = useDebounce(() => searchQueryRaw.value, 300)
  const sortBy = ref<'default' | 'price-asc' | 'price-desc'>('default')
  const availableOnly = ref(false)

  const restaurant = computed(() => data.value?.restaurant)

  const categories = computed(
    () => data.value?.categories.sort((a, b) => a.sortOrder - b.sortOrder) || []
  )

  const filteredItems = computed(() => {
    if (!data.value) return []

    let items = [...data.value.items]

    if (selectedCategoryId.value !== null) {
      items = items.filter(item => item.categoryId === selectedCategoryId.value)
    }

    if (availableOnly.value) {
      items = items.filter(item => item.available)
    }

    if (searchQuery.value.trim()) {
      const query = searchQuery.value.toLowerCase().trim()
      items = items.filter(
        item =>
          item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query)
      )
    }

    if (sortBy.value === 'price-asc') {
      items.sort((a, b) => a.price - b.price)
    } else if (sortBy.value === 'price-desc') {
      items.sort((a, b) => b.price - a.price)
    }

    return items
  })

  const itemsByCategory = computed(() => {
    if (!data.value) return new Map<number, MenuItem[]>()

    const map = new Map<number, MenuItem[]>()
    for (const category of data.value.categories) {
      const items = data.value.items.filter(item => item.categoryId === category.id)
      map.set(category.id, items)
    }
    return map
  })

  const getItemById = computed(() => {
    return (id: number) => data.value?.items.find(item => item.id === id)
  })

  async function loadMenu(slug: string) {
    loading.value = true
    error.value = null

    try {
      const menuData = await fetchMenuData(slug)
      data.value = menuData

      if (menuData.categories.length > 0) {
        selectedCategoryId.value = menuData.categories[0].id
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to load menu'
      data.value = null
    } finally {
      loading.value = false
    }
  }

  function setSelectedCategory(categoryId: number | null) {
    selectedCategoryId.value = categoryId
  }

  function setSearchQuery(query: string) {
    searchQueryRaw.value = query
  }

  function setSortBy(sortType: 'default' | 'price-asc' | 'price-desc') {
    sortBy.value = sortType
  }

  function toggleAvailableOnly() {
    availableOnly.value = !availableOnly.value
  }

  function resetFilters() {
    searchQueryRaw.value = ''
    sortBy.value = 'default'
    availableOnly.value = false
  }

  function clearMenu() {
    data.value = null
    selectedCategoryId.value = null
    resetFilters()
  }

  return {
    data,
    loading,
    error,
    selectedCategoryId,
    searchQuery,
    sortBy,
    availableOnly,
    restaurant,
    categories,
    filteredItems,
    itemsByCategory,
    getItemById,
    loadMenu,
    setSelectedCategory,
    setSearchQuery,
    setSortBy,
    toggleAvailableOnly,
    resetFilters,
    clearMenu
  }
})

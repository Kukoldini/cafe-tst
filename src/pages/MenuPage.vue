<script setup lang="ts">
import { computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMenuStore } from '@/stores/menuStore'
import { useCartStore } from '@/stores/cartStore'
import CategoryTabs from '@/components/Category/CategoryTabs.vue'
import MenuItemsList from '@/components/Menu/MenuItemsList.vue'
import MenuFilters from '@/components/Menu/MenuFilters.vue'
import ItemDetailsModal from '@/components/Menu/ItemDetailsModal.vue'
import UISkeleton from '@/components/UI/UISkeleton.vue'
import UIEmptyState from '@/components/UI/UIEmptyState.vue'
import UIButton from '@/components/UI/UIButton.vue'

const route = useRoute()
const router = useRouter()
const menuStore = useMenuStore()
const cartStore = useCartStore()

const slug = computed(() => route.params.slug as string)
const itemId = computed(() => route.params.itemId as string | undefined)

const loading = computed(() => menuStore.loading)
const error = computed(() => menuStore.error)
const restaurant = computed(() => menuStore.restaurant)
const categories = computed(() => menuStore.categories)
const filteredItems = computed(() => menuStore.filteredItems)
const selectedCategoryId = computed(() => menuStore.selectedCategoryId)
const searchQuery = computed({
  get: () => menuStore.searchQuery,
  set: value => menuStore.setSearchQuery(value)
})
const sortBy = computed({
  get: () => menuStore.sortBy,
  set: value => menuStore.setSortBy(value)
})
const availableOnly = computed({
  get: () => menuStore.availableOnly,
  set: value => {
    if (value !== menuStore.availableOnly) {
      menuStore.toggleAvailableOnly()
    }
  }
})

const selectedItem = computed<import('@/types/menu').MenuItem | null>(() => {
  if (!itemId.value) return null
  const id = parseInt(itemId.value, 10)
  return menuStore.getItemById(id) || null
})
const isModalOpen = computed(() => !!itemId.value)

watch(
  () => slug.value,
  newSlug => {
    menuStore.loadMenu(newSlug)
  },
  { immediate: true }
)

watch(selectedCategoryId, newCategoryId => {
  const query = { ...route.query }
  if (newCategoryId) {
    query.category = newCategoryId.toString()
  } else {
    delete query.category
  }
  router.replace({ query })
})

onMounted(() => {
  const categoryFromQuery = route.query.category
  if (categoryFromQuery) {
    const categoryId = parseInt(categoryFromQuery as string, 10)
    if (!isNaN(categoryId)) {
      menuStore.setSelectedCategory(categoryId)
    }
  }
})

function handleCategorySelect(categoryId: number) {
  menuStore.setSelectedCategory(categoryId)
}

function handleAddItem(item: import('@/types/menu').MenuItem) {
  cartStore.addItem(item)
}

function handleViewDetails(item: import('@/types/menu').MenuItem) {
  router.push(`/menu/${slug.value}/item/${item.id}`)
}

function handleResetFilters() {
  menuStore.resetFilters()
}

onUnmounted(() => {
  menuStore.clearMenu()
})
</script>

<template>
  <div class="menu-page">
    <template v-if="loading">
      <div class="menu-page__header menu-page__header--loading">
        <UISkeleton height="40px" />
        <UISkeleton height="20px" />
      </div>
      <CategoryTabs :categories="[]" :selected-category-id="null" @select="() => {}" />
      <MenuFilters
        v-model:search-query="searchQuery"
        v-model:sort-by="sortBy"
        v-model:available-only="availableOnly"
        @reset="handleResetFilters"
      />
      <div class="menu-page__content">
        <MenuItemsList
          :items="[]"
          :loading="true"
          @add-item="handleAddItem"
          @view-details="handleViewDetails"
        />
      </div>
    </template>

    <template v-else-if="error">
      <div class="menu-page__error">
        <UIEmptyState icon="error" title="Меню не найдено" :description="error">
          <template #action>
            <UIButton variant="primary" @click="router.push('/menu/test-cafe')">
              Перейти к тестовому кафе
            </UIButton>
          </template>
        </UIEmptyState>
      </div>
    </template>

    <template v-else-if="restaurant">
      <div class="menu-page__header">
        <h1 class="menu-page__title">{{ restaurant.name }}</h1>
        <p class="menu-page__description">{{ restaurant.description }}</p>
      </div>

      <CategoryTabs
        :categories="categories"
        :selected-category-id="selectedCategoryId"
        @select="handleCategorySelect"
      />

      <MenuFilters
        v-model:search-query="searchQuery"
        v-model:sort-by="sortBy"
        v-model:available-only="availableOnly"
        @reset="handleResetFilters"
      />

      <div class="menu-page__content container">
        <MenuItemsList
          :items="filteredItems"
          @add-item="handleAddItem"
          @view-details="handleViewDetails"
        />
      </div>
    </template>

    <ItemDetailsModal v-model="isModalOpen" :item="selectedItem" @add-to-cart="handleAddItem" />
  </div>
</template>

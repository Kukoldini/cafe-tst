<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMenuStore } from '@/stores/menuStore'
import { useCartStore } from '@/stores/cartStore'
import ItemDetailsModal from '@/components/Menu/ItemDetailsModal.vue'
import UIEmptyState from '@/components/UI/UIEmptyState.vue'
import UIButton from '@/components/UI/UIButton.vue'

const route = useRoute()
const router = useRouter()
const menuStore = useMenuStore()
const cartStore = useCartStore()

const slug = computed(() => route.params.slug as string)
const itemId = computed(() => parseInt(route.params.itemId as string, 10))

const item = computed(() => {
  const id = itemId.value
  if (!id || isNaN(id)) return null
  return menuStore.getItemById(id) || null
})
const loading = computed(() => menuStore.loading)

onMounted(() => {
  if (!menuStore.data) {
    menuStore.loadMenu(slug.value)
  }
})

function handleAddToCart(itemToAdd: typeof item.value) {
  if (itemToAdd) {
    cartStore.addItem(itemToAdd)
  }
}

function closeModal() {
  router.push(`/menu/${slug.value}`)
}
</script>

<template>
  <div class="menu-item-page">
    <template v-if="loading">
      <div class="menu-item-page__loading">
        <UIEmptyState icon="loading" title="Загрузка..." />
      </div>
    </template>

    <template v-else-if="item">
      <ItemDetailsModal
        :model-value="true"
        :item="item"
        @update:model-value="closeModal"
        @add-to-cart="handleAddToCart"
      />
    </template>

    <template v-else>
      <div class="menu-item-page__not-found">
        <UIEmptyState
          icon="error"
          title="Блюдо не найдено"
          description="К сожалению, такое блюдо не найдено"
        >
          <template #action>
            <UIButton variant="primary" @click="router.push(`/menu/${slug}`)">
              Вернуться к меню
            </UIButton>
          </template>
        </UIEmptyState>
      </div>
    </template>
  </div>
</template>

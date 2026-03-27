<script setup lang="ts">
import type { MenuItem } from '@/types/menu'
import MenuItemCard from './MenuItemCard.vue'
import UISkeleton from '@/components/UI/UISkeleton.vue'
import UIEmptyState from '@/components/UI/UIEmptyState.vue'

interface Props {
  items: MenuItem[]
  loading?: boolean
}

withDefaults(defineProps<Props>(), {
  loading: false
})

const emit = defineEmits<{
  'add-item': [item: MenuItem]
  'view-details': [item: MenuItem]
}>()
</script>

<template>
  <div class="menu-items">
    <template v-if="loading">
      <div class="menu-items__grid menu-items__grid--loading">
        <UISkeleton v-for="i in 4" :key="i" variant="card" height="280px" />
      </div>
    </template>

    <template v-else-if="items.length === 0">
      <UIEmptyState
        icon="empty"
        title="В этой категории пока нет блюд"
        description="Выберите другую категорию или измените фильтры"
      />
    </template>

    <template v-else>
      <div class="menu-items__grid">
        <MenuItemCard
          v-for="item in items"
          :key="item.id"
          :item="item"
          @add="emit('add-item', $event)"
          @view-details="emit('view-details', $event)"
        />
      </div>
    </template>
  </div>
</template>

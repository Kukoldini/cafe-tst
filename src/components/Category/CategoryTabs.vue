<script setup lang="ts">
import type { Category } from '@/types/menu'

interface Props {
  categories: Category[]
  selectedCategoryId: number | null
}

defineProps<Props>()

const emit = defineEmits<{
  select: [categoryId: number]
}>()

function handleSelect(categoryId: number) {
  emit('select', categoryId)
}
</script>

<template>
  <nav class="category-tabs">
    <ul class="category-tabs__list">
      <li v-for="category in categories" :key="category.id" class="category-tabs__item">
        <button
          :class="[
            'category-tabs__btn',
            { 'category-tabs__btn--active': selectedCategoryId === category.id }
          ]"
          @click="handleSelect(category.id)"
        >
          {{ category.name }}
        </button>
      </li>
    </ul>
  </nav>
</template>

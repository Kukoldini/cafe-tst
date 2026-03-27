<script setup lang="ts">
import { computed } from 'vue'
import UIButton from '@/components/UI/UIButton.vue'

interface Props {
  searchQuery: string
  sortBy: 'default' | 'price-asc' | 'price-desc'
  availableOnly: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:searchQuery': [value: string]
  'update:sortBy': [value: 'default' | 'price-asc' | 'price-desc']
  'update:availableOnly': [value: boolean]
  reset: []
}>()

const hasActiveFilters = computed(
  () => props.searchQuery || props.sortBy !== 'default' || props.availableOnly
)

function handleSearchInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:searchQuery', target.value)
}

function handleSortChange(event: Event) {
  const target = event.target as HTMLSelectElement
  emit('update:sortBy', target.value as 'default' | 'price-asc' | 'price-desc')
}

function handleAvailableOnlyChange(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:availableOnly', target.checked)
}
</script>

<template>
  <div class="menu-filters">
    <div class="menu-filters__search">
      <input
        type="text"
        class="input menu-filters__input"
        placeholder="Поиск блюд..."
        :value="searchQuery"
        @input="handleSearchInput"
      />
    </div>

    <div class="menu-filters__controls">
      <select class="input menu-filters__select" :value="sortBy" @change="handleSortChange">
        <option value="default">По умолчанию</option>
        <option value="price-asc">Сначала дешёвые</option>
        <option value="price-desc">Сначала дорогие</option>
      </select>

      <label class="menu-filters__checkbox">
        <input type="checkbox" :checked="availableOnly" @change="handleAvailableOnlyChange" />
        <span>Только в наличии</span>
      </label>

      <UIButton v-if="hasActiveFilters" variant="ghost" size="sm" @click="emit('reset')">
        Сбросить
      </UIButton>
    </div>
  </div>
</template>

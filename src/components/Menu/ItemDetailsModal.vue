<script setup lang="ts">
import type { MenuItem } from '@/types/menu'
import UIModal from '@/components/UI/UIModal.vue'
import UIButton from '@/components/UI/UIButton.vue'
import AvailabilityBadge from '@/components/UI/AvailabilityBadge.vue'
import ImagePlaceholder from '@/components/UI/ImagePlaceholder.vue'
import { formatPrice } from '@/utils/formatPrice'

interface Props {
  modelValue: boolean
  item: MenuItem | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'add-to-cart': [item: MenuItem]
}>()

function handleAddToCart() {
  if (props.item) {
    emit('add-to-cart', props.item)
    emit('update:modelValue', false)
  }
}
</script>

<template>
  <UIModal
    :model-value="modelValue"
    size="lg"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <template v-if="item">
      <div class="item-details">
        <div class="item-details__image-wrapper">
          <img v-if="item.image" :src="item.image" :alt="item.name" class="item-details__image" />
          <ImagePlaceholder v-else />
          <AvailabilityBadge :available="item.available" />
        </div>

        <div class="item-details__content">
          <h2 class="item-details__title">{{ item.name }}</h2>

          <p class="item-details__description">{{ item.fullDescription }}</p>

          <div v-if="item.ingredients" class="item-details__section">
            <h3 class="item-details__section-title">Состав</h3>
            <p class="item-details__ingredients">{{ item.ingredients }}</p>
          </div>

          <div class="item-details__meta">
            <div v-if="item.weight" class="item-details__meta-item">
              <span class="item-details__meta-label">Вес</span>
              <span class="item-details__meta-value">{{ item.weight }}</span>
            </div>
            <div v-if="item.calories" class="item-details__meta-item">
              <span class="item-details__meta-label">Калории</span>
              <span class="item-details__meta-value">{{ item.calories }} ккал</span>
            </div>
          </div>

          <div class="item-details__footer">
            <span class="item-details__price">{{ formatPrice(item.price) }}</span>

            <UIButton
              variant="primary"
              size="lg"
              :disabled="!item.available"
              @click="handleAddToCart"
            >
              Добавить в корзину
            </UIButton>
          </div>
        </div>
      </div>
    </template>
  </UIModal>
</template>

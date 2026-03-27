<script setup lang="ts">
import type { MenuItem } from '@/types/menu'
import UICard from '@/components/UI/UICard.vue'
import UIButton from '@/components/UI/UIButton.vue'
import AvailabilityBadge from '@/components/UI/AvailabilityBadge.vue'
import ImagePlaceholder from '@/components/UI/ImagePlaceholder.vue'
import { formatPrice } from '@/utils/formatPrice'

interface Props {
  item: MenuItem
}

const props = defineProps<Props>()

const emit = defineEmits<{
  add: [item: MenuItem]
  'view-details': [item: MenuItem]
}>()

function handleAdd(event: MouseEvent) {
  event.stopPropagation()
  emit('add', props.item)
}

function handleViewDetails() {
  emit('view-details', props.item)
}
</script>

<template>
  <UICard class="menu-item-card" padding="none" clickable @click="handleViewDetails">
    <div class="menu-item-card__content">
      <div class="menu-item-card__image-wrapper">
        <img
          v-if="item.image"
          :src="item.image"
          :alt="item.name"
          class="menu-item-card__image"
          loading="lazy"
        />
        <ImagePlaceholder v-else />
        <AvailabilityBadge :available="item.available" />
      </div>

      <div class="menu-item-card__info">
        <h3 class="menu-item-card__title">{{ item.name }}</h3>
        <p class="menu-item-card__description">{{ item.description }}</p>

        <div class="menu-item-card__footer">
          <span class="menu-item-card__price">{{ formatPrice(item.price) }}</span>

          <UIButton variant="primary" size="sm" :disabled="!item.available" @click="handleAdd">
            Добавить
          </UIButton>
        </div>
      </div>
    </div>
  </UICard>
</template>

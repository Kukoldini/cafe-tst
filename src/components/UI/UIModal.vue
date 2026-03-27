<script setup lang="ts">
import UIIcon from './Icons/UIIcon.vue'

interface Props {
  modelValue: boolean
  title?: string
  size?: 'sm' | 'md' | 'lg' | 'full'
}

withDefaults(defineProps<Props>(), {
  title: '',
  size: 'md'
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  close: []
}>()

function handleClose() {
  emit('update:modelValue', false)
  emit('close')
}

function onOverlayClick(event: MouseEvent) {
  if (event.target === event.currentTarget) {
    handleClose()
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="modal-overlay" @click="onOverlayClick">
        <div :class="['modal', `modal--${size}`]" role="dialog" aria-modal="true">
          <div v-if="title" class="modal__header">
            <h2 class="modal__title">{{ title }}</h2>
            <button class="modal__close" @click="handleClose" aria-label="Close">
              <UIIcon name="close" :size="24" />
            </button>
          </div>
          <div v-else class="modal__header">
            <button
              class="modal__close modal__close--standalone"
              @click="handleClose"
              aria-label="Close"
            >
              <UIIcon name="close" :size="24" />
            </button>
          </div>
          <div class="modal__content">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
interface Props {
  variant?: 'text' | 'image' | 'card' | 'list'
  height?: string
}

withDefaults(defineProps<Props>(), {
  variant: 'text',
  height: '16px'
})
</script>

<template>
  <div :class="['skeleton', `skeleton--${variant}`]" :style="{ height: height }">
    <slot />
  </div>
</template>

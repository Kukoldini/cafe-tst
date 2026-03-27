<script setup lang="ts">
interface Props {
  variant?: 'default' | 'outlined'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  clickable?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'default',
  padding: 'md',
  clickable: false
})

defineEmits<{
  click: [event: MouseEvent]
}>()
</script>

<template>
  <div
    :class="['card', `card--${variant}`, `card--${padding}`, { 'card--clickable': clickable }]"
    @click="$emit('click', $event)"
  >
    <slot />
  </div>
</template>

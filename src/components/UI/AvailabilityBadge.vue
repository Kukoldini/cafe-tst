<script setup lang="ts">
interface Props {
  available: boolean
}

defineProps<Props>()
</script>

<template>
  <div v-if="!available" class="unavailable-badge">Нет в наличии</div>
</template>

<style lang="scss" scoped>
.unavailable-badge {
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-sm);
  background-color: var(--color-error);
  color: white;
  font-size: var(--font-xs);
  font-weight: 600;
  padding: 4px 8px;
  border-radius: var(--radius-sm);
}
</style>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import UIEmptyState from '@/components/UI/UIEmptyState.vue'
import UIButton from '@/components/UI/UIButton.vue'

const router = useRouter()
</script>

<template>
  <div class="not-found-page">
    <UIEmptyState
      icon="error"
      title="Страница не найдена"
      description="К сожалению, страница, которую вы ищете, не существует"
    >
      <template #action>
        <UIButton variant="primary" @click="router.push('/menu/test-cafe')">
          Перейти к меню
        </UIButton>
      </template>
    </UIEmptyState>
  </div>
</template>

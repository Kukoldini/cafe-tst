<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '@/stores/cartStore'
import { useThemeStore } from '@/stores/themeStore'
import UIButton from './UIButton.vue'
import UIIcon from './Icons/UIIcon.vue'

const cartStore = useCartStore()
const themeStore = useThemeStore()

const totalCount = computed(() => cartStore.totalCount)
const isDark = computed(() => themeStore.isDark)

function toggleTheme() {
  themeStore.toggle()
}

function toggleCart() {
  cartStore.toggleSidebar()
}
</script>

<template>
  <header class="app-header">
    <div class="app-header__container">
      <div class="app-header__logo">
        <UIIcon name="menu" :size="32" />
        <span>QR Menu</span>
      </div>

      <div class="app-header__actions">
        <UIButton variant="ghost" size="sm" @click="toggleTheme" aria-label="Toggle theme">
          <UIIcon :name="isDark ? 'sun' : 'moon'" :size="20" />
        </UIButton>

        <UIButton variant="primary" size="sm" @click="toggleCart" class="app-header__cart-btn">
          <UIIcon name="cart" :size="20" />
          <span v-if="totalCount > 0" class="app-header__cart-count">{{ totalCount }}</span>
        </UIButton>
      </div>
    </div>
  </header>
</template>

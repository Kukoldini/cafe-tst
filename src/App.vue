<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppHeader from './components/UI/AppHeader.vue'
import CartSidebar from './components/Cart/CartSidebar.vue'
</script>

<template>
  <div class="app">
    <AppHeader />
    <main class="app__main">
      <RouterView />
    </main>
    <CartSidebar />
  </div>
</template>

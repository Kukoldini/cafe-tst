<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '@/stores/cartStore'
import UIButton from '@/components/UI/UIButton.vue'
import UICard from '@/components/UI/UICard.vue'
import UIIcon from '@/components/UI/Icons/UIIcon.vue'
import { formatPrice } from '@/utils/formatPrice'

const cartStore = useCartStore()

const items = computed(() => cartStore.items)
const isOpen = computed(() => cartStore.isOpen)
const totalCount = computed(() => cartStore.totalCount)
const totalPrice = computed(() => cartStore.totalPrice)
const hasItems = computed(() => cartStore.hasItems)

function closeSidebar() {
  cartStore.closeSidebar()
}

function increaseQuantity(itemId: number) {
  cartStore.increaseQuantity(itemId)
}

function decreaseQuantity(itemId: number) {
  cartStore.decreaseQuantity(itemId)
}

function removeItem(itemId: number) {
  cartStore.removeItem(itemId)
}

function clearCart() {
  cartStore.clearCart()
}
</script>

<template>
  <Teleport to="body">
    <Transition name="sidebar">
      <div v-if="isOpen" class="cart-sidebar-overlay" @click="closeSidebar" />
    </Transition>

    <Transition name="sidebar">
      <aside v-if="isOpen" class="cart-sidebar">
        <div class="cart-sidebar__header">
          <h2 class="cart-sidebar__title">
            Корзина
            <span v-if="totalCount > 0" class="cart-sidebar__count">({{ totalCount }})</span>
          </h2>
          <button class="cart-sidebar__close" @click="closeSidebar" aria-label="Close cart">
            <UIIcon name="close" :size="24" />
          </button>
        </div>

        <div class="cart-sidebar__content">
          <template v-if="hasItems">
            <UICard
              v-for="cartItem in items"
              :key="cartItem.item.id"
              padding="sm"
              class="cart-item"
            >
              <img :src="cartItem.item.image" :alt="cartItem.item.name" class="cart-item__image" />

              <div class="cart-item__info">
                <h3 class="cart-item__name">{{ cartItem.item.name }}</h3>
                <p class="cart-item__price">
                  {{ formatPrice(cartItem.item.price * cartItem.quantity) }}
                </p>
              </div>

              <div class="cart-item__controls">
                <div class="quantity-control">
                  <button
                    class="quantity-control__btn"
                    @click="decreaseQuantity(cartItem.item.id)"
                    aria-label="Decrease quantity"
                  >
                    <UIIcon name="minus" :size="16" />
                  </button>
                  <span class="quantity-control__value">{{ cartItem.quantity }}</span>
                  <button
                    class="quantity-control__btn"
                    @click="increaseQuantity(cartItem.item.id)"
                    aria-label="Increase quantity"
                  >
                    <UIIcon name="plus" :size="16" />
                  </button>
                </div>

                <button
                  class="cart-item__remove"
                  @click="removeItem(cartItem.item.id)"
                  aria-label="Remove item"
                >
                  <UIIcon name="trash" :size="18" />
                </button>
              </div>
            </UICard>

            <div class="cart-sidebar__clear">
              <UIButton variant="danger" size="sm" @click="clearCart"> Очистить корзину </UIButton>
            </div>
          </template>

          <template v-else>
            <div class="cart-sidebar__empty">
              <UIIcon name="cart" :size="64" :stroke-width="1.5" />
              <p>Корзина пуста</p>
              <span>Добавьте блюда из меню</span>
            </div>
          </template>
        </div>

        <div v-if="hasItems" class="cart-sidebar__footer">
          <div class="cart-sidebar__total">
            <span class="cart-sidebar__total-label">Итого:</span>
            <span class="cart-sidebar__total-value">{{ formatPrice(totalPrice) }}</span>
          </div>
          <UIButton variant="primary" size="lg" class="cart-sidebar__checkout">
            Оформить заказ
          </UIButton>
        </div>
      </aside>
    </Transition>
  </Teleport>
</template>

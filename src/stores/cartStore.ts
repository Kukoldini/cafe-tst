import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { MenuItem, CartItem } from '@/types/menu'
import { useLocalStorage } from '@/composables/useLocalStorage'

export const useCartStore = defineStore('cart', () => {
  const storage = useLocalStorage<CartItem[]>('qr-menu-cart', [])
  const items = storage.value
  const isOpen = ref(false)

  const totalCount = computed(() =>
    items.value.reduce((sum: number, item: CartItem) => sum + item.quantity, 0)
  )

  const totalPrice = computed(() =>
    items.value.reduce((sum: number, item: CartItem) => sum + item.item.price * item.quantity, 0)
  )

  const hasItems = computed(() => items.value.length > 0)

  const getItemQuantity = computed(() => {
    return (itemId: number) => {
      const cartItem = items.value.find((ci: CartItem) => ci.item.id === itemId)
      return cartItem?.quantity || 0
    }
  })

  const isItemInCart = computed(() => {
    return (itemId: number) => items.value.some((ci: CartItem) => ci.item.id === itemId)
  })

  function addItem(item: MenuItem, quantity: number = 1) {
    const existingIndex = items.value.findIndex((ci: CartItem) => ci.item.id === item.id)

    if (existingIndex !== -1) {
      items.value[existingIndex].quantity += quantity
    } else {
      items.value.push({ item, quantity })
    }

    storage.save()
  }

  function removeItem(itemId: number) {
    items.value = items.value.filter((ci: CartItem) => ci.item.id !== itemId)
    storage.save()
  }

  function updateQuantity(itemId: number, quantity: number) {
    if (quantity <= 0) {
      removeItem(itemId)
      return
    }

    const cartItem = items.value.find((ci: CartItem) => ci.item.id === itemId)
    if (cartItem) {
      cartItem.quantity = quantity
      storage.save()
    }
  }

  function increaseQuantity(itemId: number) {
    const cartItem = items.value.find((ci: CartItem) => ci.item.id === itemId)
    if (cartItem) {
      cartItem.quantity++
      storage.save()
    }
  }

  function decreaseQuantity(itemId: number) {
    const cartItem = items.value.find((ci: CartItem) => ci.item.id === itemId)
    if (cartItem) {
      if (cartItem.quantity > 1) {
        cartItem.quantity--
      } else {
        removeItem(itemId)
      }
      storage.save()
    }
  }

  function clearCart() {
    items.value = []
    storage.save()
  }

  function toggleSidebar() {
    isOpen.value = !isOpen.value
  }

  function openSidebar() {
    isOpen.value = true
  }

  function closeSidebar() {
    isOpen.value = false
  }

  return {
    items,
    isOpen,
    totalCount,
    totalPrice,
    hasItems,
    getItemQuantity,
    isItemInCart,
    addItem,
    removeItem,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    toggleSidebar,
    openSidebar,
    closeSidebar
  }
})

import { defineStore } from 'pinia'
import { useLocalStorage } from '@/composables/useLocalStorage'

export const useThemeStore = defineStore('theme', () => {
  const storage = useLocalStorage<boolean>(
    'qr-menu-theme',
    window.matchMedia('(prefers-color-scheme: dark)').matches
  )
  const isDark = storage.value

  function toggle() {
    isDark.value = !isDark.value
    storage.save()
    applyTheme()
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
  }

  applyTheme()

  return {
    isDark,
    toggle,
    applyTheme
  }
})

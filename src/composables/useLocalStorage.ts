import { ref } from 'vue'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const loadFromStorage = (): T | null => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : null
    } catch (e) {
      console.error(`Failed to load ${key} from localStorage`, e)
      return null
    }
  }

  const saveToStorage = (value: T) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.error(`Failed to save ${key} to localStorage`, e)
    }
  }

  const value = ref<T>(loadFromStorage() ?? initialValue)

  const load = () => {
    const loaded = loadFromStorage()
    if (loaded !== null) {
      value.value = loaded
    }
  }

  const save = () => {
    saveToStorage(value.value)
  }

  return { value, load, save }
}

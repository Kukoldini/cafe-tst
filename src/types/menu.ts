export interface Restaurant {
  id: number
  slug: string
  name: string
  description: string
  imageUrl?: string
}

export interface Category {
  id: number
  name: string
  sortOrder: number
}

export interface MenuItem {
  id: number
  categoryId: number
  name: string
  description: string
  fullDescription: string
  ingredients?: string
  price: number
  weight?: string
  calories?: number
  image: string
  available: boolean
}

export interface MenuData {
  restaurant: Restaurant
  categories: Category[]
  items: MenuItem[]
}

export interface CartItem {
  item: MenuItem
  quantity: number
}

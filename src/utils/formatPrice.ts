export function formatPrice(price: number, currency = '₽'): string {
  return `${price} ${currency}`
}

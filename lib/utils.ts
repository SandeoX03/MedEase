import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// export function formatPrice(price: number): string {
//   return new Intl.NumberFormat("en-US", {
//     style: "currency",
//     currency: "USD",
//   }).format(price)
// }
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-NP', {
    style: 'currency',
    currency: 'NPR',
  }).format(price)
}

export function getDiscountedPrice(price: number, discount: number): number {
  return price - price * (discount / 100)
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + "..."
}

export function generateOrderId(): string {
  return `MED-${Math.floor(100000 + Math.random() * 900000)}`
}

export function saveOrder(order: any) {
  const storedOrders = localStorage.getItem("medease_orders")
  let orders = []

  if (storedOrders) {
    try {
      orders = JSON.parse(storedOrders)
    } catch (error) {
      console.error("Error parsing stored orders:", error)
    }
  }

  orders.push(order)
  localStorage.setItem("medease_orders", JSON.stringify(orders))
}

export function getOrders() {
  const storedOrders = localStorage.getItem("medease_orders")
  if (!storedOrders) return []

  try {
    return JSON.parse(storedOrders)
  } catch (error) {
    console.error("Error parsing stored orders:", error)
    return []
  }
}

export function getUserOrders(userId: string) {
  const orders = getOrders()
  return orders.filter((order: any) => order.userId === userId)
}


export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  category: string
  inStock: boolean
  discount: number
  dosage?: string
  manufacturer?: string
  requiresPrescription?: boolean
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  totalAmount: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  paymentMethod: string
  createdAt: string
  shippingAddress: {
    fullName: string
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
}

export interface OrderItem {
  productId: string
  name: string
  price: number
  quantity: number
  image?: string
}


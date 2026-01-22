"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"

interface CartItem {
  id: string
  name: string
  price: number
  image?: string
  quantity: number
}

interface CartContextType {
  cart: CartItem[]
  totalPrice: number
  addToCart: (item: CartItem) => void
  removeFromCart: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([])
  const [totalPrice, setTotalPrice] = useState<number>(0)

  useEffect(() => {
    // Load cart from localStorage on initial render
    const storedCart = localStorage.getItem("medease_cart")
    if (storedCart) {
      setCart(JSON.parse(storedCart))
    }
  }, [])

  useEffect(() => {
    // Update localStorage and total price whenever the cart changes
    localStorage.setItem("medease_cart", JSON.stringify(cart))
    const newTotalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0)
    setTotalPrice(newTotalPrice)
  }, [cart])

  const addToCart = (item: CartItem) => {
    const existingItemIndex = cart.findIndex((cartItem) => cartItem.id === item.id)

    if (existingItemIndex !== -1) {
      // Item already exists in cart, update quantity
      const updatedCart = [...cart]
      updatedCart[existingItemIndex].quantity += 1
      setCart(updatedCart)
    } else {
      // Item doesn't exist in cart, add it
      setCart([...cart, { ...item, quantity: 1 }])
    }
  }

  const removeFromCart = (itemId: string) => {
    const updatedCart = cart.filter((item) => item.id !== itemId)
    setCart(updatedCart)
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
      return
    }

    const updatedCart = cart.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    setCart(updatedCart)
  }

  const clearCart = () => {
    setCart([])
  }

  const value: CartContextType = {
    cart,
    totalPrice,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (context === undefined) {
    // For server-side rendering or when used outside provider
    if (typeof window === "undefined") {
      return {
        cart: [],
        totalPrice: 0,
        addToCart: () => {},
        removeFromCart: () => {},
        updateQuantity: () => {},
        clearCart: () => {},
      }
    }
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}


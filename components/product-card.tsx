"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Heart, Eye } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { formatPrice, getDiscountedPrice } from "@/lib/utils"
import type { Product } from "@/lib/types"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const { addToCart } = useCart()
  const { toast } = useToast()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!product.inStock) return

    addToCart(product, 1)
  }

  const actualPrice = product.discount > 0 ? getDiscountedPrice(product.price, product.discount) : product.price

  return (
    <Card
      className="overflow-hidden transition-all duration-200 hover:shadow-md group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/products/${product.id}`}>
        <div className="aspect-square relative overflow-hidden bg-muted">
          <img
            src={product.image || "/placeholder.svg?height=300&width=300"}
            alt={product.name}
            className={`object-cover w-full h-full transition-transform duration-300 ${isHovered ? "scale-105" : "scale-100"}`}
          />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.discount > 0 && <Badge className="badge-sale">{product.discount}% OFF</Badge>}
            {!product.inStock && (
              <Badge variant="outline" className="badge-out-of-stock">
                Out of Stock
              </Badge>
            )}
          </div>

          {/* Quick action buttons */}
          <div
            className={`absolute right-2 flex flex-col gap-2 transition-all duration-300 ${isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}`}
          >
            <Button
              size="icon"
              variant="secondary"
              className="rounded-full h-8 w-8"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                toast({
                  title: "Added to wishlist",
                  description: `${product.name} has been added to your wishlist`,
                })
              }}
            >
              <Heart className="h-4 w-4" />
              <span className="sr-only">Add to wishlist</span>
            </Button>
            <Button size="icon" variant="secondary" className="rounded-full h-8 w-8" asChild>
              <Link href={`/products/${product.id}`}>
                <Eye className="h-4 w-4" />
                <span className="sr-only">Quick view</span>
              </Link>
            </Button>
          </div>
        </div>

        <CardContent className="p-4">
          <div className="mb-1 text-sm text-muted-foreground">{product.manufacturer}</div>
          <h3 className="font-medium line-clamp-1">{product.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1 mb-2">{product.description}</p>

          <div className="flex items-center gap-2">
            <span className="font-bold">{formatPrice(actualPrice)}</span>
            {product.discount > 0 && (
              <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Button className="w-full" disabled={!product.inStock} onClick={handleAddToCart}>
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        </CardFooter>
      </Link>
    </Card>
  )
}


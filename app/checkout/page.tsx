"use client"

import Link from "next/link"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { CreditCard, CheckCircle } from "lucide-react"
import { formatPrice, generateOrderId, saveOrder } from "@/lib/utils"

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart()
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [paymentMethod, setPaymentMethod] = useState("credit-card")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderId, setOrderId] = useState("")

  // Redirect if not authenticated or cart is empty
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login?redirect=/checkout")
      return
    }

    if (cart.length === 0 && !orderComplete) {
      router.push("/cart")
    }
  }, [cart.length, isAuthenticated, orderComplete, router])

  const validateForm = (formData: FormData) => {
    const errors: Record<string, string> = {}

    // Shipping info validation
    const fullName = formData.get("fullName") as string
    const address = formData.get("address") as string
    const city = formData.get("city") as string
    const state = formData.get("state") as string
    const zipCode = formData.get("zipCode") as string
    const phone = formData.get("phone") as string

    if (!fullName || fullName.trim().length < 3) {
      errors.fullName = "Full name is required (min 3 characters)"
    }

    if (!address || address.trim().length < 5) {
      errors.address = "Address is required (min 5 characters)"
    }

    if (!city || city.trim().length < 2) {
      errors.city = "City is required"
    }

    if (!state) {
      errors.state = "State is required"
    }

    if (!zipCode || !/^\d{5}(-\d{4})?$/.test(zipCode)) {
      errors.zipCode = "Valid ZIP code is required (e.g., 12345 or 12345-6789)"
    }

    if (!phone || !/^\d{10}$/.test(phone.replace(/\D/g, ""))) {
      errors.phone = "Valid 10-digit phone number is required"
    }

    // Credit card validation
    if (paymentMethod === "credit-card") {
      const cardNumber = formData.get("cardNumber") as string
      const cardName = formData.get("cardName") as string
      const expiryDate = formData.get("expiryDate") as string
      const cvv = formData.get("cvv") as string

      if (!cardNumber || !/^\d{16}$/.test(cardNumber.replace(/\s/g, ""))) {
        errors.cardNumber = "Valid 16-digit card number is required"
      }

      if (!cardName || cardName.trim().length < 3) {
        errors.cardName = "Name on card is required"
      }

      if (!expiryDate || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDate)) {
        errors.expiryDate = "Valid expiry date required (MM/YY)"
      } else {
        // Check if card is expired
        const [month, year] = expiryDate.split("/")
        const expiryMonth = Number.parseInt(month, 10)
        const expiryYear = Number.parseInt("20" + year, 10)
        const now = new Date()
        const currentMonth = now.getMonth() + 1
        const currentYear = now.getFullYear()

        if (expiryYear < currentYear || (expiryYear === currentYear && expiryMonth < currentMonth)) {
          errors.expiryDate = "Card has expired"
        }
      }

      if (!cvv || !/^\d{3,4}$/.test(cvv)) {
        errors.cvv = "Valid CVV is required (3-4 digits)"
      }
    }

    return errors
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const errors = validateForm(formData)

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      setIsSubmitting(false)
      return
    }

    // Create order record
    const newOrderId = generateOrderId()
    setOrderId(newOrderId)

    const taxAmount = totalPrice * 0.07
    const totalAmount = totalPrice + taxAmount

    const newOrder = {
      id: newOrderId,
      userId: user?.id,
      date: new Date().toISOString(),
      items: cart,
      totalAmount,
      status: "Processing",
      paymentMethod,
      shippingAddress: {
        fullName: formData.get("fullName"),
        street: formData.get("address"),
        city: formData.get("city"),
        state: formData.get("state"),
        zipCode: formData.get("zipCode"),
        country: "United States",
      },
    }

    // Store in order history
    saveOrder(newOrder)

    // Simulate payment processing
    setTimeout(() => {
      setIsSubmitting(false)
      setOrderComplete(true)
      clearCart()
      toast({
        title: "Order placed successfully!",
        description: `Your order #${newOrderId} has been confirmed.`,
      })
    }, 2000)
  }

  const taxAmount = totalPrice * 0.07
  const totalAmount = totalPrice + taxAmount

  if (orderComplete) {
    return (
      <div className="container-custom py-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-6">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="heading-2 mb-4">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-8">
            Your order has been placed successfully. We've sent a confirmation email with all the details.
          </p>
          <div className="bg-muted p-6 rounded-lg mb-8">
            <h2 className="font-semibold mb-2">Order Summary</h2>
            <div className="flex justify-between mb-1">
              <span>Order Number:</span>
              <span>{orderId}</span>
            </div>
            <div className="flex justify-between mb-1">
              <span>Order Date:</span>
              <span>{new Date().toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total Amount:</span>
              <span>{formatPrice(totalAmount)}</span>
            </div>
          </div>
          <div className="space-x-4">
            <Button size="lg" asChild>
              <Link href="/products">Continue Shopping</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/profile/orders">View Orders</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container-custom py-8">
      <h1 className="heading-2 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit}>
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Shipping Information</CardTitle>
                <CardDescription>Enter your shipping details below</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      placeholder="John Doe"
                      defaultValue={user?.name || ""}
                      className={formErrors.fullName ? "border-destructive" : ""}
                    />
                    {formErrors.fullName && <p className="text-sm text-destructive">{formErrors.fullName}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john.doe@example.com"
                      defaultValue={user?.email || ""}
                      className={formErrors.email ? "border-destructive" : ""}
                      readOnly
                    />
                    {formErrors.email && <p className="text-sm text-destructive">{formErrors.email}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    name="address"
                    placeholder="123 Main St"
                    className={formErrors.address ? "border-destructive" : ""}
                  />
                  {formErrors.address && <p className="text-sm text-destructive">{formErrors.address}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      name="city"
                      placeholder="New York"
                      className={formErrors.city ? "border-destructive" : ""}
                    />
                    {formErrors.city && <p className="text-sm text-destructive">{formErrors.city}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Select name="state">
                      <SelectTrigger id="state" className={formErrors.state ? "border-destructive" : ""}>
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="AL">Alabama</SelectItem>
                        <SelectItem value="AK">Alaska</SelectItem>
                        <SelectItem value="AZ">Arizona</SelectItem>
                        <SelectItem value="CA">California</SelectItem>
                        <SelectItem value="CO">Colorado</SelectItem>
                        <SelectItem value="FL">Florida</SelectItem>
                        <SelectItem value="NY">New York</SelectItem>
                        <SelectItem value="TX">Texas</SelectItem>
                        {/* Add more states as needed */}
                      </SelectContent>
                    </Select>
                    {formErrors.state && <p className="text-sm text-destructive">{formErrors.state}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input
                      id="zipCode"
                      name="zipCode"
                      placeholder="10001"
                      className={formErrors.zipCode ? "border-destructive" : ""}
                    />
                    {formErrors.zipCode && <p className="text-sm text-destructive">{formErrors.zipCode}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    placeholder="(123) 456-7890"
                    className={formErrors.phone ? "border-destructive" : ""}
                  />
                  {formErrors.phone && <p className="text-sm text-destructive">{formErrors.phone}</p>}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
                <CardDescription>Choose your preferred payment method</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="credit-card" onValueChange={setPaymentMethod}>
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="credit-card">Credit Card</TabsTrigger>
                    <TabsTrigger value="paypal">PayPal</TabsTrigger>
                  </TabsList>
                  <TabsContent value="credit-card" className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        name="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        className={formErrors.cardNumber ? "border-destructive" : ""}
                      />
                      {formErrors.cardNumber && <p className="text-sm text-destructive">{formErrors.cardNumber}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cardName">Name on Card</Label>
                      <Input
                        id="cardName"
                        name="cardName"
                        placeholder="John Doe"
                        className={formErrors.cardName ? "border-destructive" : ""}
                      />
                      {formErrors.cardName && <p className="text-sm text-destructive">{formErrors.cardName}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiryDate">Expiry Date</Label>
                        <Input
                          id="expiryDate"
                          name="expiryDate"
                          placeholder="MM/YY"
                          className={formErrors.expiryDate ? "border-destructive" : ""}
                        />
                        {formErrors.expiryDate && <p className="text-sm text-destructive">{formErrors.expiryDate}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          name="cvv"
                          placeholder="123"
                          className={formErrors.cvv ? "border-destructive" : ""}
                        />
                        {formErrors.cvv && <p className="text-sm text-destructive">{formErrors.cvv}</p>}
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="paypal" className="mt-4">
                    <div className="text-center p-6 bg-muted rounded-lg">
                      <p className="mb-4">You will be redirected to PayPal to complete your payment.</p>
                      <img src="/placeholder.svg?height=60&width=150" alt="PayPal" className="mx-auto" />
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
              <CardFooter>
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <span className="flex items-center">
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      <CreditCard className="mr-2 h-5 w-5" />
                      Place Order
                    </span>
                  )}
                </Button>
              </CardFooter>
            </Card>
          </form>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
              <CardDescription>
                {cart.length} {cart.length === 1 ? "item" : "items"} in your cart
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-muted rounded overflow-hidden">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (7%)</span>
                  <span>{formatPrice(taxAmount)}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>Total</span>
                  <span>{formatPrice(totalAmount)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}


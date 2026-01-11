"use client"

import { useState } from "react"
import { Minus, Plus, Trash2, Heart, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface CartItem {
  id: number
  name: string
  category: string
  price: number
  size: string
  color: string
  quantity: number
  image: string
}

export function ShoppingCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "Air Velocity Elite",
      category: "Men's Running Shoes",
      price: 180,
      size: "10",
      color: "Midnight Black",
      quantity: 1,
      image: "/modern-white-and-black-running-shoe-product-shot.jpg",
    },
    {
      id: 2,
      name: "Court Vision Pro",
      category: "Basketball Shoes",
      price: 150,
      size: "10.5",
      color: "Red & Black",
      quantity: 2,
      image: "/basketball-sneaker-red-and-black-product-photograp.jpg",
    },
    {
      id: 3,
      name: "Flex Trainer 5",
      category: "Training Shoes",
      price: 120,
      size: "10",
      color: "Grey",
      quantity: 1,
      image: "/athletic-training-shoe-grey-product-shot.jpg",
    },
  ])

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return
    setCartItems((items) => items.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 150 ? 0 : 10
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-[1920px] px-8 py-16">
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <ShoppingBag className="mb-6 h-24 w-24 text-muted-foreground" />
          <h1 className="mb-4 text-3xl font-black uppercase tracking-tight">Your Cart is Empty</h1>
          <p className="mb-8 text-lg text-muted-foreground">Add some items to get started</p>
          <Link href="/products">
            <Button size="lg" className="rounded-full px-8 font-semibold">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1920px] px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black uppercase tracking-tight mb-2">Shopping Cart</h1>
        <p className="text-muted-foreground">{cartItems.length} items</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-6 border-b border-border pb-6">
              <Link href={`/product/${item.id}`} className="flex-shrink-0">
                <div className="h-40 w-40 overflow-hidden bg-secondary">
                  <img src={item.image || "/placeholder.svg"} alt={item.name} className="h-full w-full object-cover" />
                </div>
              </Link>

              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold uppercase text-muted-foreground">{item.category}</p>
                      <Link href={`/product/${item.id}`}>
                        <h3 className="text-lg font-bold hover:text-muted-foreground transition-colors">{item.name}</h3>
                      </Link>
                    </div>
                    <p className="text-lg font-bold">${item.price}</p>
                  </div>

                  <div className="mt-2 space-y-1 text-sm text-muted-foreground">
                    <p>Color: {item.color}</p>
                    <p>Size: {item.size}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-border">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="h-10 w-10"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-12 text-center font-semibold">{item.quantity}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="h-10 w-10"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="h-10 w-10">
                      <Heart className="h-5 w-5" />
                      <span className="sr-only">Add to favorites</span>
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)} className="h-10 w-10">
                      <Trash2 className="h-5 w-5" />
                      <span className="sr-only">Remove item</span>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6 border border-border bg-secondary p-6">
            <h2 className="text-xl font-black uppercase tracking-tight">Summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Estimated Delivery & Handling</span>
                <span className="font-semibold">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Estimated Tax</span>
                <span className="font-semibold">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex items-center justify-between text-lg">
                <span className="font-bold">Total</span>
                <span className="font-black">${total.toFixed(2)}</span>
              </div>
            </div>

            <Button size="lg" className="w-full rounded-full py-6 text-base font-semibold">
              Checkout
            </Button>

            {subtotal < 150 && (
              <p className="text-center text-xs text-muted-foreground">
                Add ${(150 - subtotal).toFixed(2)} more to get free shipping
              </p>
            )}

            <div className="space-y-2 border-t border-border pt-6 text-sm text-muted-foreground">
              <p className="flex items-start gap-2">
                <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-foreground" />
                <span>Free returns within 60 days</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-foreground" />
                <span>Secure payment processing</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-foreground" />
                <span>2-year warranty included</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Shopping */}
      <div className="mt-12 border-t border-border pt-8 text-center">
        <Link href="/products">
          <Button variant="outline" size="lg" className="rounded-full px-8 font-semibold bg-transparent">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  )
}

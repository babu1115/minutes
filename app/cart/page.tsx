"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Minus, Plus, Trash2, Truck, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image?: string
}

export default function CartPage() {
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [user, setUser] = useState<{ name: string; email: string } | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem("cart")
    const storedUser = localStorage.getItem("user")
    if (stored) setCartItems(JSON.parse(stored))
    if (storedUser) setUser(JSON.parse(storedUser))
  }, [])

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id)
      return
    }
    const updated = cartItems.map((item) => (item.id === id ? { ...item, quantity } : item))
    setCartItems(updated)
    localStorage.setItem("cart", JSON.stringify(updated))
  }

  const removeItem = (id: number) => {
    const updated = cartItems.filter((item) => item.id !== id)
    setCartItems(updated)
    localStorage.setItem("cart", JSON.stringify(updated))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = subtotal > 0 ? 25 : 0
  const gst = Math.round(subtotal * 0.05 * 100) / 100
  const total = subtotal + deliveryFee + gst

  const handleCheckout = () => {
    if (!user) {
      router.push("/login")
      return
    }
    router.push("/checkout")
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-20">
        <div className="max-w-7xl mx-auto px-4">
          <Link href="/" className="flex items-center gap-2 text-accent mb-8 hover:underline w-fit">
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
          <div className="flex flex-col items-center justify-center py-16 bg-card rounded-lg border border-border">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-2xl font-bold mb-2">Your cart is empty</p>
            <p className="text-muted-foreground mb-6">Add some items to get started</p>
            <Link href="/">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">Start Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pt-4 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="flex items-center gap-2 text-accent mb-4 hover:underline w-fit">
            <ArrowLeft className="w-4 h-4" />
            Continue Shopping
          </Link>
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
          <p className="text-muted-foreground mt-2">{cartItems.length} items in cart</p>
        </div>

        {/* Main content - Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left side - Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 bg-card rounded-lg border border-border hover:border-accent transition"
              >
                {/* Product image */}
                <div className="w-24 h-24 flex-shrink-0 bg-background rounded-lg flex items-center justify-center overflow-hidden">
                  {item.image ? (
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      width={100}
                      height={100}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <span className="text-3xl">📦</span>
                  )}
                </div>

                {/* Product details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-semibold text-base line-clamp-2">{item.name}</p>
                    <p className="text-accent font-bold text-lg mt-2">₹{item.price}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 bg-background rounded-lg p-1 border border-border">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1.5 hover:bg-card rounded transition"
                        title="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-card rounded transition"
                        title="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded transition text-red-500"
                      title="Remove from cart"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Total for item */}
                <div className="flex flex-col items-end justify-center">
                  <p className="text-xs text-muted-foreground mb-1">Total</p>
                  <p className="font-bold text-accent text-lg">₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right side - Price summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 bg-card rounded-lg border border-border p-6 space-y-4">
              <h2 className="text-lg font-bold">Price Details</h2>

              {/* Price breakdown */}
              <div className="space-y-3 pb-4 border-b border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Price ({cartItems.length} items)</span>
                  <span className="font-medium">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">GST (5%)</span>
                  <span className="font-medium">₹{gst.toFixed(2)}</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center pt-4">
                <span className="font-bold text-lg">Total Amount</span>
                <span className="text-2xl font-bold text-accent">₹{total.toFixed(2)}</span>
              </div>

              {/* Delivery info */}
              <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                <Truck className="w-5 h-5 text-green-600 flex-shrink-0" />
                <p className="text-sm text-green-700 dark:text-green-400">Delivery in 10 minutes</p>
              </div>

              {/* Checkout button */}
              {user ? (
                <Button
                  onClick={handleCheckout}
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-3 font-semibold rounded-lg text-base"
                >
                  Place Order
                </Button>
              ) : (
                <div className="space-y-2">
                  <Button
                    onClick={() => router.push("/login")}
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90 py-3 font-semibold rounded-lg text-base"
                  >
                    Login to Checkout
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Don't have an account?{" "}
                    <Link href="/register" className="text-accent hover:underline">
                      Sign up
                    </Link>
                  </p>
                </div>
              )}

              {/* Additional info */}
              <div className="flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
                <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-amber-700 dark:text-amber-400">Orders cannot be cancelled after placement</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

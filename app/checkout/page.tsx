"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowLeft, MapPin, Phone, User } from "lucide-react"

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
}

const DEMO_LOCATIONS = [
  {
    id: 1,
    name: "MIT Meerut",
    address: "Meerut Institute of Technology, Meerut",
    pincode: "250001",
    area: "Meerut",
  },
  {
    id: 2,
    name: "MIET Meerut",
    address: "Meerut Institute of Engineering & Technology, Meerut",
    pincode: "250002",
    area: "Meerut",
  },
  {
    id: 3,
    name: "Partapur",
    address: "Partapur, Meerut",
    pincode: "250110",
    area: "Partapur",
  },
]

export default function CheckoutPage() {
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [selectedLocation, setSelectedLocation] = useState("")
  const [deliveryAddress, setDeliveryAddress] = useState("")
  const [contactNumber, setContactNumber] = useState("")
  const [fullName, setFullName] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const storedCart = localStorage.getItem("cartItems")
    if (storedCart) {
      setCartItems(JSON.parse(storedCart))
    }

    const user = localStorage.getItem("user")
    if (user) {
      const userData = JSON.parse(user)
      setFullName(userData.name)
    }
  }, [])

  const handleLocationSelect = (location) => {
    setSelectedLocation(location.id)
    setDeliveryAddress(location.address)
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validation
    if (!fullName.trim()) {
      setError("Please enter your full name")
      return
    }

    if (!contactNumber.trim()) {
      setError("Please enter your contact number")
      return
    }

    if (contactNumber.trim().length < 10) {
      setError("Please enter a valid contact number")
      return
    }

    if (!deliveryAddress.trim()) {
      setError("Please select or enter a delivery address")
      return
    }

    if (cartItems.length === 0) {
      setError("Your cart is empty")
      return
    }

    setLoading(true)

    // Simulate order placement
    setTimeout(() => {
      const order = {
        orderId: `ORD-${Date.now()}`,
        items: cartItems,
        customerName: fullName,
        contactNumber,
        deliveryAddress,
        total:
          cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) +
          25 +
          Math.round(cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) * 0.05),
        timestamp: new Date().toISOString(),
      }

      localStorage.setItem("lastOrder", JSON.stringify(order))
      localStorage.removeItem("cartItems")
      router.push("/order-success")
    }, 2000)
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = subtotal > 0 ? 25 : 0
  const tax = Math.round(subtotal * 0.05)
  const total = subtotal + deliveryFee + tax

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2 text-accent hover:underline w-fit">
            <ArrowLeft className="w-4 h-4" />
            Back to shopping
          </Link>
        </div>
      </div>

      {/* Checkout form */}
      <div className="flex-1 px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">
            <span className="text-accent">Place Your Order</span>
          </h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form section */}
            <div className="lg:col-span-2 space-y-6">
              {/* Customer Details */}
              <Card className="p-6 rounded-xl">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-accent" />
                  Your Details
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <Input
                      type="text"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Contact Number
                    </label>
                    <Input
                      type="tel"
                      placeholder="Enter your contact number"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      className="w-full"
                    />
                  </div>
                </div>
              </Card>

              {/* Delivery Location */}
              <Card className="p-6 rounded-xl">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-accent" />
                  Select Delivery Location
                </h2>

                <div className="space-y-3 mb-4">
                  {DEMO_LOCATIONS.map((location) => (
                    <button
                      key={location.id}
                      onClick={() => handleLocationSelect(location)}
                      className={`w-full p-4 rounded-lg border-2 transition text-left ${
                        selectedLocation === location.id
                          ? "border-accent bg-accent/10"
                          : "border-border hover:border-accent/50"
                      }`}
                    >
                      <div className="font-medium">{location.name}</div>
                      <div className="text-sm text-muted-foreground">{location.address}</div>
                      <div className="text-xs text-muted-foreground mt-1">Pincode: {location.pincode}</div>
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Or Enter Custom Address</label>
                  <textarea
                    placeholder="Enter your delivery address"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full p-3 rounded-lg bg-background border border-border focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                    rows={3}
                  />
                </div>
              </Card>

              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm">
                  {error}
                </div>
              )}
            </div>

            {/* Order summary */}
            <div>
              <Card className="p-6 rounded-xl sticky top-24">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>

                <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.name} x {item.quantity}
                      </span>
                      <span className="font-medium">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Delivery Fee</span>
                    <span className="text-accent">₹{deliveryFee}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax</span>
                    <span>₹{tax}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t border-border pt-2">
                    <span>Total</span>
                    <span className="text-accent">₹{total}</span>
                  </div>
                </div>

                <Button
                  onClick={handlePlaceOrder}
                  size="lg"
                  className="w-full"
                  disabled={loading || cartItems.length === 0}
                >
                  {loading ? "Placing Order..." : "Place Order"}
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

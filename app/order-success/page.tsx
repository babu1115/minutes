"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle, Clock, MapPin, Phone } from "lucide-react"

interface Order {
  orderId: string
  items: any[]
  customerName: string
  contactNumber: string
  deliveryAddress: string
  total: number
  timestamp: string
}

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<Order | null>(null)

  useEffect(() => {
    const lastOrder = localStorage.getItem("lastOrder")
    if (lastOrder) {
      setOrder(JSON.parse(lastOrder))
    }
  }, [])

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <Card className="p-8 text-center max-w-md rounded-xl">
          <p className="text-muted-foreground">Loading order details...</p>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Success message */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <CheckCircle className="w-16 h-16 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Order Placed Successfully!</h1>
          <p className="text-muted-foreground">Your order is being prepared and will be delivered soon</p>
        </div>

        {/* Order details */}
        <Card className="p-6 rounded-xl mb-6">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Order ID</p>
              <p className="text-lg font-bold">{order.orderId}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Estimated Delivery</p>
              <div className="flex items-center gap-2 text-lg font-bold text-accent">
                <Clock className="w-5 h-5" />
                <span>10 minutes</span>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 space-y-4">
            <div className="flex gap-3">
              <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Delivery Address</p>
                <p className="font-medium">{order.deliveryAddress}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Contact Number</p>
                <p className="font-medium">{order.contactNumber}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Order items */}
        <Card className="p-6 rounded-xl mb-6">
          <h2 className="text-lg font-bold mb-4">Order Items</h2>
          <div className="space-y-3 mb-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between p-3 bg-background rounded-lg">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold">₹{item.price * item.quantity}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-border pt-4 space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{order.items.reduce((sum, item) => sum + item.price * item.quantity, 0)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="text-accent">₹25</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>₹{Math.round(order.items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 0.05)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t border-border pt-2">
              <span>Total Paid</span>
              <span className="text-accent">₹{order.total}</span>
            </div>
          </div>
        </Card>

        {/* Action buttons */}
        <div className="flex gap-4">
          <Link href="/" className="flex-1">
            <Button size="lg" className="w-full bg-transparent" variant="outline">
              Continue Shopping
            </Button>
          </Link>
          <Link href="/" className="flex-1">
            <Button size="lg" className="w-full">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

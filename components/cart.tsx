"use client"
import { Button } from "@/components/ui/button"
import { X, Plus, Minus, Truck, Package } from "lucide-react"
import Image from "next/image"

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image?: string
}

interface CartProps {
  cartItems: CartItem[]
  onRemove: (id: number) => void
  onUpdateQuantity: (id: number, quantity: number) => void
  onCheckout?: () => void
  isLoggedIn?: boolean
  onClose?: () => void
}

export default function Cart({ cartItems, onRemove, onUpdateQuantity, onCheckout, isLoggedIn, onClose }: CartProps) {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = subtotal > 0 ? 25 : 0
  const gst = Math.round(subtotal * 0.05 * 100) / 100
  const total = subtotal + deliveryFee + gst

  return (
    <div className="h-full flex flex-col bg-background">
      <div className="sticky top-0 z-10 flex items-center justify-between p-4 border-b border-border bg-background/95 backdrop-blur">
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-accent" />
          <h2 className="text-lg sm:text-xl font-bold">My Cart</h2>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-2 hover:bg-card rounded-lg transition lg:hidden" title="Close cart">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-lg font-semibold mb-2">Your cart is empty</p>
            <p className="text-sm text-muted-foreground">Add items to get started</p>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 p-3 bg-card rounded-lg border border-border hover:border-accent transition"
              >
                <div className="w-20 h-20 flex-shrink-0 bg-background rounded-lg flex items-center justify-center overflow-hidden">
                  {item.image ? (
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <span className="text-2xl">📦</span>
                  )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <p className="font-semibold text-sm line-clamp-2">{item.name}</p>
                    <p className="text-accent font-bold text-sm mt-1">₹{item.price}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 bg-background rounded-lg p-1 w-fit">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-card rounded transition"
                        title="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-6 text-center font-bold text-sm">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-card rounded transition"
                        title="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/20 rounded transition text-red-500 text-sm"
                      title="Remove from cart"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-end justify-center">
                  <p className="text-xs text-muted-foreground">Total</p>
                  <p className="font-bold text-accent">₹{(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {cartItems.length > 0 && (
        <div className="sticky bottom-0 border-t border-border bg-background/95 backdrop-blur p-4 space-y-4">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Price ({cartItems.length} items)</span>
              <span className="font-medium">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery Fee</span>
              <span className="font-medium text-accent">+ ₹{deliveryFee}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">GST (5%)</span>
              <span className="font-medium">+ ₹{gst.toFixed(2)}</span>
            </div>
          </div>

          <div className="border-t border-border pt-3 flex justify-between items-center">
            <span className="font-bold">Total Amount</span>
            <span className="text-xl font-bold text-accent">₹{total.toFixed(2)}</span>
          </div>

          {isLoggedIn ? (
            <Button size="lg" className="w-full gap-2 py-3 font-semibold rounded-lg" onClick={onCheckout}>
              <Truck className="w-5 h-5" />
              Place Order
            </Button>
          ) : (
            <div className="text-center p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
              <p className="text-xs text-muted-foreground mb-2">Please login to checkout</p>
              <a href="/login" className="text-accent hover:underline font-semibold text-sm">
                Sign In
              </a>
            </div>
          )}

          <p className="text-xs text-muted-foreground text-center">🚀 Delivery in 10 minutes</p>
        </div>
      )}
    </div>
  )
}

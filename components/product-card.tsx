"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Plus } from "lucide-react"

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  rating: number
}

interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card className="rounded-lg overflow-hidden hover:shadow-lg transition group cursor-pointer h-full flex flex-col">
      <div className="relative overflow-hidden bg-card h-32 sm:h-40 md:h-48">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
      </div>

      <div className="p-2 sm:p-3 flex flex-col flex-1">
        <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
        <h3 className="font-semibold text-xs sm:text-sm line-clamp-2 mb-2 flex-1">{product.name}</h3>

        <div className="flex items-center justify-between mb-2 sm:mb-3">
          <div>
            <p className="font-bold text-base sm:text-lg">₹{product.price}</p>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-accent text-accent" />
              <span className="text-xs text-muted-foreground">{product.rating}</span>
            </div>
          </div>
        </div>

        <Button
          onClick={() => onAddToCart(product)}
          size="sm"
          className="w-full gap-1 text-xs sm:text-sm py-2 sm:py-2 h-auto"
        >
          <Plus className="w-3 sm:w-4 h-3 sm:h-4" />
          <span className="hidden sm:inline">Add</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </div>
    </Card>
  )
}

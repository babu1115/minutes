"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MapPin } from "lucide-react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import ProductCard from "@/components/product-card"
import Cart from "@/components/cart"
import Footer from "@/components/footer"

export default function Home() {
  const router = useRouter()
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("grocery")
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }

    const storedCart = localStorage.getItem("cart")
    if (storedCart) {
      try {
        setCartItems(JSON.parse(storedCart))
      } catch (error) {
        console.log("[v0] Error parsing cart from localStorage:", error)
        setCartItems([])
      }
    }
    setIsLoading(false)
  }, [])

  const categories = [
    { id: "grocery", name: "Grocery", icon: "🛒" },
    { id: "pharmacy", name: "Pharmacy", icon: "💊" },
    { id: "pet", name: "Pet Care", icon: "🐾" },
    { id: "baby", name: "Baby Care", icon: "👶" },
    { id: "beauty", name: "Beauty", icon: "💄" },
    { id: "cleaning", name: "Cleaning", icon: "🧹" },
    { id: "gaming", name: "Gaming", icon: "🎮" },
    { id: "electronics", name: "Electronics", icon: "📱" },
  ]

  const products = {
    grocery: [
      {
        id: 1,
        name: "Fresh Tomatoes",
        price: 40,
        image: "/fresh-tomatoes.png",
        category: "Vegetables",
        rating: 4.5,
      },
      {
        id: 2,
        name: "Basmati Rice 1kg",
        price: 150,
        image: "/basmati-rice.png",
        category: "Rice & Grains",
        rating: 4.8,
      },
      {
        id: 3,
        name: "Dairy Milk 200ml",
        price: 35,
        image: "/creamy-milk.png",
        category: "Dairy",
        rating: 4.6,
      },
      {
        id: 4,
        name: "Whole Wheat Bread",
        price: 45,
        image: "/wheat-bread.jpg",
        category: "Bakery",
        rating: 4.4,
      },
      { id: 5, name: "Bananas (1kg)", price: 50, image: "/bunch-of-bananas.png", category: "Fruits", rating: 4.7 },
      {
        id: 6,
        name: "Sunflower Oil 500ml",
        price: 120,
        image: "/sunflower-oil.png",
        category: "Oils",
        rating: 4.5,
      },
    ],
    pharmacy: [
      {
        id: 7,
        name: "Aspirin Tablets",
        price: 45,
        image: "/aspirin-tablets.png",
        category: "Pain Relief",
        rating: 4.6,
      },
      {
        id: 8,
        name: "Cough Syrup 100ml",
        price: 85,
        image: "/cough-syrup.jpg",
        category: "Cold & Cough",
        rating: 4.3,
      },
      {
        id: 9,
        name: "Vitamin C Tablets",
        price: 125,
        image: "/vitamin-c-sources.png",
        category: "Supplements",
        rating: 4.7,
      },
      {
        id: 10,
        name: "Band-Aid Pack",
        price: 55,
        image: "/band-aids.jpg",
        category: "First Aid",
        rating: 4.5,
      },
      {
        id: 11,
        name: "Antiseptic Cream",
        price: 65,
        image: "/antiseptic-cream.jpg",
        category: "First Aid",
        rating: 4.4,
      },
      {
        id: 12,
        name: "Thermometer",
        price: 299,
        image: "/digital-thermometer.png",
        category: "Medical Devices",
        rating: 4.8,
      },
    ],
    pet: [
      {
        id: 13,
        name: "Dog Food 1kg",
        price: 280,
        image: "/dog-food-variety.png",
        category: "Pet Food",
        rating: 4.6,
      },
      {
        id: 14,
        name: "Cat Litter 5kg",
        price: 220,
        image: "/cat-litter.png",
        category: "Cat Care",
        rating: 4.4,
      },
      {
        id: 15,
        name: "Pet Shampoo 200ml",
        price: 120,
        image: "/pet-shampoo-variety.png",
        category: "Grooming",
        rating: 4.5,
      },
      { id: 16, name: "Dog Toys Set", price: 180, image: "/assorted-dog-toys.png", category: "Toys", rating: 4.7 },
      {
        id: 17,
        name: "Fish Food 100g",
        price: 80,
        image: "/fish-food.png",
        category: "Fish Care",
        rating: 4.3,
      },
      {
        id: 18,
        name: "Pet Bed",
        price: 450,
        image: "/cozy-pet-bed.png",
        category: "Accessories",
        rating: 4.6,
      },
    ],
    baby: [
      {
        id: 19,
        name: "Pampers Diapers M",
        price: 350,
        image: "/baby-diapers.png",
        category: "Diapers",
        rating: 4.8,
      },
      {
        id: 20,
        name: "Baby Milk Powder",
        price: 620,
        image: "/baby-milk-powder.jpg",
        category: "Nutrition",
        rating: 4.7,
      },
      {
        id: 21,
        name: "Baby Wipes 80pcs",
        price: 125,
        image: "/baby-wipes.jpg",
        category: "Bath",
        rating: 4.6,
      },
      {
        id: 22,
        name: "Baby Shampoo 200ml",
        price: 180,
        image: "/gentle-baby-shampoo.png",
        category: "Bath",
        rating: 4.5,
      },
      { id: 23, name: "Teething Ring", price: 145, image: "/teething-ring.jpg", category: "Toys", rating: 4.4 },
      {
        id: 24,
        name: "Bottle Sterilizer",
        price: 1299,
        image: "/bottle-sterilizer.jpg",
        category: "Feeding",
        rating: 4.7,
      },
    ],
    beauty: [
      {
        id: 25,
        name: "Face Moisturizer 50ml",
        price: 299,
        image: "/face-moisturizer.png",
        category: "Skincare",
        rating: 4.6,
      },
      {
        id: 26,
        name: "Sunscreen SPF 50",
        price: 349,
        image: "/sunscreen.png",
        category: "Skincare",
        rating: 4.7,
      },
      {
        id: 27,
        name: "Lipstick Red",
        price: 249,
        image: "/assorted-lipsticks.png",
        category: "Makeup",
        rating: 4.5,
      },
      {
        id: 28,
        name: "Hair Conditioner",
        price: 185,
        image: "/hair-conditioner.png",
        category: "Hair Care",
        rating: 4.4,
      },
      {
        id: 29,
        name: "Face Wash 100ml",
        price: 145,
        image: "/face-wash.jpg",
        category: "Skincare",
        rating: 4.6,
      },
      {
        id: 30,
        name: "Nail Polish Set",
        price: 199,
        image: "/nail-polish.jpg",
        category: "Makeup",
        rating: 4.5,
      },
    ],
    cleaning: [
      {
        id: 31,
        name: "Floor Cleaner 500ml",
        price: 65,
        image: "/floor-cleaner.jpg",
        category: "Cleaners",
        rating: 4.5,
      },
      {
        id: 32,
        name: "Dish Wash Liquid 500ml",
        price: 45,
        image: "/dish-wash.jpg",
        category: "Cleaning",
        rating: 4.6,
      },
      {
        id: 33,
        name: "Detergent Powder 1kg",
        price: 120,
        image: "/detergent-powder.jpg",
        category: "Laundry",
        rating: 4.7,
      },
      {
        id: 34,
        name: "Air Freshener Spray",
        price: 89,
        image: "/air-freshener.jpg",
        category: "Fresheners",
        rating: 4.4,
      },
      {
        id: 35,
        name: "Sponges Pack (5)",
        price: 55,
        image: "/sponges.jpg",
        category: "Cleaning",
        rating: 4.3,
      },
      {
        id: 36,
        name: "Toilet Cleaner 500ml",
        price: 50,
        image: "/toilet-cleaner.jpg",
        category: "Cleaners",
        rating: 4.5,
      },
    ],
    gaming: [
      {
        id: 37,
        name: "USB Gaming Mouse",
        price: 599,
        image: "/gaming-mouse.jpg",
        category: "Peripherals",
        rating: 4.6,
      },
      {
        id: 38,
        name: "Mechanical Keyboard",
        price: 1299,
        image: "/mechanical-keyboard.jpg",
        category: "Peripherals",
        rating: 4.8,
      },
      {
        id: 39,
        name: "Gaming Headset",
        price: 1899,
        image: "/gaming-headset.jpg",
        category: "Audio",
        rating: 4.7,
      },
      {
        id: 40,
        name: "Mouse Pad XL",
        price: 299,
        image: "/mouse-pad.jpg",
        category: "Accessories",
        rating: 4.5,
      },
      {
        id: 41,
        name: "RGB LED Strip",
        price: 399,
        image: "/rgb-led-strip.jpg",
        category: "Lighting",
        rating: 4.4,
      },
      {
        id: 42,
        name: "Game Controller",
        price: 2499,
        image: "/game-controller.jpg",
        category: "Controllers",
        rating: 4.7,
      },
    ],
    electronics: [
      {
        id: 43,
        name: "USB-C Cable 2m",
        price: 199,
        image: "/usb-c-cable.jpg",
        category: "Cables",
        rating: 4.6,
      },
      {
        id: 44,
        name: "Phone Charger 65W",
        price: 899,
        image: "/phone-charger.jpg",
        category: "Chargers",
        rating: 4.7,
      },
      {
        id: 45,
        name: "Power Bank 20000mAh",
        price: 1299,
        image: "/power-bank.jpg",
        category: "Power",
        rating: 4.8,
      },
      {
        id: 46,
        name: "Wireless Earbuds",
        price: 1999,
        image: "/wireless-earbuds.jpg",
        category: "Audio",
        rating: 4.7,
      },
      {
        id: 47,
        name: "Screen Protector Pack",
        price: 149,
        image: "/screen-protector.jpg",
        category: "Accessories",
        rating: 4.4,
      },
      {
        id: 48,
        name: "Phone Stand",
        price: 299,
        image: "/phone-stand.jpg",
        category: "Accessories",
        rating: 4.5,
      },
    ],
  }

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id)
      if (existingItem) {
        return prevItems.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prevItems, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCartItems((prevItems) => prevItems.map((item) => (item.id === productId ? { ...item, quantity } : item)))
  }

  const handleCheckout = () => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems))
    router.push("/checkout")
  }

  const handleLogout = () => {
    localStorage.removeItem("user")
    setUser(null)
  }

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("cart", JSON.stringify(cartItems))
    }
  }, [cartItems, isLoading])

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header
        cartCount={cartItems.length}
        onCartClick={() => setIsCartOpen(!isCartOpen)}
        user={user}
        onLogout={handleLogout}
      />

      <div className="sticky top-16 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-accent" />
            <span className="font-medium">Delivery in 10 minutes</span>
            <span className="text-muted-foreground">|</span>
            <button className="text-accent hover:underline">Select Location</button>
          </div>
        </div>
      </div>

      <div className="flex gap-0 lg:gap-4 max-w-7xl mx-auto w-full p-0 lg:p-4 flex-1">
        {/* Products section */}
        <div className="flex-1 px-4 lg:px-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="p-6 bg-gradient-to-br from-teal-500 to-teal-600 text-white rounded-xl overflow-hidden">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold mb-2">Pharmacy at your doorstep!</h3>
                  <p className="text-sm opacity-90">Cough syrups, pain relief sprays & more</p>
                  <Button size="sm" className="mt-4 bg-white text-teal-600 hover:bg-gray-100">
                    Order Now
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-yellow-400 to-yellow-500 text-black rounded-xl">
              <div>
                <h3 className="text-xl font-bold mb-2">Pet Care supplies in minutes</h3>
                <p className="text-sm opacity-90">Food, treats, toys & more</p>
                <Button size="sm" className="mt-4 bg-black text-yellow-400 hover:bg-gray-800">
                  Order Now
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-blue-300 to-blue-400 text-black rounded-xl">
              <div>
                <h3 className="text-xl font-bold mb-2">No time for a diaper run?</h3>
                <p className="text-sm opacity-90">Get baby care essentials in minutes</p>
                <Button size="sm" className="mt-4 bg-black text-blue-300 hover:bg-gray-800">
                  Order Now
                </Button>
              </div>
            </Card>
          </div>

          <div className="mb-8 overflow-x-auto pb-2">
            <div className="flex gap-2 md:gap-4">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap transition font-medium text-sm ${
                    selectedCategory === cat.id
                      ? "bg-accent text-accent-foreground"
                      : "bg-card border border-border hover:border-accent"
                  }`}
                >
                  <span className="mr-2">{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">{categories.find((c) => c.id === selectedCategory)?.name}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products[selectedCategory]?.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          </div>
        </div>

        {isCartOpen && (
          <div className="hidden lg:flex w-full lg:w-96 sticky top-32 h-fit rounded-xl overflow-hidden border border-border shadow-lg">
            <Cart
              cartItems={cartItems}
              onRemove={removeFromCart}
              onUpdateQuantity={updateQuantity}
              onCheckout={handleCheckout}
              isLoggedIn={!!user}
            />
          </div>
        )}
      </div>

      {isCartOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsCartOpen(false)} />
          <div className="absolute inset-y-0 right-0 w-full max-w-sm bg-background rounded-l-2xl shadow-2xl animate-in slide-in-from-right-full">
            <Cart
              cartItems={cartItems}
              onRemove={removeFromCart}
              onUpdateQuantity={updateQuantity}
              onCheckout={handleCheckout}
              isLoggedIn={!!user}
              onClose={() => setIsCartOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Footer component */}
      <Footer />
    </main>
  )
}

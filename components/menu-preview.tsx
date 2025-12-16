"use client"

import Image from "next/image"
import { X, Star, Clock, MapPin, Flame, Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import type { Restaurant, MenuItem } from "@/lib/data"
import { useState } from "react"

interface MenuPreviewProps {
  restaurant: Restaurant
  onClose: () => void
}

export function MenuPreview({ restaurant, onClose }: MenuPreviewProps) {
  const [cart, setCart] = useState<Record<string, number>>({})

  const addToCart = (itemId: string) => {
    setCart((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }))
  }

  const removeFromCart = (itemId: string) => {
    setCart((prev) => {
      const newCart = { ...prev }
      if (newCart[itemId] > 1) {
        newCart[itemId]--
      } else {
        delete newCart[itemId]
      }
      return newCart
    })
  }

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0)
  const totalPrice = restaurant.menu.reduce((total, item) => {
    return total + (cart[item.id] || 0) * item.price
  }, 0)

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm animate-in fade-in-0">
      <div className="fixed inset-y-0 right-0 w-full max-w-lg bg-card shadow-2xl animate-in slide-in-from-right">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="relative">
            <div className="relative h-48 md:h-56">
              <Image src={restaurant.image || "/placeholder.svg"} alt={restaurant.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </div>

            <Button
              variant="secondary"
              size="icon"
              onClick={onClose}
              className="absolute top-4 right-4 rounded-full bg-white/90 hover:bg-white"
            >
              <X className="w-4 h-4" />
            </Button>

            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h2 className="text-2xl font-bold mb-1">{restaurant.name}</h2>
              <p className="text-white/80 text-sm mb-3">{restaurant.cuisine.join(", ")}</p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1 bg-green-500/20 text-green-400 px-2 py-1 rounded-md">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="font-semibold">{restaurant.rating}</span>
                  <span className="text-white/60">({restaurant.reviewCount})</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  <span>{restaurant.deliveryTime}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  <span>{restaurant.city}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <ScrollArea className="flex-1 p-4">
            <h3 className="font-semibold text-lg mb-4">Menu</h3>
            <div className="space-y-4">
              {restaurant.menu.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  quantity={cart[item.id] || 0}
                  onAdd={() => addToCart(item.id)}
                  onRemove={() => removeFromCart(item.id)}
                />
              ))}
            </div>
          </ScrollArea>

          {/* Cart Footer */}
          {totalItems > 0 && (
            <>
              <Separator />
              <div className="p-4 bg-card">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-semibold">
                      {totalItems} item{totalItems > 1 ? "s" : ""}
                    </p>
                    <p className="text-2xl font-bold text-primary">₹{totalPrice}</p>
                  </div>
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
                    Checkout
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function MenuItemCard({
  item,
  quantity,
  onAdd,
  onRemove,
}: {
  item: MenuItem
  quantity: number
  onAdd: () => void
  onRemove: () => void
}) {
  return (
    <div className="flex gap-4 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors">
      <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0">
        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div className="flex items-center gap-2">
            {item.isVeg ? (
              <div className="w-4 h-4 border-2 border-green-500 rounded-sm flex items-center justify-center">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
              </div>
            ) : (
              <div className="w-4 h-4 border-2 border-red-500 rounded-sm flex items-center justify-center">
                <div className="w-2 h-2 bg-red-500 rounded-full" />
              </div>
            )}
            <h4 className="font-medium truncate">{item.name}</h4>
          </div>
          {item.isBestseller && (
            <Badge variant="secondary" className="shrink-0 text-xs bg-accent/50 text-accent-foreground">
              <Flame className="w-3 h-3 mr-1" />
              Bestseller
            </Badge>
          )}
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{item.description}</p>

        <div className="flex items-center justify-between">
          <span className="font-semibold">₹{item.price}</span>

          {quantity === 0 ? (
            <Button
              size="sm"
              variant="outline"
              onClick={onAdd}
              className="h-8 px-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          ) : (
            <div className="flex items-center gap-2 bg-primary rounded-lg">
              <Button
                size="icon"
                variant="ghost"
                onClick={onRemove}
                className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="font-semibold text-primary-foreground w-4 text-center">{quantity}</span>
              <Button
                size="icon"
                variant="ghost"
                onClick={onAdd}
                className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

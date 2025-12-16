"use client"

import Image from "next/image"
import { Star, Clock, Leaf, BadgePercent } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Restaurant } from "@/lib/data"

interface RestaurantCardProps {
  restaurant: Restaurant
  onSelect: (restaurant: Restaurant) => void
}

export function RestaurantCard({ restaurant, onSelect }: RestaurantCardProps) {
  return (
    <Card
      className="group cursor-pointer overflow-hidden border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1"
      onClick={() => onSelect(restaurant)}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={restaurant.image || "/placeholder.svg"}
          alt={restaurant.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {restaurant.isPromoted && (
          <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
            <BadgePercent className="w-3 h-3 mr-1" />
            Promoted
          </Badge>
        )}

        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-semibold text-lg text-white truncate">{restaurant.name}</h3>
          <p className="text-white/80 text-sm truncate">{restaurant.cuisine.join(", ")}</p>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <div className="flex items-center gap-1 bg-green-500/10 text-green-600 px-2 py-0.5 rounded-md">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="font-semibold text-sm">{restaurant.rating}</span>
            </div>
            <span className="text-xs text-muted-foreground">({restaurant.reviewCount.toLocaleString()})</span>
          </div>
          <span className="text-sm font-medium text-muted-foreground">{restaurant.priceRange}</span>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Leaf className="w-4 h-4 text-green-500" />
            <span>Pure Veg Options</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

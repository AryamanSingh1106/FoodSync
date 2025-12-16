"use client"

import { RestaurantCard } from "./restaurant-card"
import type { Restaurant } from "@/lib/data"

interface RestaurantGridProps {
  restaurants: Restaurant[]
  onSelectRestaurant: (restaurant: Restaurant) => void
}

export function RestaurantGrid({ restaurants, onSelectRestaurant }: RestaurantGridProps) {
  if (restaurants.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🍽️</div>
        <h3 className="text-xl font-semibold mb-2">No restaurants found</h3>
        <p className="text-muted-foreground">Try adjusting your filters or search query</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {restaurants.map((restaurant, index) => (
        <div
          key={restaurant.id}
          className="animate-in fade-in-0 slide-in-from-bottom-4"
          style={{ animationDelay: `${index * 50}ms`, animationFillMode: "both" }}
        >
          <RestaurantCard restaurant={restaurant} onSelect={onSelectRestaurant} />
        </div>
      ))}
    </div>
  )
}

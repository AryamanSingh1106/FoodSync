"use client"

import { useState, useMemo } from "react"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { CuisineFilter } from "@/components/cuisine-filter"
import { RestaurantGrid } from "@/components/restaurant-grid"
import { MenuPreview } from "@/components/menu-preview"
import { Chatbot } from "@/components/chatbot"
import { Footer } from "@/components/footer"
import { restaurants, type Restaurant } from "@/lib/data"

export default function Home() {
  const [selectedCity, setSelectedCity] = useState("All Cities")
  const [selectedCuisine, setSelectedCuisine] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null)

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesCity = selectedCity === "All Cities" || restaurant.city === selectedCity
      const matchesCuisine =
        selectedCuisine === "All" ||
        restaurant.cuisine.some((c) => c.toLowerCase().includes(selectedCuisine.toLowerCase()))
      const matchesSearch =
        searchQuery === "" ||
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()))

      return matchesCity && matchesCuisine && matchesSearch
    })
  }, [selectedCity, selectedCuisine, searchQuery])

  return (
    <main className="min-h-screen bg-background">
      <Navbar
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <HeroSection searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <CuisineFilter selectedCuisine={selectedCuisine} onCuisineChange={setSelectedCuisine} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">
              {selectedCity === "All Cities" ? "All Restaurants" : `Restaurants in ${selectedCity}`}
            </h2>
            <p className="text-muted-foreground">
              {filteredRestaurants.length} restaurant{filteredRestaurants.length !== 1 ? "s" : ""} found
            </p>
          </div>
        </div>

        <RestaurantGrid restaurants={filteredRestaurants} onSelectRestaurant={setSelectedRestaurant} />
      </section>

      <Footer />

      {selectedRestaurant && (
        <MenuPreview restaurant={selectedRestaurant} onClose={() => setSelectedRestaurant(null)} />
      )}

      <Chatbot />
    </main>
  )
}

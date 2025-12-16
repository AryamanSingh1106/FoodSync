"use client"

import { cuisineTypes } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

interface CuisineFilterProps {
  selectedCuisine: string
  onCuisineChange: (cuisine: string) => void
}

export function CuisineFilter({ selectedCuisine, onCuisineChange }: CuisineFilterProps) {
  const cuisineIcons: Record<string, string> = {
    All: "🍽️",
    Indian: "🍛",
    Chinese: "🥡",
    Italian: "🍕",
    Japanese: "🍱",
    Mexican: "🌮",
    Thai: "🍜",
    Continental: "🥗",
    "Fast Food": "🍔",
  }

  return (
    <section className="border-b border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-2">
            {cuisineTypes.map((cuisine) => (
              <Button
                key={cuisine}
                variant={selectedCuisine === cuisine ? "default" : "outline"}
                size="sm"
                onClick={() => onCuisineChange(cuisine)}
                className={`rounded-full shrink-0 transition-all duration-300 ${
                  selectedCuisine === cuisine
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "hover:bg-primary/10 hover:border-primary/50"
                }`}
              >
                <span className="mr-1.5">{cuisineIcons[cuisine]}</span>
                {cuisine}
              </Button>
            ))}
          </div>
          <ScrollBar orientation="horizontal" className="invisible" />
        </ScrollArea>
      </div>
    </section>
  )
}

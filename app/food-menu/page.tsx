"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { ShoppingCart, Clock, Info, Filter } from "lucide-react"

export default function FoodMenuPage() {
  const [filter, setFilter] = useState<"all" | "vegetarian" | "non-vegetarian">("all")
  const [selectedItems, setSelectedItems] = useState<{ [key: number]: { date: string; meal: string } }>({})

  const menuItems = [
    {
      id: 1,
      name: "GOBI CHILLI",
      price: 40,
      image: "/placeholder.svg?height=200&width=200",
      category: "Vegetarian",
      defaultMeal: "lunch",
    },
    {
      id: 2,
      name: "CHICKEN GRAVY",
      price: 80,
      image: "/placeholder.svg?height=200&width=200",
      category: "Non-Vegetarian",
      defaultMeal: "lunch",
    },
    {
      id: 3,
      name: "MUSHROOM MANCHURIAN",
      price: 60,
      image: "/placeholder.svg?height=200&width=200",
      category: "Vegetarian",
      defaultMeal: "dinner",
    },
    {
      id: 4,
      name: "OMELETTE",
      price: 10,
      image: "/placeholder.svg?height=200&width=200",
      category: "Vegetarian",
      defaultMeal: "breakfast",
    },
  ]

  const filteredItems = menuItems.filter((item) => {
    if (filter === "all") return true
    if (filter === "vegetarian") return item.category === "Vegetarian"
    if (filter === "non-vegetarian") return item.category === "Non-Vegetarian"
    return true
  })

  const handleAddItem = (itemId: number) => {
    setSelectedItems((prev) => ({
      ...prev,
      [itemId]: {
        date: new Date().toISOString().split("T")[0],
        meal: menuItems.find((item) => item.id === itemId)?.defaultMeal || "lunch",
      },
    }))
  }

  const handleMealChange = (itemId: number, meal: string) => {
    setSelectedItems((prev) => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        meal,
      },
    }))
  }

  const handleDateChange = (itemId: number, date: string) => {
    setSelectedItems((prev) => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        date,
      },
    }))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Food Menu</h1>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            className="flex items-center gap-2"
          >
            <Filter className="w-4 h-4" />
            All Items ({menuItems.length})
          </Button>
          <Button
            variant={filter === "vegetarian" ? "default" : "outline"}
            onClick={() => setFilter("vegetarian")}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white"
          >
            🥬 Vegetarian ({menuItems.filter((item) => item.category === "Vegetarian").length})
          </Button>
          <Button
            variant={filter === "non-vegetarian" ? "default" : "outline"}
            onClick={() => setFilter("non-vegetarian")}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white"
          >
            🍖 Non-Vegetarian ({menuItems.filter((item) => item.category === "Non-Vegetarian").length})
          </Button>
        </div>

        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <Info className="w-5 h-5" />
            <span className="font-medium">Important Notice</span>
          </div>
          <p className="text-gray-600 text-sm">
            Egg token breakfast request by 9 PM the day before. Lunch request by 9 AM. Dinner request by 2 PM.
          </p>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <Card key={item.id} className="border-0 glass-card overflow-hidden">
            <CardHeader className="pb-4">
              <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4">
                <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                <Badge
                  className={`absolute top-3 right-3 ${
                    item.category === "Vegetarian" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                  }`}
                >
                  {item.category}
                </Badge>
              </div>
              <CardTitle className="text-lg font-bold text-center">{item.name}</CardTitle>
              <div className="text-center">
                <span className="text-2xl font-bold text-blue-600">₹{item.price}</span>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {!selectedItems[item.id] ? (
                <Button onClick={() => handleAddItem(item.id)} className="w-full bg-blue-600 hover:bg-blue-700">
                  Add
                </Button>
              ) : (
                <>
                  <Select
                    value={selectedItems[item.id]?.date || ""}
                    onValueChange={(value) => handleDateChange(item.id, value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Date" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={new Date().toISOString().split("T")[0]}>Today</SelectItem>
                      <SelectItem value={new Date(Date.now() + 86400000).toISOString().split("T")[0]}>
                        Tomorrow
                      </SelectItem>
                    </SelectContent>
                  </Select>

                  <RadioGroup
                    value={selectedItems[item.id]?.meal || item.defaultMeal}
                    onValueChange={(value) => handleMealChange(item.id, value)}
                    className="space-y-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="breakfast" id={`breakfast-${item.id}`} />
                      <Label htmlFor={`breakfast-${item.id}`}>Breakfast</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="lunch" id={`lunch-${item.id}`} />
                      <Label htmlFor={`lunch-${item.id}`}>Lunch</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="dinner" id={`dinner-${item.id}`} />
                      <Label htmlFor={`dinner-${item.id}`}>Dinner</Label>
                    </div>
                  </RadioGroup>

                  <Button className="w-full bg-slate-800 hover:bg-slate-900">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Buy
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No items message */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-2">No items found</div>
          <p className="text-gray-500">Try adjusting your filter selection</p>
        </div>
      )}

      {/* Order Summary */}
      {Object.keys(selectedItems).length > 0 && (
        <div className="mt-12 glass-card rounded-2xl p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            Order Summary
          </h2>
          <div className="space-y-3">
            {Object.entries(selectedItems).map(([itemId, details]) => {
              const item = menuItems.find((i) => i.id === Number.parseInt(itemId))
              if (!item) return null

              return (
                <div
                  key={itemId}
                  className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0"
                >
                  <div>
                    <span className="font-medium">{item.name}</span>
                    <div className="text-sm text-gray-600 flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      {details.meal} • {details.date}
                    </div>
                  </div>
                  <span className="font-bold text-blue-600">₹{item.price}</span>
                </div>
              )
            })}
            <div className="pt-3 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold">Total</span>
                <span className="text-xl font-bold text-blue-600">
                  ₹
                  {Object.keys(selectedItems).reduce((total, itemId) => {
                    const item = menuItems.find((i) => i.id === Number.parseInt(itemId))
                    return total + (item?.price || 0)
                  }, 0)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

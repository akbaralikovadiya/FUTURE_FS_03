"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

export function ProductFilters() {
  const [expandedSections, setExpandedSections] = useState<string[]>(["gender", "category", "price"])

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => (prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]))
  }

  const isExpanded = (section: string) => expandedSections.includes(section)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-black uppercase mb-4">Filters</h2>
      </div>

      {/* Gender Filter */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("gender")}
          className="flex w-full items-center justify-between text-left font-semibold mb-3"
        >
          Gender
          {isExpanded("gender") ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {isExpanded("gender") && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox id="men" />
              <Label htmlFor="men" className="cursor-pointer font-normal">
                Men
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="women" />
              <Label htmlFor="women" className="cursor-pointer font-normal">
                Women
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="unisex" />
              <Label htmlFor="unisex" className="cursor-pointer font-normal">
                Unisex
              </Label>
            </div>
          </div>
        )}
      </div>

      {/* Category Filter */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("category")}
          className="flex w-full items-center justify-between text-left font-semibold mb-3"
        >
          Category
          {isExpanded("category") ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {isExpanded("category") && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox id="running" />
              <Label htmlFor="running" className="cursor-pointer font-normal">
                Running
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="basketball" />
              <Label htmlFor="basketball" className="cursor-pointer font-normal">
                Basketball
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="training" />
              <Label htmlFor="training" className="cursor-pointer font-normal">
                Training & Gym
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="lifestyle" />
              <Label htmlFor="lifestyle" className="cursor-pointer font-normal">
                Lifestyle
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="soccer" />
              <Label htmlFor="soccer" className="cursor-pointer font-normal">
                Soccer
              </Label>
            </div>
          </div>
        )}
      </div>

      {/* Price Filter */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("price")}
          className="flex w-full items-center justify-between text-left font-semibold mb-3"
        >
          Price
          {isExpanded("price") ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {isExpanded("price") && (
          <div className="space-y-4">
            <Slider defaultValue={[50, 300]} max={500} step={10} className="py-4" />
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>$50</span>
              <span>$300</span>
            </div>
          </div>
        )}
      </div>

      {/* Size Filter */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("size")}
          className="flex w-full items-center justify-between text-left font-semibold mb-3"
        >
          Size
          {isExpanded("size") ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {isExpanded("size") && (
          <div className="grid grid-cols-3 gap-2">
            {["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5"].map((size) => (
              <Button
                key={size}
                variant="outline"
                size="sm"
                className="font-semibold hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                {size}
              </Button>
            ))}
          </div>
        )}
      </div>

      {/* Color Filter */}
      <div className="border-t border-border pt-4">
        <button
          onClick={() => toggleSection("color")}
          className="flex w-full items-center justify-between text-left font-semibold mb-3"
        >
          Color
          {isExpanded("color") ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {isExpanded("color") && (
          <div className="grid grid-cols-6 gap-3">
            {[
              { name: "Black", color: "bg-[oklch(0.11_0_0)]" },
              { name: "White", color: "bg-[oklch(1_0_0)]" },
              { name: "Red", color: "bg-[oklch(0.55_0.22_25)]" },
              { name: "Blue", color: "bg-[oklch(0.45_0.15_250)]" },
              { name: "Green", color: "bg-[oklch(0.5_0.15_145)]" },
              { name: "Yellow", color: "bg-[oklch(0.85_0.15_100)]" },
              { name: "Orange", color: "bg-[oklch(0.65_0.2_60)]" },
              { name: "Purple", color: "bg-[oklch(0.45_0.18_300)]" },
              { name: "Pink", color: "bg-[oklch(0.7_0.18_350)]" },
              { name: "Brown", color: "bg-[oklch(0.4_0.08_60)]" },
              { name: "Grey", color: "bg-[oklch(0.5_0_0)]" },
              { name: "Beige", color: "bg-[oklch(0.8_0.05_80)]" },
            ].map((color) => (
              <button
                key={color.name}
                className={`h-10 w-10 border-2 border-border hover:border-foreground transition-colors ${color.color}`}
                title={color.name}
              >
                <span className="sr-only">{color.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

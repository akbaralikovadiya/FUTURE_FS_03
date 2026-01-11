"use client"

import { useState } from "react"
import { Heart, ShoppingBag, Truck, RotateCcw, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

interface ProductDetailsProps {
  productId: string
}

const productData = {
  id: 1,
  name: "Air Velocity Elite",
  category: "Men's Running Shoes",
  price: 180,
  description:
    "Engineered for speed and designed for distance runners, the Air Velocity Elite delivers unparalleled responsiveness with revolutionary cushioning technology. The streamlined upper provides a secure, sock-like fit while the carbon fiber plate propels you forward with every stride.",
  colors: [
    {
      id: 1,
      name: "Midnight Black",
      value: "bg-[oklch(0.11_0_0)]",
      images: ["/modern-white-and-black-running-shoe-product-shot.jpg"],
    },
    {
      id: 2,
      name: "Pure White",
      value: "bg-[oklch(1_0_0)]",
      images: ["/modern-white-and-black-running-shoe-product-shot.jpg"],
    },
    {
      id: 3,
      name: "Electric Blue",
      value: "bg-[oklch(0.45_0.15_250)]",
      images: ["/road-running-shoe-blue-product-shot.jpg"],
    },
    {
      id: 4,
      name: "Volt Yellow",
      value: "bg-[oklch(0.85_0.15_100)]",
      images: ["/sprint-track-spikes-neon-yellow-product-photograph.jpg"],
    },
  ],
  sizes: ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13"],
  features: [
    "Carbon fiber plate for explosive energy return",
    "ZoomX foam cushioning for lightweight responsiveness",
    "Vaporweave upper for breathability and support",
    "Anatomical fit for natural foot movement",
    "Designed for race day performance",
  ],
}

export function ProductDetails({ productId }: ProductDetailsProps) {
  const [selectedColor, setSelectedColor] = useState(productData.colors[0])
  const [selectedSize, setSelectedSize] = useState("")
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <div className="mx-auto max-w-[1920px] px-8 py-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden bg-secondary">
            <img
              src={selectedColor.images[0] || "/placeholder.svg"}
              alt={productData.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2].map((index) => (
              <div key={index} className="aspect-square overflow-hidden bg-secondary">
                <img
                  src={selectedColor.images[0] || "/placeholder.svg"}
                  alt={`${productData.name} view ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide">{productData.category}</p>
            <h1 className="mb-4 text-4xl font-black uppercase tracking-tight lg:text-5xl">{productData.name}</h1>
            <p className="text-3xl font-bold">${productData.price}</p>
          </div>

          {/* Color Selection */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold">Select Color</h3>
              <span className="text-sm text-muted-foreground">{selectedColor.name}</span>
            </div>
            <div className="flex gap-3">
              {productData.colors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => setSelectedColor(color)}
                  className={`h-12 w-12 border-2 transition-all ${
                    selectedColor.id === color.id
                      ? "border-foreground scale-110"
                      : "border-border hover:border-muted-foreground"
                  } ${color.value}`}
                  title={color.name}
                >
                  <span className="sr-only">{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold">Select Size</h3>
              <button className="text-sm underline underline-offset-4">Size Guide</button>
            </div>
            <RadioGroup value={selectedSize} onValueChange={setSelectedSize}>
              <div className="grid grid-cols-4 gap-2">
                {productData.sizes.map((size) => (
                  <div key={size}>
                    <RadioGroupItem value={size} id={`size-${size}`} className="peer sr-only" />
                    <Label
                      htmlFor={`size-${size}`}
                      className="flex cursor-pointer items-center justify-center border-2 border-border bg-transparent py-3 font-semibold hover:border-foreground peer-data-[state=checked]:border-foreground peer-data-[state=checked]:bg-foreground peer-data-[state=checked]:text-background transition-all"
                    >
                      {size}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          </div>

          {/* Add to Cart */}
          <div className="space-y-3">
            <Button size="lg" className="w-full rounded-full py-6 text-base font-semibold" disabled={!selectedSize}>
              <ShoppingBag className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full rounded-full py-6 text-base font-semibold bg-transparent"
              onClick={() => setIsFavorite(!isFavorite)}
            >
              <Heart className={`mr-2 h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
              Favorite
            </Button>
          </div>

          {/* Product Description */}
          <div className="border-t border-border pt-6">
            <h3 className="mb-3 text-lg font-bold">Product Information</h3>
            <p className="leading-relaxed text-muted-foreground">{productData.description}</p>
          </div>

          {/* Features */}
          <div className="border-t border-border pt-6">
            <h3 className="mb-3 text-lg font-bold">Key Features</h3>
            <ul className="space-y-2">
              {productData.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-foreground" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Delivery & Returns */}
          <div className="space-y-4 border-t border-border pt-6">
            <div className="flex gap-4">
              <Truck className="h-6 w-6 flex-shrink-0" />
              <div>
                <h4 className="font-semibold">Free Delivery</h4>
                <p className="text-sm text-muted-foreground">On orders over $150</p>
              </div>
            </div>
            <div className="flex gap-4">
              <RotateCcw className="h-6 w-6 flex-shrink-0" />
              <div>
                <h4 className="font-semibold">Free Returns</h4>
                <p className="text-sm text-muted-foreground">Within 60 days</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Shield className="h-6 w-6 flex-shrink-0" />
              <div>
                <h4 className="font-semibold">2-Year Warranty</h4>
                <p className="text-sm text-muted-foreground">Manufacturing defects covered</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

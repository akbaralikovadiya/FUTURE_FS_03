import Link from "next/link"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

const products = [
  {
    id: 1,
    name: "Air Velocity Elite",
    category: "Men's Running Shoes",
    price: 180,
    colors: 4,
    image: "/modern-white-and-black-running-shoe-product-shot.jpg",
    tag: "Just In",
  },
  {
    id: 2,
    name: "Court Vision Pro",
    category: "Basketball Shoes",
    price: 150,
    colors: 3,
    image: "/basketball-sneaker-red-and-black-product-photograp.jpg",
    tag: "Best Seller",
  },
  {
    id: 3,
    name: "Flex Trainer 5",
    category: "Training Shoes",
    price: 120,
    colors: 5,
    image: "/athletic-training-shoe-grey-product-shot.jpg",
    tag: null,
  },
  {
    id: 4,
    name: "Sprint Max",
    category: "Track & Field",
    price: 200,
    colors: 2,
    image: "/sprint-track-spikes-neon-yellow-product-photograph.jpg",
    tag: "New",
  },
  {
    id: 5,
    name: "Urban Walker",
    category: "Lifestyle Shoes",
    price: 110,
    colors: 6,
    image: "/casual-lifestyle-sneaker-white-product-shot.jpg",
    tag: null,
  },
  {
    id: 6,
    name: "React Infinity",
    category: "Women's Running Shoes",
    price: 160,
    colors: 4,
    image: "/womens-running-shoe-pink-product-shot.jpg",
    tag: "Sustainable",
  },
  {
    id: 7,
    name: "Zoom Freak",
    category: "Basketball Shoes",
    price: 140,
    colors: 3,
    image: "/high-top-basketball-shoe-green-product-shot.jpg",
    tag: null,
  },
  {
    id: 8,
    name: "Metcon 8",
    category: "Training & Gym",
    price: 150,
    colors: 5,
    image: "/training-shoe-black-orange-product-shot.jpg",
    tag: null,
  },
  {
    id: 9,
    name: "Pegasus 40",
    category: "Men's Road Running",
    price: 130,
    colors: 8,
    image: "/road-running-shoe-blue-product-shot.jpg",
    tag: "Best Seller",
  },
  {
    id: 10,
    name: "Air Max 270",
    category: "Lifestyle Shoes",
    price: 150,
    colors: 10,
    image: "/air-max-style-shoe-colorful-product-shot.jpg",
    tag: null,
  },
  {
    id: 11,
    name: "Structure 25",
    category: "Women's Road Running",
    price: 140,
    colors: 4,
    image: "/stability-running-shoe-purple-product-shot.jpg",
    tag: null,
  },
  {
    id: 12,
    name: "Mercurial Vapor",
    category: "Soccer Cleats",
    price: 220,
    colors: 3,
    image: "/soccer-cleat-neon-product-shot.jpg",
    tag: "Just In",
  },
]

export function ProductGrid() {
  return (
    <div>
      {/* Sort and filter bar */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">156 Results</p>
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold">Sort By</span>
          <select className="border border-border bg-background px-4 py-2 text-sm font-medium">
            <option>Featured</option>
            <option>Newest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <div key={product.id} className="group relative">
            <Link href={`/product/${product.id}`}>
              <div className="relative mb-4 aspect-square overflow-hidden bg-secondary">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.tag && (
                  <div className="absolute left-4 top-4 bg-background px-3 py-1 text-xs font-bold uppercase">
                    {product.tag}
                  </div>
                )}
              </div>
            </Link>

            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
            >
              <Heart className="h-5 w-5" />
            </Button>

            <div className="space-y-1">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <p className="text-sm font-semibold uppercase text-muted-foreground">{product.category}</p>
                  <Link href={`/product/${product.id}`}>
                    <h3 className="font-bold group-hover:text-muted-foreground transition-colors">{product.name}</h3>
                  </Link>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                {product.colors} {product.colors === 1 ? "Color" : "Colors"}
              </p>
              <p className="font-bold">${product.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Load more */}
      <div className="mt-12 text-center">
        <Button variant="outline" size="lg" className="rounded-full px-8 font-semibold bg-transparent">
          Load More Products
        </Button>
      </div>
    </div>
  )
}

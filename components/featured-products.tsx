import Link from "next/link"
import { Button } from "@/components/ui/button"

const featuredProducts = [
  {
    id: 1,
    name: "Air Velocity Elite",
    category: "Running Shoes",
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
]

export function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-[1920px] px-8 py-16">
      <div className="mb-12">
        <h2 className="text-2xl font-black uppercase tracking-tight mb-2">Featured</h2>
        <p className="text-muted-foreground">Our latest drops and best sellers</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredProducts.map((product) => (
          <Link key={product.id} href={`/product/${product.id}`} className="group">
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
            <div className="space-y-1">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-sm text-muted-foreground uppercase">{product.category}</p>
                  <h3 className="font-bold text-base group-hover:text-muted-foreground transition-colors">
                    {product.name}
                  </h3>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                {product.colors} {product.colors === 1 ? "Color" : "Colors"}
              </p>
              <p className="font-bold text-base">${product.price}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link href="/products">
          <Button variant="outline" size="lg" className="rounded-full px-8 font-semibold bg-transparent">
            View All Products
          </Button>
        </Link>
      </div>
    </section>
  )
}

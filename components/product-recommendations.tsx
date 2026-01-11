import Link from "next/link"

const recommendations = [
  {
    id: 2,
    name: "Court Vision Pro",
    category: "Basketball Shoes",
    price: 150,
    image: "/basketball-sneaker-red-and-black-product-photograp.jpg",
  },
  {
    id: 3,
    name: "Flex Trainer 5",
    category: "Training Shoes",
    price: 120,
    image: "/athletic-training-shoe-grey-product-shot.jpg",
  },
  {
    id: 5,
    name: "Urban Walker",
    category: "Lifestyle Shoes",
    price: 110,
    image: "/casual-lifestyle-sneaker-white-product-shot.jpg",
  },
  {
    id: 9,
    name: "Pegasus 40",
    category: "Running Shoes",
    price: 130,
    image: "/road-running-shoe-blue-product-shot.jpg",
  },
]

export function ProductRecommendations() {
  return (
    <section className="mx-auto max-w-[1920px] border-t border-border px-8 py-16">
      <h2 className="mb-8 text-2xl font-black uppercase tracking-tight">You Might Also Like</h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {recommendations.map((product) => (
          <Link key={product.id} href={`/product/${product.id}`} className="group">
            <div className="relative mb-4 aspect-square overflow-hidden bg-secondary">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold uppercase text-muted-foreground">{product.category}</p>
              <h3 className="font-bold group-hover:text-muted-foreground transition-colors">{product.name}</h3>
              <p className="font-bold">${product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

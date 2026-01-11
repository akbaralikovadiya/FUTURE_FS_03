import Link from "next/link"

const categories = [
  {
    title: "Men's",
    image: "/male-athlete-training-in-athletic-wear.jpg",
    link: "/products",
  },
  {
    title: "Women's",
    image: "/female-athlete-running-in-sportswear.jpg",
    link: "/products",
  },
  {
    title: "Kids'",
    image: "/kids-playing-sports-in-athletic-gear.jpg",
    link: "/products",
  },
]

export function CategoryShowcase() {
  return (
    <section className="mx-auto max-w-[1920px] px-8 py-16">
      <h2 className="text-2xl font-black uppercase tracking-tight mb-8">Shop by Category</h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.title}
            href={category.link}
            className="group relative aspect-[3/4] overflow-hidden bg-secondary"
          >
            <img
              src={category.image || "/placeholder.svg"}
              alt={category.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            <div className="absolute bottom-8 left-8">
              <h3 className="text-3xl font-black uppercase tracking-tight mb-2">{category.title}</h3>
              <span className="inline-flex items-center font-semibold underline underline-offset-4">Shop Now</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

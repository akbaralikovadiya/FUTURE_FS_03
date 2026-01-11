import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductGrid } from "@/components/product-grid"
import { ProductFilters } from "@/components/product-filters"

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-[1920px] px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-black uppercase tracking-tight mb-2">All Shoes</h1>
          <p className="text-muted-foreground">Showing 1-24 of 156 products</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 flex-shrink-0">
            <ProductFilters />
          </aside>
          <div className="flex-1">
            <ProductGrid />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

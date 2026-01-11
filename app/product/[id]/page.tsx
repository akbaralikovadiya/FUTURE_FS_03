import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductDetails } from "@/components/product-details"
import { ProductRecommendations } from "@/components/product-recommendations"

export default function ProductPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <ProductDetails productId={params.id} />
        <ProductRecommendations />
      </main>
      <Footer />
    </div>
  )
}

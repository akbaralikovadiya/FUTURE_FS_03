import Link from "next/link"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative w-full">
      {/* Main hero */}
      <div className="relative h-[calc(100vh-140px)] min-h-[600px] w-full overflow-hidden bg-secondary">
        <img src="/athletic-runner-in-motion-wearing-modern-sneakers-.jpg" alt="Featured athlete running" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />

        <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider">Just In</p>
          <h1 className="mb-4 text-5xl font-black uppercase tracking-tight md:text-7xl lg:text-8xl text-balance">
            Run Your World
          </h1>
          <p className="mb-8 max-w-md text-lg text-muted-foreground text-balance">
            Experience the next evolution in running performance with our revolutionary cushioning technology
          </p>
          <div className="flex gap-3">
            <Button size="lg" className="rounded-full px-8 font-semibold">
              Shop Now
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 font-semibold bg-transparent">
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Announcement banner */}
      <div className="bg-secondary py-3 text-center">
        <p className="text-sm font-medium">
          <span className="font-bold">Free Shipping</span> on orders over $150
          <Link href="/learn-more" className="ml-2 underline underline-offset-4">
            Learn more
          </Link>
        </p>
      </div>
    </section>
  )
}

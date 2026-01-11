import { Button } from "@/components/ui/button"

export function PromoBanner() {
  return (
    <section className="relative w-full bg-secondary py-24">
      <div className="mx-auto max-w-[1920px] px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24 items-center">
          <div className="order-2 lg:order-1">
            <img src="/athletic-performance-technology-close-up-innovativ.jpg" alt="Innovation technology" className="w-full" />
          </div>
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <p className="mb-4 text-sm font-bold uppercase tracking-wider">Innovation</p>
            <h2 className="mb-6 text-5xl font-black uppercase tracking-tight lg:text-6xl text-balance">
              Designed for Peak Performance
            </h2>
            <p className="mb-8 text-lg text-muted-foreground text-balance leading-relaxed">
              Revolutionary cushioning meets cutting-edge design. Experience unparalleled comfort and responsiveness in
              every stride.
            </p>
            <Button size="lg" className="rounded-full px-8 font-semibold">
              Discover the Technology
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

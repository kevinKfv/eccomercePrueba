import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-24 md:py-32 lg:py-40 bg-gradient-to-b from-muted/50 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
            Discover Your Next Favorite Product
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-[600px] mx-auto mb-8">
            Shop the latest trends with premium quality and exceptional design. Elevate your lifestyle today.
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href="/products">Shop Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8">
              <Link href="/categories">Browse Categories</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products Placeholder */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold tracking-tight mb-10 text-center">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="group relative rounded-xl border p-4 hover:shadow-lg transition-all duration-300">
              <div className="aspect-square bg-muted/40 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                <span className="text-muted-foreground/50">Image Placeholder</span>
              </div>
              <h3 className="font-semibold mb-1 text-lg">Premium Product {i}</h3>
              <p className="text-primary font-medium mb-4">$99.99</p>
              <Button className="w-full" variant="default">Add to Cart</Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

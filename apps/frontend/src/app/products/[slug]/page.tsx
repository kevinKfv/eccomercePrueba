import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AddToCartButton } from "@/components/cart/add-to-cart-button"

async function getProduct(slug: string) {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
    const res = await fetch(`${baseUrl}/api/products/${slug}`, {
        next: { revalidate: 60 }
    })

    if (!res.ok) return null
    return res.json()
}

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const product = await getProduct(slug)

    if (!product) {
        notFound()
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                {/* Product Images */}
                <div className="space-y-4">
                    <div className="relative aspect-square bg-muted/30 rounded-xl overflow-hidden">
                        {product.images[0] ? (
                            <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                                No Image
                            </div>
                        )}
                    </div>
                    {/* Thumbnails if any */}
                    {product.images.length > 1 && (
                        <div className="flex gap-4 overflow-x-auto pb-2">
                            {product.images.map((img: string, idx: number) => (
                                <div key={idx} className="relative w-20 h-20 bg-muted/30 rounded-md overflow-hidden flex-shrink-0 cursor-pointer border-2 border-transparent hover:border-primary">
                                    <img src={img} alt={`${product.name} ${idx}`} className="w-full h-full object-cover" />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Product Info */}
                <div className="flex flex-col">
                    <Badge className="w-fit mb-4" variant="secondary">{product.category.name}</Badge>
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">{product.name}</h1>

                    <div className="text-2xl font-bold text-primary mb-6">
                        ${product.price.toFixed(2)}
                    </div>

                    <p className="text-muted-foreground mb-8 whitespace-pre-line leading-relaxed">
                        {product.description}
                    </p>

                    <div className="mb-8">
                        <p className="text-sm font-medium mb-2">Availability:</p>
                        <p className="text-sm">
                            <span className={product.stock > 0 ? "text-green-600" : "text-red-600 font-semibold"}>
                                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                            </span>
                        </p>
                    </div>

                    <div className="mt-auto pt-8 border-t flex flex-col sm:flex-row gap-4">
                        <AddToCartButton product={product} />
                    </div>
                </div>

            </div>
        </div>
    )
}

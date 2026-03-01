import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

// Note: Replaced Prisma call with fetch to Backend API
async function getProducts(query: string, categoryId: string, page: string) {
    const params = new URLSearchParams()
    if (query) params.append('q', query)
    if (categoryId) params.append('category', categoryId)
    if (page) params.append('page', page)

    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
    const res = await fetch(`${baseUrl}/api/products?${params.toString()}`, {
        next: { revalidate: 60 } // Cache for 60 seconds
    })

    if (!res.ok) return { products: [], total: 0 }
    return res.json()
}

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string; category?: string; page?: string }>
}) {
    const params = await searchParams
    const query = params.q || ""
    const categoryId = params.category || ""
    const page = params.page || "1"
    const take = 12

    const { products, total } = await getProducts(query, categoryId, page)

    return (
        <div className="container mx-auto py-10 px-4">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Products</h1>
                <p className="text-muted-foreground">{total} products found</p>
            </div>

            {products.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-xl text-muted-foreground">No products found matching your criteria.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((product: any) => (
                        <Card key={product.id} className="overflow-hidden flex flex-col group">
                            <Link href={`/products/${product.slug}`} className="cursor-pointer">
                                <div className="relative aspect-square bg-muted/30">
                                    {product.images[0] ? (
                                        <img
                                            src={product.images[0]}
                                            alt={product.name}
                                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                                            No Image
                                        </div>
                                    )}
                                </div>
                            </Link>
                            <CardContent className="p-4 flex-1 mt-2">
                                <Link href={`/products/${product.slug}`}>
                                    <h3 className="font-semibold text-lg line-clamp-1 hover:text-primary transition-colors">
                                        {product.name}
                                    </h3>
                                </Link>
                                <p className="text-primary font-bold mt-2">${product.price.toFixed(2)}</p>
                            </CardContent>
                            <CardFooter className="p-4 pt-0 mt-auto">
                                <Button className="w-full" asChild>
                                    <Link href={`/products/${product.slug}`}>View Details</Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}

            {/* Basic Pagination */}
            {total > take && (
                <div className="flex justify-center mt-10 gap-2">
                    {parseInt(page) > 1 && (
                        <Button variant="outline" asChild>
                            <Link href={`/products?page=${parseInt(page) - 1}${query ? `&q=${query}` : ''}${categoryId ? `&category=${categoryId}` : ''}`}>
                                Previous
                            </Link>
                        </Button>
                    )}
                    {parseInt(page) * take < total && (
                        <Button variant="outline" asChild>
                            <Link href={`/products?page=${parseInt(page) + 1}${query ? `&q=${query}` : ''}${categoryId ? `&category=${categoryId}` : ''}`}>
                                Next
                            </Link>
                        </Button>
                    )}
                </div>
            )}
        </div>
    )
}

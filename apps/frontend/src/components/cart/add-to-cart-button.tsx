"use client"

import { useCart } from "@/store/useCart"
import { Button } from "@/components/ui/button"
import { ShoppingCart } from "lucide-react"
// Local interface fallback
interface Product {
    id: string;
    name: string;
    slug: string;
    price: number;
    images: string[];
    stock: number;
}
import { toast } from "sonner"

export function AddToCartButton({ product }: { product: Product }) {
    const { addItem } = useCart()

    return (
        <Button
            size="lg"
            className="flex-1"
            disabled={product.stock === 0}
            onClick={() => {
                addItem(product)
                toast.success(`Added ${product.name} to cart`)
            }}
        >
            <ShoppingCart className="mr-2 h-5 w-5" />
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </Button>
    )
}

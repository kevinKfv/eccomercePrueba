"use client"

import { useCart } from "@/store/useCart"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useState } from "react"
import { toast } from "sonner"
import { createCheckoutSession } from "@/actions/checkout"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function CheckoutPage() {
    const { items, getCartTotal } = useCart()
    const { data: session } = useSession()
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleCheckout = async () => {
        if (!session?.user) {
            toast.error("Please login first")
            router.push("/login?callbackUrl=/checkout")
            return
        }

        setLoading(true)
        const result = await createCheckoutSession(items)

        if (result?.error) {
            toast.error(result.error)
            setLoading(false)
            return
        }

        if (result?.url) {
            window.location.href = result.url
        }
    }

    if (items.length === 0) {
        return (
            <div className="container mx-auto py-20 px-4 text-center">
                <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
                <Button onClick={() => router.push("/products")}>Go back to store</Button>
            </div>
        )
    }

    const total = getCartTotal()

    return (
        <div className="container mx-auto py-10 px-4 max-w-2xl">
            <Card>
                <CardHeader>
                    <CardTitle>Checkout Summary</CardTitle>
                    <CardDescription>Review your order before payment</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-4">
                        {items.map(item => (
                            <div key={item.product.id} className="flex justify-between items-center text-sm">
                                <span>{item.quantity}x {item.product.name}</span>
                                <span className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center font-bold text-lg">
                        <span>Total to Pay</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <Button
                        className="w-full mt-6"
                        size="lg"
                        onClick={handleCheckout}
                        disabled={loading}
                    >
                        {loading ? "Processing..." : "Pay with Stripe"}
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}

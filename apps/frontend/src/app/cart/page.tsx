"use client"

import { useCart } from "@/store/useCart"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Minus, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function CartPage() {
    const { items, removeItem, updateQuantity, getCartTotal, clearCart } = useCart()
    const total = getCartTotal()

    if (items.length === 0) {
        return (
            <div className="container mx-auto py-20 px-4 text-center">
                <h1 className="text-3xl font-bold mb-6">Your Cart is Empty</h1>
                <p className="text-muted-foreground mb-8">Looks like you haven't added anything to your cart yet.</p>
                <Button asChild size="lg">
                    <Link href="/products">Continue Shopping</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 flex flex-col gap-6">
                    {items.map((item) => (
                        <Card key={item.product.id}>
                            <CardContent className="p-4 flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                                <div className="relative w-24 h-24 bg-muted/30 rounded-md overflow-hidden flex-shrink-0">
                                    {item.product.images[0] ? (
                                        <img src={item.product.images[0]} alt={item.product.name} className="object-cover w-full h-full" />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">No img</div>
                                    )}
                                </div>

                                <div className="flex-1 text-center sm:text-left">
                                    <Link href={`/products/${item.product.slug}`} className="font-semibold text-lg hover:underline transition-all">
                                        {item.product.name}
                                    </Link>
                                    <p className="text-muted-foreground text-sm mb-4 sm:mb-0">
                                        ${item.product.price.toFixed(2)}
                                    </p>
                                </div>

                                <div className="flex flex-col items-center sm:items-end gap-3">
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-8 w-8"
                                            disabled={item.quantity <= 1}
                                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                        >
                                            <Minus className="h-4 w-4" />
                                        </Button>
                                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="h-8 w-8"
                                            disabled={item.quantity >= item.product.stock}
                                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                        >
                                            <Plus className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                        onClick={() => removeItem(item.product.id)}
                                    >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        Remove
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                    <div className="flex justify-end mt-4">
                        <Button variant="ghost" className="text-muted-foreground" onClick={clearCart}>
                            Clear Cart
                        </Button>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <Card className="sticky top-20">
                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Shipping</span>
                                <span>Calculated at checkout</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <Button asChild size="lg" className="w-full mt-6">
                                <Link href="/checkout">Proceed to Checkout</Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

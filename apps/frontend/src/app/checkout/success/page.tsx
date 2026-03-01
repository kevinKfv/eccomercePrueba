"use client"

import { useCart } from "@/store/useCart"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export default function SuccessPage() {
    const { clearCart } = useCart()

    useEffect(() => {
        clearCart()
    }, [clearCart])

    return (
        <div className="container flex items-center justify-center min-h-[calc(100vh-16rem)] py-12 px-4">
            <Card className="w-full max-w-md text-center">
                <CardHeader>
                    <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4 text-green-600">
                        <CheckCircle className="w-8 h-8" />
                    </div>
                    <CardTitle className="text-2xl">Payment Successful!</CardTitle>
                    <CardDescription>Your order has been placed and is being processed.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col gap-4 mt-4">
                        <Button asChild className="w-full">
                            <Link href="/profile">View Orders</Link>
                        </Button>
                        <Button asChild variant="outline" className="w-full">
                            <Link href="/">Return to Home</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

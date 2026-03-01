"use server"

import { auth } from "@/auth"

export async function createCheckoutSession(items: any[]) {
    const session = await auth()

    if (!session?.user?.id) {
        return { error: "You must be logged in to checkout" }
    }

    try {
        const token = (session as any).accessToken;
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

        const res = await fetch(`${baseUrl}/api/orders/checkout`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ items })
        })

        const data = await res.json()

        if (!res.ok) {
            return { error: data.error || "Failed to create order" }
        }

        // Since we're not doing real Stripe here due to architecture split simplicity, we mock redirect
        const frontendUrl = process.env.NEXTAUTH_URL || "http://localhost:3000"
        return { url: `${frontendUrl}/checkout/success?session_id=${data.orderId}` }

    } catch (error: any) {
        console.error("[CHECKOUT_ERROR]", error)
        return { error: "An error occurred during checkout" }
    }
}

import Link from "next/link";

export default function OffersPage() {
    return (
        <div className="container mx-auto py-16 px-4">
            <h1 className="text-4xl font-bold mb-8">Special Offers</h1>
            <p className="text-lg text-muted-foreground mb-8">
                Check out our latest deals and discounts.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Placeholder Offer Cards */}
                <div className="border rounded-lg p-6 bg-card text-card-foreground shadow-sm">
                    <h3 className="text-2xl font-bold mb-2">Summer Sale</h3>
                    <p className="mb-4 text-muted-foreground">Get up to 50% off on all summer collections.</p>
                    <div className="text-primary font-bold text-xl mb-4">Code: SUMMER50</div>
                    <Link href="/products" className="text-primary hover:underline">Shop Now</Link>
                </div>

                <div className="border rounded-lg p-6 bg-card text-card-foreground shadow-sm">
                    <h3 className="text-2xl font-bold mb-2">Free Shipping</h3>
                    <p className="mb-4 text-muted-foreground">Free shipping on all orders over $100.</p>
                    <div className="text-primary font-bold text-xl mb-4">Auto-applied</div>
                    <Link href="/products" className="text-primary hover:underline">Shop Now</Link>
                </div>
            </div>
        </div>
    );
}

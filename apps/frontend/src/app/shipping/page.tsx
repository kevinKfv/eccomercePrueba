export default function ShippingPage() {
    return (
        <div className="container mx-auto py-16 px-4">
            <h1 className="text-4xl font-bold mb-8">Shipping Information</h1>
            <div className="prose dark:prose-invert max-w-none">
                <p className="text-lg text-muted-foreground mb-4">
                    We offer fast and reliable shipping to ensure your products arrive on time and in perfect condition.
                </p>
                <h2 className="text-2xl font-semibold mt-8 mb-4">Standard Shipping</h2>
                <p className="mb-4">
                    Delivery within 3-5 business days. Free for orders over $50.
                </p>
                <h2 className="text-2xl font-semibold mt-8 mb-4">Express Shipping</h2>
                <p className="mb-4">
                    Delivery within 1-2 business days for an additional fee.
                </p>
            </div>
        </div>
    );
}

export default function FAQPage() {
    return (
        <div className="container mx-auto py-16 px-4">
            <h1 className="text-4xl font-bold mb-8">Frequently Asked Questions</h1>
            <div className="space-y-6">
                <div>
                    <h3 className="text-xl font-semibold mb-2">How do I track my order?</h3>
                    <p className="text-muted-foreground">You will receive a tracking number via email once your order has shipped.</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-2">What is your return policy?</h3>
                    <p className="text-muted-foreground">We accept returns within 30 days of purchase. Items must be in original condition.</p>
                </div>
                <div>
                    <h3 className="text-xl font-semibold mb-2">Do you ship internationally?</h3>
                    <p className="text-muted-foreground">Yes, we ship to most countries worldwide. Shipping costs will be calculated at checkout.</p>
                </div>
            </div>
        </div>
    );
}

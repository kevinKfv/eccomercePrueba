import Link from "next/link";

export default function CategoriesPage() {
    const categories = [
        { name: "Electronics", slug: "electronics", count: 120 },
        { name: "Clothing", slug: "clothing", count: 85 },
        { name: "Home & Garden", slug: "home", count: 45 },
        { name: "Sports", slug: "sports", count: 30 },
    ];

    return (
        <div className="container mx-auto py-16 px-4">
            <h1 className="text-4xl font-bold mb-8">Categories</h1>
            <p className="text-lg text-muted-foreground mb-8">
                Browse our top categories to find what you are looking for.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {categories.map((cat) => (
                    <Link key={cat.slug} href={`/products?category=${cat.slug}`}>
                        <div className="border rounded-lg p-6 hover:border-primary transition-colors cursor-pointer group bg-card">
                            <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{cat.name}</h3>
                            <p className="text-muted-foreground mt-2">{cat.count} Products</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

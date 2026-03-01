import Link from "next/link"
import { ShoppingCart, User } from "lucide-react"

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center space-x-2">
                    <span className="font-bold text-xl tracking-tight">E-Shop</span>
                </Link>

                <nav className="flex items-center space-x-6 text-sm font-medium">
                    <Link href="/products" className="transition-colors hover:text-foreground/80 text-foreground/60">Products</Link>
                    <Link href="/categories" className="transition-colors hover:text-foreground/80 text-foreground/60">Categories</Link>
                </nav>

                <div className="flex items-center space-x-4">
                    <Link href="/cart">
                        <div className="relative p-2">
                            <ShoppingCart className="h-5 w-5" />
                            {/* Badge for cart count */}
                            <span className="absolute top-0 right-0 inline-flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                                0
                            </span>
                        </div>
                    </Link>
                    <Link href="/profile">
                        <div className="p-2">
                            <User className="h-5 w-5" />
                        </div>
                    </Link>
                </div>
            </div>
        </header>
    )
}

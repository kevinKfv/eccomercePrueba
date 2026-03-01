import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus, Edit, Trash2 } from "lucide-react"

async function getAdminProducts(token: string) {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
    const res = await fetch(`${baseUrl}/api/products/admin-list?limit=100`, {
        headers: { 'Authorization': `Bearer ${token}` }
    })
    if (!res.ok) return []
    return res.json()
}

export default async function AdminProductsPage() {
    const session = await auth()

    if (!session?.user?.id || session.user.role !== 'ADMIN') {
        redirect("/login")
    }

    const token = (session as any).accessToken;
    const products = await getAdminProducts(token);

    return (
        <div className="space-y-6 container mx-auto p-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Products Management</h1>
                <Button asChild>
                    <Link href="/admin/products/new">
                        <Plus className="w-4 h-4 mr-2" /> Add Product
                    </Link>
                </Button>
            </div>

            <div className="border rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Image</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Stock</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products.map((product: any) => (
                            <TableRow key={product.id}>
                                <TableCell>
                                    <div className="w-12 h-12 bg-muted rounded-md overflow-hidden flex items-center justify-center">
                                        {product.images[0] ? (
                                            <img src={product.images[0]} alt={product.name} className="object-cover w-full h-full" />
                                        ) : (
                                            <span className="text-xs text-muted-foreground">No img</span>
                                        )}
                                    </div>
                                </TableCell>
                                <TableCell className="font-medium">{product.name}</TableCell>
                                <TableCell>
                                    <Badge variant="secondary">{product.category?.name || "None"}</Badge>
                                </TableCell>
                                <TableCell>${product.price.toFixed(2)}</TableCell>
                                <TableCell>{product.stock}</TableCell>
                                <TableCell className="text-right text-muted-foreground">
                                    <div className="flex justify-end gap-2">
                                        <Button variant="ghost" size="icon">
                                            <Edit className="w-4 h-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                        {!products || products.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-6 text-muted-foreground">
                                    No products found. Add some to get started.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

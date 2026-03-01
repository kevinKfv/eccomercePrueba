import { PrismaClient } from '@prisma/client'
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
    const hashedPassword = await bcrypt.hash("password123", 10)

    // Admin User
    const admin = await prisma.user.upsert({
        where: { email: 'admin@admin.com' },
        update: {},
        create: {
            email: 'admin@admin.com',
            name: 'Admin User',
            password: hashedPassword,
            role: 'ADMIN',
        },
    })

    // Basic Category
    const category = await prisma.category.upsert({
        where: { slug: 'electronics' },
        update: {},
        create: {
            name: 'Electronics',
            slug: 'electronics',
            image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=2070',
        },
    })

    const category2 = await prisma.category.upsert({
        where: { slug: 'clothing' },
        update: {},
        create: {
            name: 'Clothing',
            slug: 'clothing',
            image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=2070',
        },
    })

    // Products
    await prisma.product.upsert({
        where: { slug: 'laptop-pro' },
        update: {},
        create: {
            name: 'Laptop Pro 15',
            slug: 'laptop-pro',
            description: 'High performance laptop for professionals with M-series chip.',
            price: 1299.99,
            images: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=2071'],
            stock: 50,
            categoryId: category.id,
            isFeatured: true
        }
    })

    await prisma.product.upsert({
        where: { slug: 'minimal-tshirt' },
        update: {},
        create: {
            name: 'Minimalist T-Shirt',
            slug: 'minimal-tshirt',
            description: 'Premium cotton minimalist t-shirt available in various colors.',
            price: 29.99,
            images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2080'],
            stock: 120,
            categoryId: category2.id,
            isFeatured: true
        }
    })

    console.log("Database seeded successfully!")
    console.log("Admin email: admin@admin.com")
    console.log("Admin password: password123")
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })

"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        const hashedPassword = yield bcryptjs_1.default.hash("password123", 10);
        // Admin User
        const admin = yield prisma.user.upsert({
            where: { email: 'admin@admin.com' },
            update: {},
            create: {
                email: 'admin@admin.com',
                name: 'Admin User',
                password: hashedPassword,
                role: 'ADMIN',
            },
        });
        // Basic Category
        const category = yield prisma.category.upsert({
            where: { slug: 'electronics' },
            update: {},
            create: {
                name: 'Electronics',
                slug: 'electronics',
                image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=2070',
            },
        });
        const category2 = yield prisma.category.upsert({
            where: { slug: 'clothing' },
            update: {},
            create: {
                name: 'Clothing',
                slug: 'clothing',
                image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=2070',
            },
        });
        // Products
        yield prisma.product.upsert({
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
        });
        yield prisma.product.upsert({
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
        });
        console.log("Database seeded successfully!");
        console.log("Admin email: admin@admin.com");
        console.log("Admin password: password123");
    });
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(() => __awaiter(void 0, void 0, void 0, function* () {
    yield prisma.$disconnect();
}));

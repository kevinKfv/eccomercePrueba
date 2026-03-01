import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';
import { logger } from '../utils/logger';

const router = Router();
const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET as string;
if (!JWT_SECRET) {
    logger.warn("WARNING: JWT_SECRET environment variable is not defined");
}

// Middleware to verify JWT
const authMiddleware = (req: any, res: any, next: any) => {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ error: 'Invalid token' });
    }
};

router.post('/checkout', authMiddleware, async (req: any, res: any, next: any) => {
    try {
        const { items } = req.body;
        const userId = req.user.userId;

        if (!items || items.length === 0) {
            return res.status(400).json({ error: 'Cart is empty' });
        }

        const totalAmount = items.reduce((acc: number, i: any) => acc + (i.product.price * i.quantity), 0);

        const order = await prisma.order.create({
            data: {
                userId,
                totalAmount,
                status: 'PAID', // Simplified for demo without Stripe real integration
                paymentIntentId: 'mock_jwt_payment_' + Date.now().toString(),
                orderItems: {
                    create: items.map((i: any) => ({
                        productId: i.product.id,
                        quantity: i.quantity,
                        price: i.product.price
                    }))
                }
            }
        });

        res.status(201).json({ message: 'Order created', orderId: order.id });
    } catch (error) {
        next(error);
    }
});

router.get('/history', authMiddleware, async (req: any, res: any, next: any) => {
    try {
        const orders = await prisma.order.findMany({
            where: { userId: req.user.userId },
            orderBy: { createdAt: 'desc' }
        });

        res.json(orders);
    } catch (error) {
        next(error);
    }
});

export default router;

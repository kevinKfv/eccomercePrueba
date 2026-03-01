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
const express_1 = require("express");
const client_1 = require("@prisma/client");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const router = (0, express_1.Router)();
const prisma = new client_1.PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-for-dev';
// Middleware to verify JWT
const authMiddleware = (req, res, next) => {
    var _a;
    const token = (_a = req.headers.authorization) === null || _a === void 0 ? void 0 : _a.split(' ')[1];
    if (!token) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch (error) {
        res.status(401).json({ error: 'Invalid token' });
    }
};
router.post('/checkout', authMiddleware, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { items } = req.body;
        const userId = req.user.userId;
        if (!items || items.length === 0) {
            return res.status(400).json({ error: 'Cart is empty' });
        }
        const totalAmount = items.reduce((acc, i) => acc + (i.product.price * i.quantity), 0);
        const order = yield prisma.order.create({
            data: {
                userId,
                totalAmount,
                status: 'PAID', // Simplified for demo without Stripe real integration
                paymentIntentId: 'mock_jwt_payment_' + Date.now().toString(),
                orderItems: {
                    create: items.map((i) => ({
                        productId: i.product.id,
                        quantity: i.quantity,
                        price: i.product.price
                    }))
                }
            }
        });
        res.status(201).json({ message: 'Order created', orderId: order.id });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error during checkout' });
    }
}));
router.get('/history', authMiddleware, (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const orders = yield prisma.order.findMany({
            where: { userId: req.user.userId },
            orderBy: { createdAt: 'desc' }
        });
        res.json(orders);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
}));
exports.default = router;

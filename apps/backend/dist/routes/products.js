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
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const client_1 = require("@prisma/client");
const router = (0, express_1.Router)();
const prisma = new client_1.PrismaClient();
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { category, page = "1" } = req.query;
        const take = 12;
        const skip = (parseInt(page) - 1) * take;
        const where = category ? { category: { slug: category } } : {};
        const [products, total] = yield Promise.all([
            prisma.product.findMany({
                where,
                skip,
                take,
                include: { category: true },
                orderBy: { createdAt: 'desc' }
            }),
            prisma.product.count({ where })
        ]);
        res.json({ products, total, totalPages: Math.ceil(total / take) });
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
}));
router.get('/:slug', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { slug } = req.params;
        const product = yield prisma.product.findUnique({
            where: { slug },
            include: { category: true }
        });
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(product);
    }
    catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
}));
exports.default = router;

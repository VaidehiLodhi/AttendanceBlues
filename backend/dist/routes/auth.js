"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const express_1 = require("express");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_SECRET = "supersecret";
const router = (0, express_1.Router)();
const prisma = new client_1.PrismaClient();
//Signup
router.get("/signup", async (req, res) => {
    return res
        .status(200)
        .json({
        bub: "u r learning baba",
        cub: "mi lil babu gaga baccha",
    });
});
router.post("/signup", async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ error: "all fields are required" });
    }
    const hashed = await bcrypt_1.default.hash(password, 10);
    try {
        const user = await prisma.user.create({
            data: { name, email, password: hashed },
        });
        res.json({ message: "user created", user });
    }
    catch (err) {
        res.status(400).json({ error: "Email already exists" });
    }
});
//login
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({
        where: { email }
    });
    if (!user)
        return res.status(400).json({ error: "invalid creds" });
    const match = await bcrypt_1.default.compare(password, user.password);
    if (!match)
        return res.status(400).json({ error: "invalid creds" });
    const token = jsonwebtoken_1.default.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });
    res.json({ token });
});
exports.default = router;

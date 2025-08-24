"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const express_1 = require("express");
const authMiddleware_1 = require("./middlewares/authMiddleware");
const router = (0, express_1.Router)();
const prisma = new client_1.PrismaClient();
router.get("/ulog", authMiddleware_1.authMiddleware, async (req, res) => {
    try {
        console.log(req.userId);
        return res.json({ "req.userId": req.userId });
    }
    catch (err) {
        return res.json({ error: "cant access req.userId" });
    }
});
exports.default = router;

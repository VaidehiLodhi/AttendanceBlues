"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const express_1 = require("express");
const authMiddleware_1 = require("./middlewares/authMiddleware");
const router = (0, express_1.Router)();
const prisma = new client_1.PrismaClient();
router.get("/:day", authMiddleware_1.authMiddleware, async (req, res) => {
    //const {day} = req.params;
    //const capDay = day.toUpperCase();
    try {
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json;
        }
        // if(!Object.values(DaysOfWeek).includes(capDay as DaysOfWeek)) {
        //     return res.status(400).json({error: "Invalid day of week"});
        // }
        const user = await prisma.user.findUnique({
            where: {
                id: Number(userId)
            },
            include: {
                timetable: {
                    include: {
                        subject: true,
                        attendance: true,
                    }
                }
            },
        });
        if (!user) {
            return res.status(404).json({
                error: "user not found"
            });
        }
        res.json(user);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch timetable" });
    }
});
exports.default = router;

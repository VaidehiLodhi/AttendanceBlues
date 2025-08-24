import { DaysOfWeek, PrismaClient } from "@prisma/client";
import { Response, Router } from "express";
import authMiddleware from "./middlewares/authMiddleware";
import { AuthenticatedRequest } from "./middlewares/authMiddleware";

const router = Router();
const prisma = new PrismaClient();

router.get("/", authMiddleware, async(
    req: AuthenticatedRequest, 
    res: Response) => {
    try {
        const userId = req.userId;
        if(!userId) {
            return res.status(401).json({error: req.userId})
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
        if(!user) {
            return res.status(404).json({
                error: "user not found"
            })
        }
        res.json(user);
    } catch(err) {
        console.error(err);
        res.status(500).json({error: "Failed to fetch timetable"});
    }
});

export default router;
import { DaysOfWeek, PrismaClient } from "@prisma/client";
import { Router } from "express";

const router = Router();
const prisma = new PrismaClient();

router.get("/:day", async(req, res) => {
    const {day} = req.params;
    const capDay = day.toUpperCase();

    try {

        if(!Object.values(DaysOfWeek).includes(capDay as DaysOfWeek)) {
            return res.status(400).json({error: "Invalid day of week"});
        }
        const timetable = await prisma.timetable.findMany({
            where: {
                dayofweek: capDay as DaysOfWeek
            },
            include: {
                subject: true
            },
            orderBy: {
                startTime: "asc"
            },
        });

        res.json(timetable);
    } catch(err) {
        console.error(err);
        res.status(500).json({error: "Failed to fetch timetable"});
    }
});

export default router;
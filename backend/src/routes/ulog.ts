import { PrismaClient } from "@prisma/client";
import { Request, Response, Router } from "express";
import { authMiddleware } from "./middlewares/authMiddleware";

const router = Router();
const prisma = new PrismaClient();

router.get("/ulog", authMiddleware, async(req: Request, res: Response) => {
    try {
        console.log(req.userId);
        return res.json({"req.userId" : req.userId})
    } catch (err) {
        return res.json({error : "cant access req.userId"})
    }
})

export default router;

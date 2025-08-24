import { PrismaClient } from "@prisma/client";
import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = "supersecret";

const router = Router();
const prisma = new PrismaClient();

//Signup
router.get("/signup", async(req, res) => {
    return res
    .status(200)
    .json({
        bub: "u r learning baba",
        cub: "mi lil babu gaga baccha",
    });
});

router.post("/signup", async(req, res) => {
    const {name, email, password} = req.body;

    if(!name || !email || !password) {
        return res.status(400).json({error: "all fields are required"});
    }

    const hashed = await bcrypt.hash(password, 10);

    try {
        const user = await prisma.user.create({
            data : {name, email, password: hashed},
        });
        res.json({message : "user created", user});
    } catch(err) {
        res.status(400).json({error: "Email already exists"});
    }
});

//login
router.post("/login", async(req, res)=> {
    const {email, password} = req.body;
    const user = await prisma.user.findUnique({
        where : {email}
    });

    if (!user) return res.status(400).json({error: "invalid creds"});

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({error: "invalid creds"});

    const token = jwt.sign({userId: user.id}, JWT_SECRET as string, {expiresIn: "7d"});
    res.json({token});
});

export default router;
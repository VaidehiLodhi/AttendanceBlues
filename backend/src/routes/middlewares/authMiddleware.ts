import {Request, Response, NextFunction, Router } from "express";

import jwt from "jsonwebtoken"
import { JwtPayload } from "jsonwebtoken";

interface MyJwtPayload extends JwtPayload {
  userId: number;
}

export type AuthenticatedRequest = Request & { userId?: number };

//the error shows up when we try to extend the Request
//directly with a property name that exists (userId) that
//already exists on Request with different type

const JWT_SECRET = "supersecret"

//if we set it as a route, then it becomes a router with .get
//instead we want a middleware 

const authMiddlware = (
    req: AuthenticatedRequest,
    res: Response, 
    next: NextFunction
) => {
        const authHeader = req.headers["authorization"];
        if(!authHeader) {
            return res.json({error: "no auth header provided"})
        }

        const token = authHeader && authHeader.split(" ")[1];
        if(!token) {
            return res.json({error: "no token provided"})
        }
        
        try {
            const decoded = jwt.verify(token, JWT_SECRET) as MyJwtPayload;
            req.userId = decoded.userId;
            next()
        } catch {
            return res.status(403).json({error: "expired token"})
        }
}

export default authMiddlware;


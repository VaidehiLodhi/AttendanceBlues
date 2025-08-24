"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
//the error shows up when we try to extend the Request
//directly with a property name that exists (userId) that
//already exists on Request with different type
const router = (0, express_1.Router)();
const JWT_SECRET = "supersecret";
router.get("/authmiddleware", async (req, res, next) => {
    try {
        const authHeader = req.headers["authorization"];
        if (!authHeader) {
            return res.json({ error: "no auth header provided" });
        }
        const token = authHeader && authHeader.split(" ")[1];
        if (!token) {
            return res.json({ error: "no token provided" });
        }
        try {
            const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
            //req.userId = decoded.userId;
            return res.json({
                "decoded.userId": req.userId
            });
        }
        catch {
            return res.json({ error: "expired token" });
        }
    }
    catch (err) {
        return res.json({ error: err });
    }
});
exports.default = router;
// export function authMiddleware(
//     req: Request, 
//     res: Response, 
//     next: NextFunction) {
//         const authHeader = req.headers["authorization"];
//         const token = authHeader && authHeader.split(" ")[1];
//         if(!token) return res.status(401).json({
//             error : "No token provided"
//         });
//         try {
//             const decoded = jwt.verify(token, JWT_SECRET as string) as MyJwtPayload;
//             req.userId = decoded.userId;
//             next();
//         } catch {
//             return res.status(403).json({error: "Invalid or expired token"})
//         }
// }

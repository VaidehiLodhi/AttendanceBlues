"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const auth_1 = __importDefault(require("./routes/auth"));
const authMiddleware_1 = __importDefault(require("./routes/middlewares/authMiddleware"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/auth", auth_1.default);
app.use("/test", authMiddleware_1.default);
//app.use("/debug", debugRoutes);
//app.use("/timetable", timetableRoutes);
app.listen(3000, () => {
    console.log("server is running on port 3000");
});

import express from  "express";
import cors from "cors";
import authRoutes from "./routes/auth"
import testRoutes from "./routes/middlewares/authMiddleware"
import debugRoutes from "./routes/ulog"
import timetableRoutes from "./routes/timetable"
const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/timetable", timetableRoutes);
//app.use("/test", testRoutes);
//app.use("/debug", debugRoutes);

app.listen(3000, () => {
    console.log("server is running on port 3000");
})

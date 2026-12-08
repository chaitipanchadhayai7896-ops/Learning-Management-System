
import express from "express";
import cors from "cors";
import UserRouter from "./Routes/user.routers.js";
import cookieparser from "cookie-parser";
import router from "./Routes/image.routers.js";
import adminRoutes from "./Routes/admin.routers.js";
import teacherRoutes from "./Routes/course.routers.js";
import { ISTDate } from "./utils/IST.Date.js";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieparser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/lms", UserRouter);
app.use("/upload", router);
app.use("/api/admin",adminRoutes);
app.use("/api/teacher",teacherRoutes);
ISTDate();


export default app;


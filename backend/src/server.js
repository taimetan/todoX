import express from "express";
import "dotenv/config";
import { connectDB } from "./configs/db.js";
import cors from "cors";
import taskRoute from "./routes/task.router.js";
import authRoute from "./routes/auth.router.js";
import { protectRoute } from "./middlewares/auth.middleware.js";

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json()); // ← bắt buộc phải có
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use("/api/auth", authRoute);
app.use(protectRoute);
app.use("/api/tasks", taskRoute);

connectDB().then(
  app.listen(PORT, () => {
    console.log(`Server đang chạy trên cổng ${PORT}`);
  }),
);

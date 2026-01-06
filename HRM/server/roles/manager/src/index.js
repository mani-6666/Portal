import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDb } from "./config/initDb.js";

import managerRoutes from "./routes/manager.routes.js";
import leaveRoutes from "./routes/leave.routes.js";
import performanceRoutes from "./routes/performance.routes.js";
import TaskAndProjectRoutes from "./routes/TaskAndProject.js";
import dashboardRoutes from "./routes/dashboard.js";

dotenv.config();
initDb();

const app = express();

app.use(cors({
  origin:  ["http://localhost:5173", "http://localhost:5174"],
  credentials:  true
}));

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Manager Service is running",
  });
});

app.use("/api", managerRoutes);
app.use("/api", leaveRoutes);
app.use("/api", performanceRoutes);
app.use("/api", TaskAndProjectRoutes);

// app.use("/api", taskRoutes);
// app.use("/api", projectRoutes);
app.use("/api/dashboard", dashboardRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} - index.js:43`);
});

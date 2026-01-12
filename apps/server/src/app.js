import express from "express";
import cors from "cors";
import morgan from "morgan";
import atsScoreRoutes from "./routes/atsScoreRules.js";
import atsScoreAIRoutes from "./routes/atsScoreAI.js";
import optimizeResumeRoutes from "./routes/optimizeResume.js";

const app = express();

/* -------------------- Middleware -------------------- */
app.use(cors({
  origin: "*", // later restrict in production
  credentials: true
}));

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use("/api", atsScoreRoutes);
app.use("/api", atsScoreAIRoutes);
app.use("/api", optimizeResumeRoutes);

/* -------------------- Health Check -------------------- */
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    service: "CVLink API",
    time: new Date().toISOString()
  });
});

/* -------------------- Placeholder API -------------------- */
// These will be replaced step-by-step
app.get("/api", (req, res) => {
  res.json({ message: "API is running 🚀" });
});

export default app;

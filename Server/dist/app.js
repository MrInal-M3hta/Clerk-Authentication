import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { clerkMiddleware } from "@clerk/express";
import { env } from "./config/env.js";
import webhookRoutes from "./routes/v1/webhook.routes.js";
const app = express();
// Middleware
app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
}));
app.use(express.json());
app.use(clerkMiddleware());
app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok", message: "Server is running" });
});
app.use("/api/v1/webhooks", express.raw({ type: "application/json" }), webhookRoutes);
app.use(express.json());
export default app;
//# sourceMappingURL=app.js.map
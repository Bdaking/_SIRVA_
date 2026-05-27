import "./lib/env.js";
import dns from "node:dns/promises";
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname, join, resolve } from "path";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import { connectDb } from "./lib/db.js";
import redis from "./lib/redis.js";
import orderRoutes from "./routes/order.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
// Get the root project directory path because server.js is inside /backend
const rootDir = resolve(__dirname, "..");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();
const PORT = process.env.PORT || 5000;

// FIXED: Use a dynamic function callback to prevent the path-to-regexp parser evaluation error in production
app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        process.env.NODE_ENV === "production" ||
        origin === "http://localhost:5173"
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);

app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/orders", orderRoutes);

// --- SERVE FRONTEND STATIC FILES IN PRODUCTION ---
if (process.env.NODE_ENV === "production") {
  // Step out of 'backend' and point to frontend dist folder built by Vite
  app.use(express.static(join(rootDir, "frontend", "dist")));

  // Catch-all route to handle React Router single-page application paths
  app.get("*", (req, res) => {
    res.sendFile(join(rootDir, "frontend", "dist", "index.html"));
  });
}

const startServer = async () => {
  try {
    await connectDb();

    try {
      await redis.del("featured_products");
      console.log("Redis: Cleared featured_products cache");
    } catch (err) {
      console.log("Redis unavailable on startup:", err.message);
    }

    app.listen(PORT, () => {
      console.log(
        `Server is running on port ${PORT} (${process.env.NODE_ENV || "development"} mode)`,
      );
    });
  } catch (err) {
    console.error("Server failed to start:", err.message);
    process.exit(1);
  }
};

startServer();

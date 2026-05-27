import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// For ES modules - get correct directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Explicitly specify .env path
dotenv.config({ path: path.resolve(__dirname, "../.env") });

// Debug with actual values (remove in production)
console.log("=== Cloudinary Debug ===");
console.log("Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME || "❌ MISSING");
console.log(
  "API Key:",
  process.env.CLOUDINARY_API_KEY
    ? process.env.CLOUDINARY_API_KEY.substring(0, 5) + "..."
    : "❌ MISSING",
);
console.log(
  "API Secret:",
  process.env.CLOUDINARY_API_SECRET ? "✅ Loaded" : "❌ MISSING",
);
console.log("======================");

// Validate before configuring
if (
  !process.env.CLOUDINARY_CLOUD_NAME ||
  !process.env.CLOUDINARY_API_KEY ||
  !process.env.CLOUDINARY_API_SECRET
) {
  console.error("❌ Missing Cloudinary credentials in .env file");
  // Don't exit process, just log error
  console.error("Please check your .env file in the backend directory");
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Test the configuration (without top-level await)
// This runs but doesn't block exports
(async () => {
  try {
    const testResult = await cloudinary.api.ping();
    console.log("✅ Cloudinary connection successful!");
  } catch (error) {
    console.error("❌ Cloudinary connection failed:", error.message);
  }
})();

export default cloudinary;

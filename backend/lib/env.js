import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Try both possible .env locations
const result = dotenv.config({ path: join(__dirname, "../../.env") });
if (result.error) {
  // fallback: one level up
  dotenv.config({ path: join(__dirname, "../.env") });
}

// Confirm it loaded
console.log(
  "ENV CHECK - CLOUDINARY_CLOUD_NAME:",
  process.env.CLOUDINARY_CLOUD_NAME,
);

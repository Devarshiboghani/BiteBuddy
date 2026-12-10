import dotenv from "dotenv";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import adminModel from "./models/adminModel.js";

dotenv.config();

/**
 * Seeds the admin account configured in Backend/.env into MongoDB.
 * Reads ADMIN_EMAIL (or EMAIL) and ADMIN_PASSWORD (or PASSWORD).
 * Pass --admin to create with full "admin" role instead of "demoAdmin".
 */
async function seedDemoAdmin() {
  const mongoUrl = process.env.MONGOOSE_URL;
  if (!mongoUrl) {
    console.error("MONGOOSE_URL is not set in Backend/.env");
    process.exit(1);
  }

  const email = (process.env.ADMIN_EMAIL || process.env.EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || process.env.PASSWORD || "";
  if (!email || !password) {
    console.error("ADMIN_EMAIL/EMAIL and ADMIN_PASSWORD/PASSWORD must be set in Backend/.env");
    process.exit(1);
  }

  const rawRole = process.argv.includes("--admin")
    ? "admin"
    : (process.env.ADMIN_ROLE || "demoAdmin").trim();
  const role = rawRole.toLowerCase() === "admin" ? "admin" : "demoAdmin";

  try {
    await mongoose.connect(mongoUrl, { serverSelectionTimeoutMS: 5000 });
    console.log("Database connected");

    const existing = await adminModel.findOne({ email });
    if (existing) {
      console.log(`Admin already exists: ${email} (role: ${existing.role})`);
      return;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await adminModel.create({
      name: "Admin",
      email,
      password: hashedPassword,
      role,
    });

    console.log(`Created ${email} with role "${role}"`);
  } catch (err) {
    console.error("Failed to seed admin:", err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDemoAdmin();

import "dotenv/config";
import mongoose from "mongoose";
import User from "../models/User.js";
import { hashPassword } from "../utils/password.js";

try {
  if (!process.env.MONGO_URI || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
    throw new Error("Set MONGO_URI, ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env");
  }
  if (process.env.MONGO_URI.includes("<username>") || process.env.MONGO_URI.includes("<password>")) {
    throw new Error("Replace the placeholder MONGO_URI in backend/.env with your MongoDB Atlas connection string");
  }
  await mongoose.connect(process.env.MONGO_URI, { dbName: "hrms" });
  const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
  const existing = await User.findOne({ email });
  if (existing) {
    console.log("An account with ADMIN_EMAIL already exists; no changes made.");
  } else {
    const passwordHash = await hashPassword(process.env.ADMIN_PASSWORD);
    await User.create({
      name: process.env.ADMIN_NAME || "HR Administrator",
      email,
      passwordHash,
      role: "Admin"
    });
    console.log(`Admin account created: ${email}`);
  }
} catch (error) {
  console.error("Admin seed failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect().catch(() => {});
}

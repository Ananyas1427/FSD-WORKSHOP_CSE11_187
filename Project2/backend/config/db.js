import mongoose from "mongoose";

export async function connectDB() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing in backend/.env");
  }
  if (process.env.MONGO_URI.includes("<username>") || process.env.MONGO_URI.includes("<password>")) {
    throw new Error("Please replace the placeholder MONGO_URI in backend/.env with your MongoDB Atlas connection string");
  }
  await mongoose.connect(process.env.MONGO_URI, {
    dbName: "hrms"
  });
  console.log(`MongoDB connected (database: ${mongoose.connection.name})`);
}

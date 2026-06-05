import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config(); // load .env

const connectDB = async () => {
  try {
    const conn = await mongoose.connect("mongodb+srv://survasemadhuri4_db_user:Aoe3meLQWni4D3FY@cluster0.blyqc22.mongodb.net/?appName=Cluster0");
    console.log("✅ MongoDB Connected:", conn.connection.host);
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
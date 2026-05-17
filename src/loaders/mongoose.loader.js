import mongoose from "mongoose";
import { config } from "../config/env.js";
import { DB_NAME } from "../constants/db_constant.js";

const connectDb = async () => {
  const uri = config.mongoUri;
  if (mongoose.connection.readyState === 1) return;
  try {
    const connectionInstance = await mongoose.connect(`${uri}/${DB_NAME}`, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(
      `\n monogdb connected !! DB HOST: ${connectionInstance.connection.host}`
    );
  } catch (error) {
    console.log("MongoDb connection error:", error);
    process.exit(1);
  }
};
export default connectDb;

import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
export const connectDb = () => {
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => {
      console.log("Database connected successfully");
    })
    .catch((error) => {
      console.log(`Connection Failed ${error}`);
    });
};

export default connectDb;

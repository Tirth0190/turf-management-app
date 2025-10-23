import mongoose, { mongo } from "mongoose";
import { config } from "dotenv";
config("../../.env");

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(
            "✅ MongoDB ATLAS Connected Successfully",
            conn.connection.name
        );
    } catch (err) {
        console.log("❌ MongoDB ATLAS Connection Failed : ", err.message);
    }
};

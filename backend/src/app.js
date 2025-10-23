import express from "express";
import { config } from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./utils/connectDB.js";

const app = express();

// Load environment variables
config("../.env");

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors());

//Checkup Route
app.get("/check", (req, res) => {
    res.status(201).json("Turf Management Backend is running" );
});

//Routes


//Server Listening
app.listen(process.env.PORT, () => {
    connectDB();
    console.log(`🌐 Server Running on ${process.env.BASE_BACKEND_URL}`);
});

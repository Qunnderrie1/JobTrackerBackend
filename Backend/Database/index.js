import 'dotenv/config.js';

import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const connect = await mongoose.connect(`${process.env.MONGODB_URI}`);
        console.log("Database Connected!");
        console.log(`MongoDB Connected: ${connect.connection.host}`);
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};
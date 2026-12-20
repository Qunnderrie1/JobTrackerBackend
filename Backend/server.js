import 'dotenv/config.js';
import express from 'express';
import { connectDB } from './Database/index.js'
import JobRoutes from './Routes/JobRoutes.js'
import userRoutes from './Routes/userRoutes.js'
import cors from 'cors'
import cookieParser from 'cookie-parser';


const app = express();

// Connect to database
connectDB();


const allowedOrigin = ["https://job-tracker-backend-ashy.vercel.app", "http://localhost:3000",]

// Middleware 
app.use(cookieParser());
app.use(cors({ origin: allowedOrigin, credentials: true, allowedHeaders: ['Content-Type', 'Authorization'] }));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());


//Routes
app.use('/jobs', JobRoutes);
app.use('/user', userRoutes);


const PORT = process.env.PORT || 3000


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
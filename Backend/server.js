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


const allowedOrigins = ["https://job-tracker-web-app-q1ez-seven.vercel.app", "http://localhost:3000",]

// Middleware 
app.use(cookieParser());
app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());


//Routes
app.use('/jobs', JobRoutes);
app.use('/user', userRoutes);


const PORT = process.env.PORT || 3000


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
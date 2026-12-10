import dotenv from 'dotenv'
dotenv.config();
process.env.NODE_ENV = process.env.NODE_ENV || 'development';
import express from 'express'
import connectDB from './config/db.js'
import cors from 'cors'
import cookieParser from "cookie-parser";
const app = express()
app.get("/", (req, res) => {
    res.send("BiteBuddy Backend is running successfully 🚀");
});
import itemsRoutes from './routes/itemsRoute.js'
import cloudinary from "./config/cloudinary.js";
import categoryRoute from './routes/categoryRoute.js';
import userRoute from './routes/userRoutes.js';
import cartRoute from './routes/cartRoutes.js';
import orderRoute from './routes/orderRoutes.js';
import paymentRouter from './routes/paymentRoute.js';
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "https://bitebuddy-frontend-ecrq5yxsq-purva5.vercel.app"
];

app.use(
    cors({
        origin: (origin, callback) => {
            if (
                !origin ||
                allowedOrigins.includes(origin) ||
                origin.endsWith(".vercel.app")
            ) {
                callback(null, true);
            } else {
                callback(new Error("Not allowed by CORS"));
            }
        },
        credentials: true
    })
);
app.use(cookieParser());
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
connectDB()
app.use("/api/user",userRoute)
app.use("/api/food",itemsRoutes)
app.use('/api/category',categoryRoute)
app.use('/api/cart',cartRoute)
app.use('/api/order',orderRoute)
app.use('/api/coupon',cartRoute)
app.use("/api/payment", paymentRouter);
const PORT = process.env.PORT || 4000;
if (process.env.NODE_ENV !== "production") {
    app.listen(PORT, () => {
        console.log(`server run on port ${PORT}`);
    });
}

export default app;
import mongoose from 'mongoose'
const connectDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGOOSE_URL, {
            serverSelectionTimeoutMS: 15000
        })
        console.log("Database connected")
    } catch (error) {
        console.error("Database connection error:", error.message)
    }
}
export default connectDB
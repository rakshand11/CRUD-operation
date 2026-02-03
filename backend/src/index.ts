import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import { userRouter } from "./route/user.route.js"
import cors from "cors"
dotenv.config()

const app = express()
const PORT = process.env.PORT ?? "3000"

const connectToDB = async () => {
    const mongoURI = process.env.MONGODB_URI || ""
    try {
        await mongoose.connect(mongoURI)
        console.log("connected to db successfully")
    } catch (error) {
        console.error("failed to connect to db")
    }
}
connectToDB()

app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173"
}))
app.use("/user", userRouter)

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})
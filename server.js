import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/db.js"

import todoRouter from "./routes/todo.routes.js"

import errorHandler from "./middlewares/error.middleware.js"

dotenv.config()
const app = express()
const PORT = process.env.PORT || 3000

// middlewares
app.use(cors())
app.use(express.json())

// Connect to database
connectDB()

// routers
app.use("/api/todos", todoRouter)
app.use(errorHandler)

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})
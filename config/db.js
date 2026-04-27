import mongoose from "mongoose"

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Database successfully connected")
    }
    catch (err) {
        console.log("Error in DB connection")
        console.log(err)
        process.exit()
    }
}

export default connectDB
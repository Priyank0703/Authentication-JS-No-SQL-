import mongoose from "mongoose";

export async function dbConnect(){
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL)
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.log("Error in mongo DB !!!");
        process.exit(1);
    }
}

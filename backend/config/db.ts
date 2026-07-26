import mongoose from "mongoose";

export const connectDB = async():Promise<void>=>{
    try{
        const connection= await mongoose.connect(process.env.MONGODB_URI as string)
        console.log(`successfully conected database,${connection.connection.host}`);
    }catch(error){
        console.log("connection to database failed",error)
        process.exit(1)
    }
}
import dotenv from "dotenv"
import app from "./app"
import { connectDB } from "./config/db";
import path  from "path";

dotenv.config({ path: path.join(__dirname, ".", ".env") });

const PORT = process.env.PORT || 3000;

const startserver=async()=>{
  try{
    await connectDB();
    console.log(`database is connected successfully`);
    app.listen(PORT,()=>{
      console.log(`server is listening on port:${PORT}`);
    })
  }catch(error){
    console.log(`connection to server failed`);
    process.exit(1);
  }
}
startserver()
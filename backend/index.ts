import express, { Application } from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import auth from "./routes/auth";
import dotenv from "dotenv"
dotenv.config({ path: path.join(__dirname,".", ".env") });



const app: Application = express();
const PORT = process.env.PORT || 3000;
app.use(express.json()); // middleware
app.use(cors()); // allows frontend to communicate with backend
app.use("/api/auth", auth);


//connecting to database hense starting the server
mongoose
  .connect(process.env.MONGODB_URI as string)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Database not connected", err.message);
    process.exit(1);
  });
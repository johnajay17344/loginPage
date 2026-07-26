import express from "express"
import cors from "cors";
import router from "./routes/auth";


const app= express()

app.use(express.json())
app.use(cors()); // allows frontend to communicate with backend
app.use("/api/auth", router);


app.get("/",()=>{
   console.log("app is currently running");
});

export default app;
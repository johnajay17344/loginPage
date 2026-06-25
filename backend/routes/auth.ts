import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs" // for password hashing
import { User,IUser} from "../models/user"; // this create a schema 


const router = Router();

router.post("/register", async (req: Request, res: Response) => {
  try{
      const{username,email,password}:IUser = req.body  //recieve request 
  //validation 
  if (!email || !username || !password) {
    return res.status(400).json({ message: "All fields are required" })}
    else if (password.length < 6 ){
   return res.status(400).json({ message: "Password should contain 6 characters" })};

    //check DB IF user exist in the database  
    const existingUser = await User.findOne({email}) // find user by email 
    // if database exist then throw an error 
    if (existingUser){
      return res.status(400).json({ message: "User already exist" })
    }
// hassh  the password (you cannot save a plain password directly in the daTABASE)
    const hashedPassword = await bcrypt.hash(password, 10)
 //create a new User 
    const user = new User({email, username, password: hashedPassword}) 
    // save to database
    await user.save()
    // give a response 
    return res.status(201).json({ message: "User created Succefully" })
  }catch(err){
    res.status(500).json({message:"Internal server error"})
  }
  });




router.post("/login", (req: Request, res: Response) => {
  res.status(501).json({ message: "Login route is not implemented yet" });
});
export default router;
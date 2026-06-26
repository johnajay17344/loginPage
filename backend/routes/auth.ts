import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs" // for password hashing
import { User,IUser} from "../models/user"; // this create a schema 
import jwt from "jsonwebtoken"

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






router.post("/login", async (req: Request, res: Response) => {
  try{
    const{email,password}=req.body //recieve login details
  //validate it 
  if (!email || !password){
    return res.status(400).json({ message: "All fields are required" })}
    else if (password.length < 6 ){
   return res.status(400).json({ message: "Password should contain 6 characters" })};
   
   //check if the email is in the database 
const existingUser = await User.findOne({ email }) // find the user in the database
if (!existingUser) {
    return res.status(404).json({ message: "Invalid email or password" })
} // if user does not exist
const isMatch = await bcrypt.compare(password, existingUser.password)  //if user exist  await bcrypt compare password and existingUser

if (isMatch) {
const token = jwt.sign({ id: existingUser?._id },process.env.JWT_SECRET as string,
{ expiresIn: "7d" }
); //if it is a amatch then create Jwt
return res.status(200).json({
message: "login successful",
token
});
  }return res.status(401).json({
    message: "Invalid email or password"
});
  }catch (err) {
    console.error(err);

    return res.status(500).json({
        message: "Internal Server Error"
    });
}
});
export default router;
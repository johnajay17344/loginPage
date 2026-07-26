import jwt from "jsonwebtoken"

export function createToken(userId:object){
try{
    const token = jwt.sign( userId ,process.env.JWT_SECRET as string,
{ expiresIn: "7d" })
   return token
}catch(error){
    return "cannot create token:token creation failed"
}
}



import bcrypt from "bcryptjs" ;
import {User} from "../models/user"

export const harshPassword = async(password:string)=>{
    return await bcrypt.hash(password, 10)
}
export const ismatched = async(password:string,username: string)=>{
    const existing = await User.findOne({username})
    if (!existing){
        return "user doesnt exist"
    }
    const ismatch=await bcrypt.compare(password,existing.password)
    return ismatch
}
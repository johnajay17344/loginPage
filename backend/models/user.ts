import { Document, Schema, model } from "mongoose"

export interface IUser extends Document{
    email:string
    password:string
    username:string
    createdAt?:Date
}

const userschema = new Schema<IUser>({
    email: { 
        type: String,
        required:true,
        unique:true
    },
    username:{
        type: String,
        required:true,
        unique:true
    },
    password:{
        type: String,
        required:true
    },
    createdAt:{
        type: Date,
        default:Date.now,
    }
})

export const User = model<IUser>("User", userschema)
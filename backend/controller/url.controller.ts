import UrlService from "../service/url.service";
import { Request,Response } from "express";

export async function Register(req:Request,res:Response) {
    try{
        const{username,email,password}=req.body
        const registeruser = await  UrlService.registeruser(username,email,password)
        return res.status(201).json({
            message:"user registered successfully",
            user:registeruser
        })    
    }catch(error){
        console.error(error)
        res.status(500).json({
            error: "internal server error"
        }
        )
    }
    
}

export async function Login(req:Request,res:Response) {
    try{
        const{username,password}=req.body
        const loginuser = await UrlService.loginUser(username,password)
        return res.status(200).json({
            message:"login successful",
            user:loginuser
        })
    }catch(error){
        console.error(error)
        res.status(500).json({
            error:"server error"
        })
    }
}
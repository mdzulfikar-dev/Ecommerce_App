import validator from "validator";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";

import userModel from "../models/userModel.js";
const createToken = (id)=>{
    return jwt.sign({id},process.env.JWT_SECRET_KEY)

}



const loginUser = async (req,res)=>{
    try {
        const {email, password} = req.body

        const user = await userModel.findOne({email})
        console.log(user)

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User does not exist"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if(isMatch){
            const token = createToken(user._id)
            res.status(200).json({
                success:true,
                token
            })
        }else{
            res.status(209).json({
                success:false,
                message:"Invalid credentials"
            })
        }
        
    } catch (error) {
          console.log(error)
          res.status(409).json({
            success:false,
            message:error.message
        })
        
    }


}

const registerUser = async (req,res)=>{

    try {
        const {name,email,password} = req.body;
        const exists = await userModel.findOne({
            email
        })

        if(exists){
            return res.status(409).json({
                success:false,
                message:"User already exist with this email"
            })
        }

        //validating email fformat and password
        if(!validator.isEmail(email)){
            return res.status(409).json({
                success:false,
                message:"Please enter a valid email"
            })
            
        }

        if(password.length < 8){
            return res.status(409).json({
                success:false,
                message:"Please enter a strong password"
            })
            
        }

        const salt = await bcrypt.genSalt(10)
        const hassedPassword = await bcrypt.hash(password, salt)
        const newUser = new userModel({
            name,
            email,
            password:hassedPassword

        })

        const user = await newUser.save()
        const token = createToken(user._id)

        res.cookie('token',token)


        res.status(200).json({
            success:true,
            token
        })

        

        

        


    } catch (error) {
        console.log(error)
        res.status(409).json({
            success:false,
            message:error.message
        })
        
    }
   

}

//route for admin login
const adminLogin = (req,res)=>{
    try {
        const {email,password} = req.body
        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
            const token = jwt.sign(email+password, process.env.JWT_SECRET_KEY)
            res.status(200).json({
                success:true,
                token
            })
        }else{
            res.status(209).json({
                success:false,
                message:"Invalid credentials"
            })
        }     
    } catch (error) {
        console.log(error)
        res.status(409).json({
            success:false,
            message:error.message
        })
        
    }

}

export {loginUser,registerUser,adminLogin}
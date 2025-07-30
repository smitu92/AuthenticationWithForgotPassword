import express from 'express';
import dotenv from "dotenv";
// import { checkUserExist, hashPassword, isValidGmail } from '../../controllers/auth.js';

import asyncHandler from '../../controllers/asyncHandler.js';
import User from '../../DB/Model/user.js';
import { checkUserExist, hashPassword, isValidGmail } from '../../controllers/auth/index.js';
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt';
import { sendVerificationEmail } from '../../controllers/auth/emailSendController.js';

const route=express.Router();
dotenv.config();


route.post("/signup",  async (req, res,next) => {
     console.log("🔵 signup route hit!");
    const user = req.body;
    console.log(user);
    const { email, password ,username} = user;
    // console.log(user);
    if (!isValidGmail(email)) return res.status(400).json({ message: "Please enter a valid Gmail address" });
    const isExists=await checkUserExist(email);
    console.log(isExists);
    if (isExists) {
        return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword=await hashPassword(password);
    try {
         const isUserCreated=await User.create({
        email:email,
        password:hashedPassword,
        username:username,
        
    })
    if (!isUserCreated) {
        console.log("something went wrong");
    }
        return res.status(200).json({message:"ur account successfully was added"});
    //   console.log("this is from isUserCreated",isUserCreated);
    } catch (error) {
        console.log("got error when insterting new user:",error);
        if (error.code === 11000) {
        return res.status(400).json({ message: "Email already exists" });
        }
        
    }
   
    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1h" });

//   try {
//     // await sendVerificationEmail(gmail, token);
//     res.status(200).json({ message: "Verification email sent!" });
//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ message: "Failed to send email" });
//   }
})



route.post("/login",asyncHandler( async (req, res,next) => {
    console.log(req.body);
    const { email, password } = req.body;
    console.log("User credentials:", email, password);
   
    const isUserExist = await checkUserExist(email);
    
    if (!isUserExist) {
        return res.status(401).json({
            message: "User does not exist. Please sign up.",
            status: 401
        });
    }


    try {
       const isValidPass=await bcrypt.compare(password,isUserExist.password)
        if (isValidPass) {
        const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1h" });
        console.log("Generated token:", token);
        res.status(200).json({
            message: "Login successful",
            status: 200,
            token: token
        }) }
        else{
                res.status(401).json({message:"Password is wrong , please try again or go with available options"});
        }
    } catch (error) {
        console.error("JWT sign error:", error);
        res.status(500).json({
            message: "Internal server error",
            status: 500
        });
    }
}));



route.post("/forgotPass",asyncHandler(async (req,res)=>{
            const {email}=req.body;
            console.log(email);
            const isExists=await checkUserExist(email);
            if (!isExists) {
                res.json({message:"user isnt exist "});
                return;
            }
            const token=jwt.sign({email},process.env.JWT_SECRET,{expiresIn:"10m"});
            try {
                await sendVerificationEmail(email,token);
                return res.status(200).json({message:"verification mail is sent"});
            } catch (error) {
                return res.status(400).json({message:"failed to sent verification code try again"});
            }
            // res.status(200).json({message:"U are our user please confirm by entering password",userId:userId})
            
            
}));
route.post("/change/Pass/:userId",asyncHandler(async (req,res)=>{
                const _id=req.params.userId;
                const password=req.body;
                const user=await User.findById(_id);
                const  Correct_pass=user.password;
                if (!user) {
                    return res.send({message:"something went wrong"});
                }
                const isvalidUser=bcrypt.compare(String(password),Correct_pass)

                if (!isvalidUser) {
                     return res.status(201).send({message:"u entered a wrong password"});
                }
                return res.status(200).json({message:`welcome back ${user.username}`});
}));
route.post("/resetPassword/:token",asyncHandler(async (req,res)=>{
    console.log("this is 3rd /resetPassword/:token ");
      const token=req.params.token;
      console.log(token);
      const newpass=req.body;
      console.log(newpass);
      if (!token) {
        return res.status(400).json({message:"token is not available"});
      }
      const isvalidUser=jwt.verify(token,process.env.JWT_SECRET);
      console.log(isvalidUser);
      if (!isvalidUser) {
        console.log("something went wrong or u exceeded ur token limits");
        return res.status(400).json({message:"token is expired"});
      }
      const {email}=isvalidUser;
      console.log(email);
      try {
         const user=await User.findOne({email});
         if (!user) {
            return res.status(201).json({message:"please try again something went wrong"});
         }
            const hPass=await hashPassword(newpass); 
            const req=await User.findByIdAndUpdate(user._id,{password:hPass});
            console.log(req);
            return res.status(200).json({message:"Passoword successfully updated"});
            
      } catch (err) {
           console.log(err);
           return res.status(400).json({message:"some thing went wrong ",error:err});
      }

}));

export default route;
import express from 'express';
import dotenv from "dotenv";
// import { checkUserExist, hashPassword, isValidGmail } from '../../controllers/auth.js';

import asyncHandler from '../../controllers/asyncHandler.js';
import User from '../../DB/Model/user.js';
import { checkUserExist, hashPassword, isValidGmail } from '../../controllers/auth/index.js';
import jwt from "jsonwebtoken";
import bcrypt from 'bcrypt';
import { sendVerificationEmail } from '../../controllers/auth/emailSendController.js';
import Tempuser from '../../DB/Model/tempUser.js';

const route=express.Router();
dotenv.config();


route.post("/signup",  async (req, res) => {
     console.log("🔵 signup route hit!");
    const user = req.body;
    console.log(user);
    const { email, password ,name} = user;
    const username=name;
    // console.log(user);
    if (!isValidGmail(email)) return res.status(400).json({ message: "Please enter a valid Gmail address" });
    // const isExists=await checkUserExist(email);
    // const isUsername=await User.findOne({username:username}).catch((e)=>console.log(e));
    // console.log(isExists || isUsername);
    // if (isExists) {
    //     return res.status(409).json({ message: "User already exists" });
    // }
     const isExists=await Tempuser.findOne({email:email});
     const isUsername=await Tempuser.findOne({username:name});
     if(isExists) return res.status(400).json({message:"Ur already exist so please login it"});
     if(isUsername) return res.status(400).json({message:"this is username is already taken"});


    const hashedPassword=await hashPassword(password);
    try {
    //      const isUserCreated=await User.create({
    //     email:email,
    //     password:hashedPassword,
    //     username:username,
        
    // })
      const isTempCreated=await Tempuser.create({
            email:email,
            password:hashedPassword,
            username:name
        })
        // return res.status(200).json({message:"ur account successfully was added"});
        console.log("this is from isUserCreated",isTempCreated);
    } catch (error) {
        console.log("got error when insterting new user:",error);
        if (error.code === 11000) {
        return res.status(400).json({ message: "Email already exists" });
        }
        
    }
   
    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "10m" });

  try {
    await sendVerificationEmail(email, token);
    res.status(200).json({ message: "Verification email sent!" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to send email" });
  }
})



route.post("/login",asyncHandler( async (req, res) => {
    console.log(req.body);
    // console.log("Hellow");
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

// route.post("/verify:token",async (req,res)=>{
//       const token=req.params.token;
//       console.log(token);
//       if (!token) {
//         return res.status(400).json({message:"token is not available"});
//       }
//       const isvalidUser=jwt.verify(token,process.env.JWT_SECRET);
//       console.log(isvalidUser);
//       if (!isvalidUser) {
//         console.log("something went wrong or u exceeded ur token limits");
//         return res.status(400).json({message:"token is expired"});
//       }
//       const {email}=isvalidUser;
//       try {
//          const user=await Tempuser.findOne({email});
//          if (!user) {
//             return res.status(201).json({message:"please try again something went wrong"});
//          }
//             const successcreated=await User.create(user);
//             console.log(successcreated);
//             return res.status(200).json({message:"User is successfully created"});
            
//       } catch (err) {
//            console.log(err);
//            return res.status(400).json({message:"some thing went wrong ",error:err});
//       }

// })

route.get('/verify/:token', async (req, res) => {
  const token = req.params.token?.trim();
  if (!token) return res.status(400).json({ ok: false, message: 'Missing token' });

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch (e) {
    return res.status(400).json({ ok: false, message: 'Token invalid or expired' });
  }

  const { email } = payload;
  try {
    // grab pending user (lean = plain object, faster)
    const pending = await Tempuser.findOne({ email }).lean();
    if (!pending) {
      // Might have been TTL-deleted or already consumed
      return res.status(410).json({ ok: false, message: 'Pending user not found (expired or already verified)' });
    }

    // create-if-absent in final users (idempotent)
    const toInsert = {
      username: pending.username,
      email: pending.email,
      password: pending.password,       // already hashed (assumption)
      emailVerifiedAt: new Date(),
      createdAt: new Date(),
    };

    const result = await User.updateOne(
      { email: pending.email },
      { $setOnInsert: toInsert },
      { upsert: true }
    );

    // remove temp (don’t block on it)
    Tempuser.deleteOne({ _id: pending._id }).catch(() => {});

    // optional: set a login/session cookie here, then frontend can go straight to onboarding
    // res.cookie('sid', sessionId, { httpOnly: true, sameSite: 'lax', secure: false });

    return res.status(200).json({
      ok: true,
      message: result.upsertedCount ? 'User created' : 'User already verified',
      onboarding: true,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, message: 'Server error', error: String(err) });
  }
});



export default route;
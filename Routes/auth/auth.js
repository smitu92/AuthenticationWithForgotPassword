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
import { verifyRefresh, signAccessToken, signRefreshToken, newRefreshJti, refreshCookieOptions } from '../../utils/jwt.js';
import { requireSessionOrJwt } from '../../middleware/varifyJwt.js';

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


route.post('/login', async (req, res) => {
  console.log("hellow this is apna changa buddy login");
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ ok:false, message:'Invalid credentials' });

  const ok = bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ ok:false, message:'Invalid credentials' });
    // This handles older user documents created before the schema change.
    if (!user.authProvider) {
      user.authProvider = 'local';
    }

    // Now, let's also ensure a user with an OAuth account can't log in here.
    if (user.authProvider !== 'local') {
      return res.status(401).json({ ok: false, message: 'Please login with your GitHub account' });
    }
  const jti = newRefreshJti();
  user.currentRefreshTokenId = jti;
  const u=await user.save();
  console.log(u);
  const refresh = signRefreshToken(user._id, jti);
  res.clearCookie('rt', { path: '/' });
  res.clearCookie('rt', { path: '/auth/refresh' });
  res.cookie('rt', refresh, refreshCookieOptions);
  const access = signAccessToken(user);
  return res.json({ ok:true, accessToken: access });
});


route.post('/refresh', async (req, res) => {
  const token = req.cookies?.rt;
  // console.log(token);
  if (!token) return res.status(401).json({ ok:false, message:'No refresh token' });

  let payload;
  try {
    payload = verifyRefresh(token);
  // console.log("hello this is baby refresh 2")
  } catch(e) {
    console.log(e);
    return res.status(401).json({ ok:false, message:'Invalid refresh' });
  }

  const user = await User.findById(payload.sub);
  // console.log("user from refresh before setting currentRefreshTokenId",user);

  if (!user) return res.status(401).json({ ok:false, message:'User not found' });

  // check jti matches the latest one (rotation)
  if (user.currentRefreshTokenId !== payload.jti) {
    console.log(payload.jti);
    console.log(user.currentRefreshTokenId,"\n");
    return res.status(401).json({ ok:false, message:'Stale refresh token' });
  }

  // rotate jti
  const newJti = newRefreshJti();
  user.currentRefreshTokenId = newJti;
  const l=await user.save();
  // console.log("user from refresh after setting currentRefreshTokenId",l);
  // console.log("hello this is baby refresh")
  const newRefresh = signRefreshToken(user._id, newJti);
  res.clearCookie('rt', { path: '/' });
  res.clearCookie('rt', { path: '/auth/refresh' });
  res.cookie('rt', newRefresh, refreshCookieOptions);

  const access = signAccessToken(user);
  // console.log("access:",access);
  return res.json({ ok:true, accessToken: access });
});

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


route.get('/verify/', async (req, res) => {
  // http://localhost:2000/auth/verify?token=${encodeURIComponent(token)}
  // const token = req.params.token?.trim();
   const token = req.query.token?.trim();

  if (!token) return res.status(400).json({ ok:false, message:'Missing token' });

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET); // <-- your email-verify secret
  } catch {
    return res.status(400).json({ ok:false, message:'Token invalid/expired' });
  }

  const { email } = payload;

  // find pending
  const pending = await Tempuser.findOne({ email }).lean();
  if (!pending) return res.status(410).json({ ok:false, message:'Expired or already verified' });

  // upsert into users (idempotent)
  const up = await User.updateOne(
    { email: pending.email },
    {
      $setOnInsert: {
        email: pending.email,
        username: pending.username,
        password: pending.password, // already hashed
        emailVerifiedAt: new Date(),
        createdAt: new Date(),
      }
    },
    { upsert: true }
  );

  // fetch user (either newly inserted or existing)
  const user = await User.findOne({ email: pending.email });

  // rotate refresh jti + set cookie
  const jti = newRefreshJti();
  user.currentRefreshTokenId = jti;
  const r=await user.save();
  const refresh = signRefreshToken(user._id, jti);
  res.cookie('rt', refresh, refreshCookieOptions);

  // short-lived access token in response body
  const access = signAccessToken(user);

  // best-effort cleanup
  Tempuser.deleteOne({ _id: pending._id }).catch(()=>{});

  return res.json({ ok:true, accessToken: access, onboarding: true });
});

// routes/auth.logout.js
route.post('/logout',requireSessionOrJwt, async (req, res) => {
  const userId=req.userId;

  try {
    // if authenticated, clear currentRefreshTokenId (optional)
    // or look up by cookie payload like in /refresh
      const user=await User.findById(userId);
      user.currentRefreshTokenId=null;
  } catch {}
  res.clearCookie('rt', { path: '/' });
  return res.json({ ok:true });
});


export default route;
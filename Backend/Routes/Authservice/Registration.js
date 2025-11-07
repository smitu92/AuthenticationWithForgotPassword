import express from 'express';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import Tempuser from '../../DB/Model/tempUser.js';
import { sendVerificationEmail } from '../../controllers/auth/emailSendController.js';
import User from '../../DB/Model/user.js';
import { sendUserCreated } from './webhooks/sender.js';
import { CODES, PENDING } from '../lib/config.js';
import { hashPassword, isValidGmail } from '../../controllers/auth/index.js';
const router=express.Router();

dotenv.config();


router.post("/registration",  async (req, res) => {
     console.log("🔵 signup route hit!");
     const {state}=req.query;
     if (!state) return res.json({message:"state is invalid or expired"})
    const user = req.body;
    console.log(user);
    const { email, password ,name} = user;
    // console.log(user);
    if (!isValidGmail(email)) return res.status(400).json({ message: "Please enter a valid Gmail address" });
 
     const isExists=await Tempuser.findOne({email:email});
     const isUsername=await Tempuser.findOne({username:name});
     if(isExists) return res.status(400).json({message:"Ur already exist so please login it"});
     if(isUsername) return res.status(400).json({message:"this is username is already taken"});


    const hashedPassword=await hashPassword(password);
    try {
  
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
    await sendVerificationEmail(email, token,state);
    // res.redirect(`http://localhost:2000/auth/verify-email?token=${token}`);
    res.status(200).json({ message: "Verification email sent!" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to send email" });
  }
})




//this verify user has valid Email 
router.get('/verify', async (req, res) => {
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
  const u=await User.create({
      email:pending.email,
      username:pending.username,
      authProvider:"local",
      password:pending.password

  });
  if (!u) {console.log("user is not created")};
  const payloadOfuser={
       username:u.username,
       _id:u._id
  }
  const chatres=await sendUserCreated(payloadOfuser);
  const data=chatres.res;
  console.log(chatres);
  
  if (data.ok) {
           const { state } = req.query;
           console.log("this is req.query",req.query);
           const pendingOfstate = PENDING.get(state);
           console.log(pendingOfstate);
           if (!pendingOfstate) return res.status(400).json({message:"missing/expired state"});
           const code = crypto.randomBytes(24).toString("hex");
               CODES.set(code, {
                 client_id:  pendingOfstate.client_id,
                 redirect_uri:  pendingOfstate.redirect_uri,
                 code_challenge:  pendingOfstate.code_challenge,
                 sub: u._id.toString(),
                 exp: Date.now() + 2 * 60 * 1000,
               });
               PENDING.delete(state);
           
               // redirect back to Chat FE with code + state
               const url = new URL( pendingOfstate.redirect_uri);
               url.searchParams.set("code", code);
               url.searchParams.set("state", state);
               console.log(url);
               return res.status(200).json({redirectUrl:url.toString()});
  }
  else{
        await u.deleteOne(u._id);
       res.status(500).json({message:"chat got some trouble while adding user into db"});
  }
  
  return res.json({ ok:true, AuthorizationCode:Auth_code});
});




export default router;
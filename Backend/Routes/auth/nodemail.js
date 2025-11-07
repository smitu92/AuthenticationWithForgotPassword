import express from 'express';
import User from '../../DB/Model/user.js';
import jwt from "jsonwebtoken";
const route=express.Router();

route.get("/verify-email", async (req, res) => {

  const {state,token}=req.query;
  console.log(token);

  console.log("this verify email (1st)");
  if (!token) return res.status(400).send("Missing token");
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET );
    const { email } = decoded;
    // console.log("email:",email);
    const user=await User.findOne({email});
    // console.log("User",user);
    console.log(email);
    res.status(200).redirect(`http://localhost:5173/auth/verify?token=${token}&state=${encodeURIComponent(state)}`);
  } catch (err) {
    console.log(err);
    res.status(400).send("Invalid or expired token");
  }
  
});

export default route;
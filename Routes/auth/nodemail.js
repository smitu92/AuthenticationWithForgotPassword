import express from 'express';
import User from '../../DB/Model/user.js';
import jwt from "jsonwebtoken";
const route=express.Router();

route.get("/verify-email", async (req, res) => {
  const token = req.query.token;
  console.log(token);
  console.log(process.env.JWT_SECRET);
  console.log("this verify email (1st)");
  if (!token) return res.status(400).send("Missing token");
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET );
    const { email } = decoded;
    // console.log("email:",email);
    const user=await User.findOne({email});
    // console.log("User",user);
    res.status(200).redirect(`http://localhost:5173/auth/resetPassword/${token}`);
  } catch (err) {
    console.log(err);
    res.status(400).send("Invalid or expired token");
  }
  
});

export default route;
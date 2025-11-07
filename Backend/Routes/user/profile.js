import express from "express";
const route=express.Router();

route.patch('/user/profile', requireAuth, async (req,res)=>{ /* ... */ });

export default route
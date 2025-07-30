import express from 'express';
import { verifyJWT } from '../../middleware/authMiddleware/varifyJwt.js';
const route=express.Router();

route.get("/name", verifyJWT, (req, res) => {
    console.log("hello this is tanjiro kasa kay");
    res.send("hello i am tanjiro kasakay mumbai");
})

export default route;
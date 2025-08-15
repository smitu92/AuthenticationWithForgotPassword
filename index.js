import express from 'express';
import cookieParser from 'cookie-parser';

import authRouter from './Routes/auth/auth.js';
import nodemailRouter from './Routes/auth/nodemail.js';
import  user from './Routes/user/index.js';
import Main from './DB/index.js';
import cors from 'cors';
import passport from 'passport';
import session from 'express-session';
import dotenv from "dotenv";
import Ologin from "./Routes/auth/login.js";
import { gitHubAuthSetup } from './utils/Oauth.js';
const secreatKey = "smit89899adh";
const app = express();

app.use(cors({
    origin:"http://localhost:5173",
     credentials: true 
}));

dotenv.config();

app.use(express.json());
app.use(cookieParser());     
app.use(express.urlencoded({ extended: true }));
gitHubAuthSetup(app);

await Main(); 


// app.use("/auth",auth);
// app.use("/auth",nodemail);
// app.use("/auth",Ologin);

// Create a single parent router for all authentication routes.
const authParentRouter = express.Router();

// Mount all of your auth-related routers on the parent router.
authParentRouter.use('/', authRouter);
authParentRouter.use('/', nodemailRouter);
authParentRouter.use('/', Ologin);
app.use("/auth", authParentRouter);
app.use("/user", user);   



app.get("/", (req, res) => {
    res.send("hello this is authentication");
})

app.listen("2000", () => {
    console.log("hello this works on 2000 ports");
})


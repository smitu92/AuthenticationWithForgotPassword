import express from 'express';
import cookieParser from 'cookie-parser';

import authRouter from './src/routes/auth/auth.js';
import nodemailRouter from './src/routes/auth/nodemail.js';
import  user from './src/routes/user/index.js';
import Main from './src/DB/index.js';
import cors from 'cors';
import passport from 'passport';
import session from 'express-session';
import dotenv from "dotenv";
import Ologin from "./src/routes/auth/login.js";
import { gitHubAuthSetup } from './src/utils/Oauth.js';
import Login from './src/routes/Authservice/login.js'
import token from './src/routes/Authservice/token.js'
import refresh from './src/routes/Authservice/refresh.js'
import authRegistration from './src/routes/Authservice/Registration.js'
const secreatKey = "smit89899adh";
const app = express();

app.use(cors({
     origin:["http://localhost:5173", "http://localhost:5174",'http://localhost/2001'],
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
const auth_serviceParentRouter=express.Router();
// Mount all of your auth-related routers on the parent router.
authParentRouter.use('/', authRouter);
authParentRouter.use('/', nodemailRouter);
authParentRouter.use('/', Ologin);

auth_serviceParentRouter.use("/",Login);
auth_serviceParentRouter.use("/",token);
auth_serviceParentRouter.use("/",refresh);
auth_serviceParentRouter.use("/",authRegistration );

app.use("/auth", authParentRouter);
app.use("/authservice",auth_serviceParentRouter);
app.use("/user", user);   



app.get("/", (req, res) => {
    res.send("hello this is authentication");
})

app.listen("2005", () => {
    console.log("hello this works on 2000 ports");
})


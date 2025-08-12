import express from 'express';


import auth from './Routes/auth/auth.js';
import nodemail from './Routes/auth/nodemail.js';
import  user from './Routes/user/index.js';
import Main from './DB/index.js';
import cors from 'cors';
const secreatKey = "smit89899adh";
const app = express();
app.use(cors({
    origin:"http://localhost:5173",
     credentials: true 
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
await Main(); 



app.use("/auth",auth);
app.use("/auth",nodemail);
app.use("/",user);


app.get("/", (req, res) => {
    res.send("hello this is authentication");
})

app.listen("2000", () => {
    console.log("hello this works on 2000 ports");
})


import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const Mongo_Url=process.env.Mongo_URL;
export default async function Main() {
    mongoose.connect(Mongo_Url).then(()=>{
         console.log("MongoDB successfully conntected ");
    }
    ).catch((err)=>{
         console.error("❌ MongoDB connection failed:", err);
    })
}
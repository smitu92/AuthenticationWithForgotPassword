 import mongoose, { model } from "mongoose";
import { required } from "zod/mini";

 const TempUserSchemaDefine={
     username:{
        type:String,
        unique: true,
        required:true
     },
     email:{
        type:String,
        unique:true,
        required:true,
     },
     password:{
        type:String,
        required:true
     },
     createdAt: {
        type: Date,
        default: Date.now,
        expires: 600
    }
 }

 const TempUserSchema=new mongoose.Schema(TempUserSchemaDefine);
 const Tempuser=mongoose.model("tempUser",TempUserSchema);
 export default Tempuser;
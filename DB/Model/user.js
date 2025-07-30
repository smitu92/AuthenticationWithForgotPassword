import mongoose from "mongoose";


const userSchemaDefine={
     email:{
        type:String,
        unique: true,
        required:true

     },
     password:{
         type:String,

     },
     username:{
          type:String,
          unique: true
     },
     createdAt:{
        type:Date,
        default:Date.now(),
     }

}
const userSchema= new mongoose.Schema(userSchemaDefine);


const User=mongoose.model("user",userSchema);
export default User;

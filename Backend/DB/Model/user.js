import mongoose from "mongoose";


const userSchemaDefine = {
   email: {
      type: String,
      unique: true,
      required: true

   },
   password: {
      type: String,

   },
   username: {
      type: String,
      unique: true
   },
   createdAt: {
      type: Date,
      default: Date.now(),
   },
   currentRefreshTokenId: { type: String, default: null },
   authProvider_id: {
      type: String,
      unique: true,
      sparse: true // This allows the unique index to ignore null values.
   },
   authProvider: {
    type: String,
    enum: ['local', 'github'], // The allowed values
    required: true, // This field is mandatory for every user
  },

}
const userSchema = new mongoose.Schema(userSchemaDefine);


const User = mongoose.model("user", userSchema);
export default User;

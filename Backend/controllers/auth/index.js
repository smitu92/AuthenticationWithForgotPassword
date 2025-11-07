import bcrypt from 'bcrypt';
import User from '../../DB/Model/user.js';


export function isValidGmail(email) {
  return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
}

export async function hashPassword(password) {
    try {   

            
            const salt=await bcrypt.genSalt(12)
            const hashedPass=await bcrypt.hash(String(password),salt);
            return hashedPass
    } catch (error) {
             return error;
    }
   
}

export async function comparePassword(password,hashedPass) {
        try {
              const isCorrectPass=  bcrypt.compare(String(password),hashedPass);
              return isCorrectPass;
        } catch (error) {
            //  console.log(error);
            return error;
        }
}



export async function checkUserExist(emailid) {
        // console.log(await User.listIndexes());
        try {
           const  isUserExist=await User.findOne({email:emailid});
             return isUserExist;
        } catch (err) {
             console.log("userfind err:",err);
             return err;
        }
       

}
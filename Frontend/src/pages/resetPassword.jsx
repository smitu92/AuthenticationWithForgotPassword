import { useParams } from "react-router-dom";
import API from "../api"
import { useState } from "react";

export default function ResetPass() {
    const {token}=useParams();
    console.log(token);
    const [newPass,setNewPass]=useState({pass:"",re_pass:""});
    function handlePass(e){
   
            const name=e.target.name;
            const value=e.target.value;
            
            setNewPass({...newPass,[name]:value})
    }
   async  function handleSubmit(e) {
    e.preventDefault() 
        try {
           const req=await API.post(`auth/resetPassword/${token}`,{newPassword:newPass.pass});
           alert(req.data.message);
        } catch (error) {
            console.log(error);
        }
     }
          
    
            return(<>
              <form  onSubmit={handleSubmit} >
                   <label htmlFor="">
                      Enter ur NewPass:
                     <input type="text" name="pass" value={newPass.pass} onChange={ handlePass} />
                    </label> 
                    <label htmlFor=" ">
                        ReEnterPassword:
                        <input type="text" name="re_pass" value={newPass.re_pass} onChange={ handlePass} />
                    </label>
            
              <button>Okay</button>
              </form>
            </>)
}
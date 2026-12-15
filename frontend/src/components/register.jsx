import { useState } from "react";
import  axios  from "axios";

function Register()
{
    let [user,setUser] = useState(
        {
            "userName":"",
            "email":"",
            "passord":""
        })
        const changed=(e)=>
        {
            let name=e.target.name
            let value=e.target.value
            setUser({...user,[name]:value})
            
        }
        const sendData=async(e)=>
        {
            e.preventDefault()
            try{
            const res=await axios.post("http://localhost:5000/api/userRoutes/register",user)
            

            }
            catch(error)
            {
                console.log(error.message)
            }
        }
        
        return(
            <>
            <form>
            <p>Registration Form</p>
            <input type="text" name="userName" onChange={(changed)}></input>
            <input type="email" name="email" onChange={(changed)}></input>
            <input type="password" name="password" onChange={(changed)}></input>
            <button onClick={sendData}>submit</button>
            </form>
            </>
        )
    
}
export default Register
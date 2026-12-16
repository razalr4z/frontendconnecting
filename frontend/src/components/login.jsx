import { useState } from "react";
import { BASEURL } from "../config";
import { Navigate, useNavigate } from "react-router-dom"
import  axios  from "axios";

function Register()
{
    const navigate=useNavigate()
    let [user,setUser] = useState(
        {
            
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
            const res=await axios.post(`${BASEURL}/api/userRoutes/login`,user,
                {withCredentials: true}
            )
            localStorage.setItem("accessToken",res.data.accessToken)
            navigate('/home')
            console.log(res.data)

            }
            catch(error)
            {
                console.log(error.message)
            }
        }
        
        return(
            <>
            <form>
            <p>Login Form</p>
            <label>Email:</label><input type="email" name="email" onChange={(changed)}></input><br></br>
            <label>Password:</label><input type="password" name="password" onChange={(changed)}></input><br></br>
            <button onClick={sendData}>submit</button>
            </form>
            </>
        )
    
}
export default Register
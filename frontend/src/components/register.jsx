import { useState } from "react";
import { BASEURL } from "../config";
import { Navigate, useNavigate } from "react-router-dom"
import  axios  from "axios";

function Register()
{
    const navigate=useNavigate()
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
            const res=await axios.post(`${BASEURL}/api/userRoutes/register`,user,
                {withCredentials: true}
            )
            localStorage.setItem("accessToken",res.data.accessToken)
            navigate('/login')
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
            <h1>Registration Form</h1>
            <label>Username:</label><input type="text" name="userName" onChange={(changed)}></input><br></br>
            <label>Email:</label><input type="email" name="email" onChange={(changed)}></input><br></br>
            <label>Password:</label><input type="password" name="password" onChange={(changed)}></input><br></br>
            <button onClick={sendData}>submit</button>
            </form>
            </>
        )
    
}
export default Register
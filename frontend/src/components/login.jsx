
import { useState } from "react";
import { BASEURL } from "../config";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: "",
        password: ""
    });

    const changed = (e) => {
        let name = e.target.name;
        let value = e.target.value;

        setUser({ ...user, [name]: value });
    };

    const sendData = async (e) => {
        e.preventDefault();

        try {

            const res = await axios.post(
                `${BASEURL}/api/userRoutes/login`,
                user,
                { withCredentials: true }
            );

            localStorage.setItem(
                "accessToken",
                res.data.accessToken
            );

            console.log(res.data);

            alert("Login successful");

            navigate("/home");

        }
        catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    return (
        <>
            <form onSubmit={sendData}>

                <h1>Login Form</h1>

                <label>Email:</label>
                <input
                    type="email"
                    name="email"
                    value={user.email}
                    onChange={changed}
                />
                <br />

                <label>Password:</label>
                <input
                    type="password"
                    name="password"
                    value={user.password}
                    onChange={changed}
                />
                <br />

                <button type="submit">Login</button>

            </form>
        </>
    );
}

export default Login;

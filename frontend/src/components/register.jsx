
import { useState } from "react";
import { BASEURL } from "../config";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        userName: "",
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
                `${BASEURL}/api/userRoutes/register`,
                user
            );

            console.log(res.data);

            alert("Registration successful");

            navigate("/login");

        }
        catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    return (
        <>
            <form onSubmit={sendData}>

                <h1>Registration Form</h1>

                <label>Username:</label>
                <input
                    type="text"
                    name="userName"
                    value={user.userName}
                    onChange={changed}
                />
                <br />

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

                <button type="submit">Register</button>

            </form>
        </>
    );
}

export default Register;

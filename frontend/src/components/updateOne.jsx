
import { useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { BASEURL } from "../config";

export default function updateBook() {

    const navigate = useNavigate();
    const {id}=useParams()
    const [book, setBook] = useState({
        bookName: "",
        bookPrice: "",
        stock: "",
        image: null
    });

    const change = (e) => {

        let { name, value, files } = e.target;

        if (name === "image") {
            setBook({ ...book, [name]: files[0] });
        }
        else {
            setBook({ ...book, [name]: value });
        }
    };

    const sendData = async (e) => {

        e.preventDefault();

        try {

            let token = localStorage.getItem("accessToken");

            const formData = new FormData();

            formData.append("bookName", book.bookName);
            formData.append("bookPrice", book.bookPrice);
            formData.append("stock", book.stock);

            if (book.image) {
                formData.append("image", book.image);
            }

            let res;

            try {

                res = await axios.post(
                    `${BASEURL}/api/bookRoutes/`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

            }
            catch (error) {

                if (error.response?.status !== 401) {
                    throw error;
                }

                const refreshRes = await axios.post(
                    `${BASEURL}/api/userRoutes/Refresh`,
                    {},
                    { withCredentials: true }
                );

                token = refreshRes.data.accessToken;

                localStorage.setItem("accessToken", token);

                res = await axios.post(
                    `${BASEURL}/api/bookRoutes/`,
                    formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

            }

            console.log(res.data);

            alert("Book added successfully");

            navigate("/home");

        }
        catch (error) {

            console.log(error.response?.data || error.message);

            if (
                error.response?.status === 401 ||
                error.response?.status === 403
            ) {
                localStorage.removeItem("accessToken");
                navigate("/login");
            }

        }
    };

    return (
        <>
            <form onSubmit={sendData}>

                <h1>Add Book</h1>

                <label>Name:</label>
                <input
                    type="text"
                    name="bookName"
                    onChange={change}
                />
                <br />

                <label>Price:</label>
                <input
                    type="number"
                    name="bookPrice"
                    onChange={change}
                />
                <br />

                <label>Stock:</label>
                <input
                    type="number"
                    name="stock"
                    onChange={change}
                />
                <br />

                <label>Image:</label>
                <input
                    type="file"
                    name="image"
                    onChange={change}
                />
                <br />

                <button type="submit">Submit</button>

            </form>
        </>
    );
}


import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { BASEURL } from "../config";

function ViewOne() {

    const [data, setData] = useState({});

    const navigate = useNavigate();

    const { _id } = useParams();

    const fetchdata = async () => {

        try {

            let token = localStorage.getItem("accessToken");

            let res;

            try {

                res = await axios.get(
                    `${BASEURL}/api/bookRoutes/${_id}`,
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

                res = await axios.get(
                    `${BASEURL}/api/bookRoutes/${_id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

            }

            setData(res.data.data);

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

    const deleteBook = async () => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this book?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            let token = localStorage.getItem("accessToken");

            let res;

            try {

                res = await axios.delete(
                    `${BASEURL}/api/bookRoutes/${_id}`,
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

                res = await axios.delete(
                    `${BASEURL}/api/bookRoutes/${_id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

            }

            console.log(res.data);

            alert("Book deleted successfully");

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

    useEffect(() => {

        fetchdata();

    }, [_id]);

    return (

        <div>

            <nav className="navbar">

                <h2>BookStore</h2>

                <button onClick={() => navigate("/home")}>
                    Back to Home
                </button>

            </nav>

            <div className="book-details">

                <img
                    src={
                        data.image
                            ? `${BASEURL}${data.image}`
                            : ""
                    }
                    alt={data.bookName || "Book"}
                />

                <h2>{data.bookName}</h2>

                <p className="book-price">
                    ₹{data.bookPrice}
                </p>

                <p>
                    {data.stock} in stock
                </p>

                <button onClick={deleteBook}>
                    Delete Book
                </button>

                <button onClick={() => navigate("/home")}>
                    Back
                </button>

            </div>

        </div>

    );

}

export default ViewOne;

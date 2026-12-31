
import { useState, useEffect } from "react";
import { BASEURL } from "../config";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Home() {

    const navigate = useNavigate();

    const [book, setBook] = useState([]);

    const fetchBooks = async () => {

        try {

            let token = localStorage.getItem("accessToken");
            let res;

            try {

                res = await axios.get(
                    `${BASEURL}/api/bookRoutes/`,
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
                    `${BASEURL}/api/bookRoutes/`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

            }

            setBook(res.data.data);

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
        fetchBooks();
    }, []);

    return (

        <div>

            <nav className="navbar">

                <h2>BookStore</h2>

                <div>
                    <button onClick={() => navigate("/addBook")}>
                        Add Book
                    </button>

                    <button onClick={() => {
                        localStorage.removeItem("accessToken");
                        navigate("/login");
                    }}>
                        Logout
                    </button>
                </div>

            </nav>

            <h1>Available Books</h1>

            <div className="book-container">

                {book.length === 0 ? (

                    <h2>No books available</h2>

                ) : (

                    book.map((c) => (

                        <div className="book-card" key={c._id}>

                            <img
                                src={`${BASEURL}${c.image}`}
                                alt={c.bookName}
                            />

                            <h2>{c.bookName}</h2>

                            <p className="book-price">
                                ₹{c.bookPrice}
                            </p>

                            <p>
                                {c.stock} in stock
                            </p>

                            <button
                                onClick={() =>
                                    navigate(`/home/viewone/${c._id}`)
                                }
                            >
                                View Details
                            </button>

                        </div>

                    ))

                )}

            </div>

        </div>

    );

}

export default Home;


import './App.css';

import {
    BrowserRouter,
    Routes,
    Route
} from 'react-router-dom';

import Login from './components/login';
import Register from './components/register';
import Home from './components/home';
import ViewOne from './components/viewone';
import AddBook from './components/addBook';

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Register />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/home"
                    element={<Home />}
                />

                <Route
                    path="/addBook"
                    element={<AddBook />}
                />

                <Route
                    path="/home/viewone/:_id"
                    element={<ViewOne />}
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;

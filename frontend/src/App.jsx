
import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Login from './components/login'
import Register from './components/register'
import Home from './components/home'
function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Register/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/home" element={<Home/>}></Route>

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App

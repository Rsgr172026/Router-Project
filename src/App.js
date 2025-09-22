import { Routes,Route, } from "react-router-dom";
import "./App.css";
import Navbar from"./Components/Navbar"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Dashboard from "./pages/Dashboard"
import { useState } from "react";
import { Toaster } from "react-hot-toast";
import PrivateRoute from "./Components/PrivateRoute";



function App(){
const [isLoggedIn, setIsLoggedIn] = useState(false);


    return(
        <div className="w-screen h-screen bg-richblack-900 flex flex-col">
            <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn = {setIsLoggedIn}/>
            <Toaster />

<Routes>

<Route path ="/" element={<Home/>} />
<Route path ="login" element={<Login setIsloggedIn={setIsLoggedIn}/>} />
<Route path ="signup" element={<Signup setIsloggedIn={setIsLoggedIn}/>} />
<Route path ="Dashboard" element={

<PrivateRoute isLoggedIn={isLoggedIn}>
    <Dashboard/>
    </PrivateRoute>
    } />



</Routes>



        </div>
    )
}
export default App;

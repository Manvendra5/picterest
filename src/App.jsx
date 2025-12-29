import Navbar from "./components/Navbar/Navbar"
import "./index.css"
import { Routes, Route } from "react-router"
import Home from "./pages/Home/Home"
import MyPics from "./pages/MyPics/MyPics"
export default function App() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route index element={<Home />} />
                <Route path="/:user" element={<Home />} />
                <Route path="/mypics" element={<MyPics />} />
            </Routes>
        </>
    )
}
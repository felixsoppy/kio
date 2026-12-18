import './App.css'
import Navbar from './Components/Navbar'
import Home from '../src/Pages/Home'
import AboutUs from './Pages/AboutUs'
import { Route, Routes } from 'react-router-dom'
import OurService from './Pages/OurService'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/service" element={<OurService />} />
      </Routes>
      
    </>
  )
}

export default App

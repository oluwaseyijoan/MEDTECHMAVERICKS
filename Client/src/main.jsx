import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import './index.css'
import App from './App.jsx'
import About from './pages/about.jsx' 
import Contact from './pages/contact.jsx'
import Services from './pages/services.jsx'
import Navbar from './components/Navbar.jsx'
import SignupForm  from './components/auth/signupForm.jsx'
import SignupFormDoctor from './components/auth/signupFormDotor.jsx'
import DoctorDashboard from './doctorSection/doctorsDashboard.jsx'
import GeneralLogin from './components/auth/login.jsx'
import {GoogleOAuthProvider} from "@react-oauth/google"
import Dashboard from './userSection/dashboard.jsx'
import DoctorAvailability from './doctorSection/doctorAvailability.jsx'
import { Toaster } from "@/components/ui/sonner"


const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId= {CLIENT_ID} >
    <BrowserRouter>
    <Navbar/>
      <Routes>
        
        <Route path="/" element={<App />} />
        <Route path="/about" element={<About />} /> 
        <Route path="/contact" element={<Contact />} /> 
        <Route path="/services" element={<Services />} /> 
        <Route path="/signup"element={<SignupForm/>}/>
        <Route path="/signupdoctor"element={<SignupFormDoctor/>}/>
        <Route path="/doctor/dashboard" element={<DoctorDashboard/>}/>
        <Route path="/login"element={<GeneralLogin/>}/>
        <Route path="/dashboard" element={< Dashboard/>} />
        <Route path='/doctor/availability' element={<DoctorAvailability/>}/>
        
      </Routes>
    </BrowserRouter>
    </GoogleOAuthProvider>
    <Toaster/>
  </StrictMode>,
)

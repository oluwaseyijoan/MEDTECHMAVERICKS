import { Link, useNavigate, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
import { Ambulance } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

 useEffect(() => {
  const checkAuth = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/users/status", {
        credentials: "include",
      })
      if (!res.ok) {
        setIsLoggedIn(false)
        return
      }
      const data = await res.json()
      setIsLoggedIn(data.loggedIn)
    } catch (err) {
      setIsLoggedIn(false)
    }
  }

  checkAuth()
}, [location])


  const handleLogout = async () => {
    await fetch("http://localhost:3000/api/users/logout", {
      method: "POST",
      credentials: "include",
    })
    setIsLoggedIn(false)
    navigate("/login")
  }

  return (
    <header className="flex justify-between items-center py-4 px-8 shadow-sm bg-white">
      <div className="flex items-center gap-2 font-bold text-xl text-indigo-600 ml-8">
        <Ambulance className="w-10 h-10 text-indigo-600" />
        MEDTECH MAVERICKS
      </div>

      <nav className="hidden md:flex gap-6 text-gray-600 font-medium">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/doctosDashboard">Doctors</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="flex gap-3">
        {isLoggedIn ? (
          <Button variant="outline" className="cursor-pointer" onClick={handleLogout}>
            Logout
          </Button>
        ) : (
          <>
            <Button variant="outline" className="cursor-pointer" asChild>
              <Link to="/login">Sign in</Link>
            </Button>
            <Button className="cursor-pointer" asChild>
              <Link to="/signup">Sign up</Link>
            </Button>
          </>
        )}
      </div>
    </header>
  )
}

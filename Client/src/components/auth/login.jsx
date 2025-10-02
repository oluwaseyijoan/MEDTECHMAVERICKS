import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Loader2, User, Stethoscope } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { GoogleLogin } from "@react-oauth/google"
import {jwtDecode} from "jwt-decode"

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"


export default function GeneralLogin() {
   const navigate = useNavigate()
  const [doctor, setDoctor] = useState(null)

    const handleGoogleAuthSuccess = async(credentialResponse)=>{
    const decode = jwtDecode(credentialResponse.credential)
    console.log("decoded info",decode)

    const res = await fetch("http://localhost:3000/api/users/googleAuth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: decode.email, name: decode.name }),
      })
       const data = await res.json()
    if (res.ok) {
      setDoctor(data)
      alert(`Welcome ${data.role === "doctor" ? "Dr. " : ""}${data.name}`);
       navigate("/doctor/dashboard")
    } else {
      alert(data.message)
    }
      
  } 
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const [userForm, setUserForm] = useState({
    email: "",
    password: "",
    role: "user",
  })

  const [doctorForm, setDoctorForm] = useState({
    hospitalId: "",
    password: "",
  })

  const handleChange = (e, type) => {
    if (type === "user") {
      setUserForm({ ...userForm, [e.target.name]: e.target.value })
    } else {
      setDoctorForm({ ...doctorForm, [e.target.name]: e.target.value })
    }
  }

  const handleSubmit = async (e, role) => {
    e.preventDefault()
    setLoading(true)
    setError("")

 
    try {
      const url =
        role === "user"
          ? "http://localhost:3000/api/users/login"
          : "http://localhost:3000/api/doctors/login"

      const body = role === "user" ? userForm : doctorForm

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(body),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.message || "Login failed")

      alert(`Welcome ${role === "user" ? data.name : `Dr. ${data.name}`}`)


        if (role === "user") {
        navigate("/dashboard")   
      } else {
        navigate("/doctor/dashboard")   
      }
      
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
      
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-50">
      <Card className="w-full max-w-md shadow-lg rounded-2xl">
        <CardHeader className="text-center p-6">
          <CardTitle className="text-2xl font-bold text-indigo-700">
            Login
          </CardTitle>
          <p className="text-slate-500 text-sm mt-1">
            your WEALTH is your HEALTH
          </p>
        </CardHeader>

        <CardContent className="px-6 pb-6">
          <Tabs defaultValue="user" className="w-full">
            <TabsList className="grid grid-cols-2 mb-4">
              <TabsTrigger value="user" className="flex items-center gap-2">
                <User className="w-4 h-4" /> User
              </TabsTrigger>
              <TabsTrigger value="doctor" className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4" /> Doctor
              </TabsTrigger>
            </TabsList>

            <GoogleLogin 
            onSuccess={handleGoogleAuthSuccess}
            onError={() => console.log("Login Failed")}
            />
            <TabsContent value="user">
              <form
                onSubmit={(e) => handleSubmit(e, "user")}
                className="space-y-4"
              >
                <div>
                  <label className="block mb-1 text-sm font-medium text-slate-600">
                    Email
                  </label>
                  <Input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={userForm.email}
                    onChange={(e) => handleChange(e, "user")}
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm font-medium text-slate-600">
                    Password
                  </label>
                  <Input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={userForm.password}
                    onChange={(e) => handleChange(e, "user")}
                  />
                </div>

               
                {error && <p className="text-red-500 text-sm">{error}</p>}

                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? (
                    <Loader2 className="animate-spin w-5 h-5 mr-2 inline-block" />
                  ) : null}
                  {loading ? "Logging in..." : "Login as User"}
                </Button>
              </form>
            </TabsContent>

            
            <TabsContent value="doctor">
              <form
                onSubmit={(e) => handleSubmit(e, "doctor")}
                className="space-y-4"
              >
                <div>
                  <label className="block mb-1 text-sm font-medium text-slate-600">
                    Hospital ID
                  </label>
                  <Input
                    type="text"
                    name="hospitalId"
                    placeholder="HSP001"
                    value={doctorForm.hospitalId}
                    onChange={(e) => handleChange(e, "doctor")}
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm font-medium text-slate-600">
                    Password
                  </label>
                  <Input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={doctorForm.password}
                    onChange={(e) => handleChange(e, "doctor")}
                  />
                </div>

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? (
                    <Loader2 className="animate-spin w-5 h-5 mr-2 inline-block" />
                  ) : null}
                  {loading ? "Logging in..." : "Login as Doctor"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

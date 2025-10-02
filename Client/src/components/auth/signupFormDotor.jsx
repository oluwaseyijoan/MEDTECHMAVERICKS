import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Loader2, Stethoscope } from "lucide-react"

export default function SignupFormDoctor() {
  const [formInput, setFormInput] = useState({
    specialization: "",
    licenseNumber: "",
    hospitalId: "",
    phone: "",
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormInput({ ...formInput, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const res = await fetch("http://localhost:3000/api/doctors/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(formInput),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.message || "Signup failed")

      alert("Signup successful")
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
          <div className="flex justify-center mb-3">
            <Stethoscope className="w-10 h-10 text-indigo-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-indigo-700">
            Doctor Signup
          </CardTitle>
          <p className="text-slate-500 text-sm mt-1">
            Register your details to join the platform
          </p>
        </CardHeader>

        <CardContent className="px-6 pb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium text-slate-600">
                Specialization
              </label>
              <Input
                name="specialization"
                placeholder="Physiotherapy"
                value={formInput.specialization}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-slate-600">
                License Number
              </label>
              <Input
                name="licenseNumber"
                placeholder="DOC12345"
                value={formInput.licenseNumber}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-slate-600">
                Hospital ID
              </label>
              <Input
                name="hospitalId"
                placeholder="HSP001"
                value={formInput.hospitalId}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-slate-600">
                Phone
              </label>
              <Input
                name="phone"
                placeholder="08012345678"
                value={formInput.phone}
                onChange={handleChange}
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? (
                <Loader2 className="animate-spin w-5 h-5 mr-2 inline-block" />
              ) : null}
              {loading ? "Signing up..." : "Sign Up"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

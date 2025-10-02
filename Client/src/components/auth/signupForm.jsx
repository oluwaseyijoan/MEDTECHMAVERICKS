import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const  SignupForm=()=> {
  const [formInput, setFormInput] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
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
      const res = await fetch("http://localhost:3000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", 
        body: JSON.stringify(formInput),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.message || "Signup failed")

      alert("Signup successful ")
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
      <div>
        <label className="block mb-1">Name</label>
        <Input
          name="name"
          placeholder="John Doee"
          value={formInput.name}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block mb-1">Email</label>
        <Input
          type="email"
          name="email"
          placeholder="you@example.com"
          value={formInput.email}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block mb-1">Password</label>
        <Input
          type="password"
          name="password"
          placeholder="******"
          value={formInput.password}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block mb-1">Role</label>
        <select
          name="role"
          value={formInput.role}
          onChange={handleChange}
          className="border rounded-md p-2 w-full"
        >
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Signing up..." : "Sign Up"}
      </Button>
    </form>
  )
}

export default SignupForm;
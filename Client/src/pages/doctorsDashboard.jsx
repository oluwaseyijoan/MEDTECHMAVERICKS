import { useEffect, useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Loader2, User } from "lucide-react"

const DoctorDashboard=() =>{
  const [doctor, setDoctor] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/doctors/dashboard", {
          credentials: "include",
        })
        const data = await res.json()
        if (res.ok) {
          setDoctor(data)
        } else {
          console.error(data.message)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchDoctor()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin w-8 h-8 text-indigo-600" />
      </div>
    )
  }

  if (!doctor) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-500">Doctor profile not found</p>
      </div>
    )
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-slate-50">
      <Card className="w-full max-w-lg shadow-lg rounded-2xl border border-slate-200">
        <CardHeader className="flex flex-col items-center text-center p-6">
          <Avatar className="w-20 h-20 mb-3">
            <AvatarImage src="" alt={doctor.userId?.name} />
            <AvatarFallback>
              <User className="w-8 h-8 text-slate-500" />
            </AvatarFallback>
          </Avatar>
          <CardTitle className="text-2xl font-bold text-indigo-700">
            {doctor.userId?.name}
          </CardTitle>
          <p className="text-slate-500">Doctor Dashboard</p>
        </CardHeader>

        <CardContent className="space-y-4 px-8 pb-6">
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-slate-600">Doctor ID:</span>
            <span className="text-slate-800">{doctor._id}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-slate-600">Name:</span>
            <span className="text-slate-800">{doctor.userId?.name}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-slate-600">Email:</span>
            <span className="text-slate-800">{doctor.userId?.email}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-slate-600">Role:</span>
            <span className="text-slate-800 capitalize">{doctor.userId?.role}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default DoctorDashboard;
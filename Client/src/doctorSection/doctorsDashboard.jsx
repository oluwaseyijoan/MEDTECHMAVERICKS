import { useEffect, useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Loader2, User, X } from "lucide-react"
import { toast } from "sonner"

const DoctorDashboard = () => {
  const [doctor, setDoctor] = useState(null)
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDoctorData = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/doctors/dashboard", {
          credentials: "include",
        })
        const data = await res.json()
        if (res.ok) setDoctor(data)
      } catch (err) {
        console.error(err)
      }
    }

    const fetchAppointments = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/doctors/appointments", {
          credentials: "include",
        })
        const data = await res.json()
        if (res.ok) setAppointments(data.appointments || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchDoctorData()
    fetchAppointments()
  }, [])

  const confirmCancel = (id) => {
    toast.custom((t) => (
      <div className="bg-white p-4 rounded-lg shadow-lg border max-w-sm">
        <p className="font-medium text-gray-800 mb-3">
          Are you sure you want to cancel this appointment?
        </p>
        <div className="flex justify-end gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => toast.dismiss(t)} 
          >
            No
          </Button>
          <Button
            size="sm"
            className="bg-red-500 text-white hover:bg-red-600"
            onClick={() => {
              toast.dismiss(t) 
              handleCancel(id) 
            }}
          >
            Yes, Cancel
          </Button>
        </div>
      </div>
    ), { position: "top-right" })
  }

  const handleCancel = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/api/doctors/${id}/deleteAppointment`, {
        method: "DELETE",
        credentials: "include",
      })

      if (!res.ok) throw new Error("Failed to cancel appointment")

      setAppointments((prev) => prev.filter((prevApp) => prevApp._id !== id))

      toast.success("Appointment cancelled successfully ", {
        position: "top-right",
      })
    } catch (err) {
      toast.error(`Error: ${err.message}`, {
        position: "top-right",
      })
    }
  }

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
    <div className="flex flex-col gap-8 min-h-screen bg-slate-50 p-6">
     
      <Card className="w-full max-w-lg mx-auto shadow-lg rounded-2xl border border-slate-200">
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
            <span className="text-slate-800">{doctor.hospitalId}</span>
          </div>
          <div className="flex justify-between border-b pb-2">
            <span className="font-medium text-slate-600">Email:</span>
            <span className="text-slate-800">{doctor.userId?.email}</span>
          </div>
        </CardContent>
      </Card>

      <Separator />

      
      <div>
        <h2 className="text-xl font-bold mb-4">Appointments</h2>
        {appointments.length === 0 ? (
          <p className="text-gray-500">No appointments yet</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {appointments.map((app) => (
              <Card key={app._id} className="relative shadow-lg border">
                
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute top-2 right-2 text-red-500 hover:bg-red-100"
                  onClick={() => confirmCancel(app._id)}
                >
                  <X className="w-5 h-5" />
                </Button>

                <CardHeader>
                  <CardTitle className="text-indigo-600">
                    Appointment with {app.userId?.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p>
                    <span className="font-medium">Patient Email: </span>
                    {app.userId?.email}
                  </p>
                  <p>
                    <span className="font-medium">Day:</span> {app.day}
                  </p>
                  <p>
                    <span className="font-medium">Time:</span> {app.time}
                  </p>
                  <p>
                    <span className="font-medium">Status:</span> {app.status}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default DoctorDashboard

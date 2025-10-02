import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { CalendarClock } from "lucide-react"

export default function DoctorAvailability() {
  const [availability, setAvailability] = useState({
    day: "",
    startTime: "",
    endTime: "",
    slotDuration: 30,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setAvailability({ ...availability, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const res = await fetch(`http://localhost:3000/api/doctors/availability`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(availability),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.message || "Failed to save availability")

      alert("Availability saved successfully ")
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
            <CalendarClock className="w-10 h-10 text-indigo-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-indigo-700">
            Set Availability
          </CardTitle>
          <p className="text-slate-500 text-sm mt-1">
            Define your working hours
          </p>
        </CardHeader>

        <CardContent className="px-6 pb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            

            <div>
              <label className="block mb-1 text-sm font-medium text-slate-600">Day</label>
              <Select onValueChange={(val) => setAvailability({ ...availability, day: val })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select day" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Monday">Monday</SelectItem>
                  <SelectItem value="Tuesday">Tuesday</SelectItem>
                  <SelectItem value="Wednesday">Wednesday</SelectItem>
                  <SelectItem value="Thursday">Thursday</SelectItem>
                  <SelectItem value="Friday">Friday</SelectItem>
                  <SelectItem value="Saturday">Saturday</SelectItem>
                  <SelectItem value="Sunday">Sunday</SelectItem>
                </SelectContent>
              </Select>
            </div>

            
            <div>
              <label className="block mb-1 text-sm font-medium text-slate-600">Start Time</label>
              <Input type="time" name="startTime" value={availability.startTime} onChange={handleChange} />
            </div>

            
            <div>
              <label className="block mb-1 text-sm font-medium text-slate-600">End Time</label>
              <Input type="time" name="endTime" value={availability.endTime} onChange={handleChange} />
            </div>

            
            <div>
              <label className="block mb-1 text-sm font-medium text-slate-600">Slot Duration (minutes)</label>
              <Select onValueChange={(val) => setAvailability({ ...availability, slotDuration: Number(val) })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">60 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Saving..." : "Save Availability"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

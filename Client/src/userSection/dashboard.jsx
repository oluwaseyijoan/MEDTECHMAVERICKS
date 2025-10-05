import { useEffect,useState } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export default function Dashboard() {
  const [time, setTime] = useState("")
  const [doctors, setDoctors] = useState([])
  const [selectedDoctor, setSelectedDoctor] = useState("")
  const [days, setDays] = useState([])
  const [selectedDay, setSelectedDay] = useState("");
  const [times, setTimes] = useState([]);
  const [selectedTime, setSelectedTime] = useState("");
  const [appointments, setAppointments] = useState([]);
  

  useEffect(() => {
    fetch("http://localhost:3000/api/doctors/")
      .then(res => res.json())
      .then(data => setDoctors(data))
      .catch(err => console.error(err))
    
  }, [])

  useEffect(() => {
  if (!selectedDoctor) return;

  fetch(`http://localhost:3000/api/doctors/${selectedDoctor}/availability`)
    .then((res) => res.json())
    .then((data) => setDays(data.availability || []));
}, [selectedDoctor]);
   


 

  useEffect(() => {
  if (!selectedDay) return;

  const dayInfo = days.find((d) => d.day === selectedDay);
  if (!dayInfo) return;

  const slots = [];
  let start = new Date(`1970-01-01T${dayInfo.startTime}:00`);
  const end = new Date(`1970-01-01T${dayInfo.endTime}:00`);

  while (start < end) {
    const timeStr = start.toTimeString().slice(0, 5);
    slots.push(timeStr);

    start = new Date(start.getTime() + dayInfo.slotDuration * 60000);
  }

  setTimes(slots);
}, [selectedDay, days]);

 useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/users/getAppointments", {
          credentials: "include",
        })
        const data = await res.json()
        setAppointments(data.appointments)
      } catch (err) {
        console.error(err)
      }
    }
    fetchAppointments()
  }, [])

const handleSubmit = async () => {

  const dateTime = new Date(`${selectedDate}T${selectedTime}:00`);


  try {
    const res = await fetch("http://localhost:3000/api/users/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include", 
      body: JSON.stringify({
        hospitalId: selectedDoctor,
        day: selectedDay,
        time: selectedTime,
        dateTime
      }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to book");

    alert("Appointment booked successfully!");
  } catch (err) {
    alert(err.message);
  }
};

  

  return (
      <div className="max-w-md mx-auto mt-10 p-6 border rounded-xl shadow-lg">
      <h1 className="text-xl font-bold mb-4 text-indigo-600">Book Appointment</h1>
    <Select onValueChange={setSelectedDoctor}>
        <SelectTrigger>
          <SelectValue placeholder="Select Doctor" />
        </SelectTrigger>
        <SelectContent>
          {doctors.map(doc => (
            <SelectItem key={doc._id} value={doc.hospitalId}>
              Dr. {doc.userId?.name} ({doc.specialization})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>


   {days.length > 0 && (
  <Select onValueChange={(value) => setSelectedDay(value)}>
    <SelectTrigger>
      <SelectValue placeholder="Select Day" />
    </SelectTrigger>
    <SelectContent>
      {days.map((day, id) => (
        <SelectItem key={id} value={day.day}>
          {day.day}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
)}

{days.length > 0 && times.length > 0 && (
  <Select onValueChange={(value) => setSelectedTime(value)}>
    <SelectTrigger>
      <SelectValue placeholder="Select Time" />
    </SelectTrigger>
    <SelectContent>
      {times.map((time, idx) => (
        <SelectItem key={idx} value={time}>
          {time}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
)}

<Button onClick={handleSubmit} disabled={!selectedDoctor || !selectedDay || !selectedTime}>
  Book Appointment
</Button>
    
    {appointments.length === 0 ? (
  <p className="text-gray-500">No appointments yet</p>
) : (
  <div className="grid md:grid-cols-2 gap-4">
    {appointments.map((app) => (
      <Card key={app._id} className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-indigo-600">
            Appointment with{" "}
            {app.doctor
              ? `Dr. ${app.doctor.name} (${app.doctor.specialization})`
              : `Hospital: ${app.hospitalId}`}
          </CardTitle>
        </CardHeader>
        <CardContent>
          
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
  )
}

import { useState, useEffect } from "react";

function DashboardHome() {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [smsSentToday, setSmsSentToday] = useState(0);
  const [consultations, setConsultations] = useState([]);

  useEffect(() => {
    
    const storedPatients = JSON.parse(localStorage.getItem("patients")) || [];
    setPatients(storedPatients);

    e
    const storedAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(storedAppointments);

    
    const storedSms = JSON.parse(localStorage.getItem("smsNotifications")) || [];

    
    const todayStr = new Date().toISOString().split("T")[0];

    
    const sentToday = storedSms.filter(
      (sms) => sms.date === todayStr && sms.status === "Sent"
    );
    setSmsSentToday(sentToday.length);

    
    const storedConsultations = JSON.parse(localStorage.getItem("consultations")) || [];
    setConsultations(storedConsultations);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🏠 Dashboard Overview</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "15px",
          marginTop: "15px",
        }}
      >
        {/* Number of Patients */}
        <div style={{ background: "#f0f9ff", padding: "15px", borderRadius: "8px" }}>
          📈 Number of Patients: {patients.length}
        </div>

        {/* Total Appointments */}
        <div style={{ background: "#f0f9ff", padding: "15px", borderRadius: "8px" }}>
          📅 Appointments: {appointments.length}
        </div>

        {/* SMS Sent Today */}
        <div style={{ background: "#f0f9ff", padding: "15px", borderRadius: "8px" }}>
          📨 SMS Sent Today: {smsSentToday}
        </div>

        {/* Recent Consultations */}
        <div style={{ background: "#f0f9ff", padding: "15px", borderRadius: "8px" }}>
          🧾 Recent Consultations: {consultations.length}
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;

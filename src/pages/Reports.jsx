
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

function Reports() {
  const [consultations, setConsultations] = useState([]);
  const [reportData, setReportData] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("consultations")) || [];
    setConsultations(saved);
  }, []);

  useEffect(() => {
    const grouped = {};
    consultations.forEach(c => {
      if (!grouped[c.date]) {
        grouped[c.date] = {
          date: c.date,
          total: 0,
          children: 0,
          adults: 0,
          seniors: 0,
          diagnosisCount: {},
        };
      }
      grouped[c.date].total += 1;

      if (c.age <= 5) grouped[c.date].children += 1;
      else if (c.age <= 59) grouped[c.date].adults += 1;
      else grouped[c.date].seniors += 1;

      grouped[c.date].diagnosisCount[c.summary] =
        (grouped[c.date].diagnosisCount[c.summary] || 0) + 1;
    });

    const reportArr = Object.values(grouped).map(r => {
      const mostCommonDiagnosis =
        Object.entries(r.diagnosisCount).sort((a, b) => b[1] - a[1])[0]?.[0] ||
        "-";
      return { ...r, mostCommonDiagnosis };
    });

    setReportData(reportArr);
  }, [consultations]);

  const handleDelete = (date) => {
    if (window.confirm(`Delete all consultations on ${date}?`)) {
      const updated = consultations.filter(c => c.date !== date);
      setConsultations(updated);
      localStorage.setItem("consultations", JSON.stringify(updated));
    }
  };


  const totalChildren = reportData.reduce((sum, r) => sum + r.children, 0);
  const totalAdults = reportData.reduce((sum, r) => sum + r.adults, 0);
  const totalSeniors = reportData.reduce((sum, r) => sum + r.seniors, 0);


  const chartData = reportData.map(r => ({
    date: r.date,
    Children: r.children,
    Adults: r.adults,
    Seniors: r.seniors,
  }));

  const pieData = [
    { name: "Children (0–5)", value: totalChildren },
    { name: "Adults (18–59)", value: totalAdults },
    { name: "Seniors (60+)", value: totalSeniors },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FF8042"];

  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 Reports</h2>

      {/* Summary badges */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <div style={{ background: "#0088FE", color: "#fff", padding: "5px 10px", borderRadius: "5px" }}>
          👶 Children: {totalChildren}
        </div>
        <div style={{ background: "#00C49F", color: "#fff", padding: "5px 10px", borderRadius: "5px" }}>
          🧑‍⚕️ Adults: {totalAdults}
        </div>
        <div style={{ background: "#FF8042", color: "#fff", padding: "5px 10px", borderRadius: "5px" }}>
          👴 Seniors: {totalSeniors}
        </div>
      </div>

      {/* Charts Section */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "30px" }}>
        {/* Bar Chart */}
        <div style={{ background: "#fff", padding: "15px", border: "1px solid #ddd", borderRadius: "8px" }}>
          <h4 style={{ textAlign: "center" }}>Consultations by Date</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Children" fill="#0088FE" />
              <Bar dataKey="Adults" fill="#00C49F" />
              <Bar dataKey="Seniors" fill="#FF8042" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div style={{ background: "#fff", padding: "15px", border: "1px solid #ddd", borderRadius: "8px" }}>
          <h4 style={{ textAlign: "center" }}>Overall Age Distribution</h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grid table */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          fontWeight: "bold",
          background: "#f0f0f0",
          padding: "10px",
          border: "1px solid #ddd",
        }}
      >
        <div>Date</div>
        <div>Total</div>
        <div>Children</div>
        <div>Adults</div>
        <div>Seniors</div>
        <div>Most Common</div>
      </div>

      {reportData.length === 0 ? (
        <div
          style={{
            gridColumn: "span 6",
            textAlign: "center",
            padding: "20px",
            border: "1px solid #ddd",
          }}
        >
          No consultations yet.
        </div>
      ) : (
        reportData.map((r) => (
          <div
            key={r.date}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, 1fr)",
              borderBottom: "1px solid #ddd",
              padding: "10px",
              alignItems: "center",
            }}
          >
            <div>{r.date}</div>
            <div>{r.total}</div>
            <div>{r.children}</div>
            <div>{r.adults}</div>
            <div>{r.seniors}</div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>{r.mostCommonDiagnosis}</span>
              <button
                onClick={() => handleDelete(r.date)}
                style={{
                  background: "#EF4444",
                  color: "#fff",
                  border: "none",
                  padding: "3px 8px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Reports;


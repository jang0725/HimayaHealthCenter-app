import { useState, useEffect } from "react";

function MedicalConsultations() {
  const storedConsultations =
    JSON.parse(localStorage.getItem("consultations")) || [];
  const storedPatients = JSON.parse(localStorage.getItem("patients")) || [];

  const [consultations, setConsultations] = useState(storedConsultations);
  const [formData, setFormData] = useState({
    patientId: "",
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    date: "",
    summary: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [viewRecord, setViewRecord] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("consultations", JSON.stringify(consultations));
  }, [consultations]);

  const handlePatientSearch = (id) => {
    setFormData((prev) => ({ ...prev, patientId: id }));

    const found = storedPatients.find(
      (p) => p.id === id || p.patientId === id
    );

    if (found) {
      setFormData((prev) => ({
        ...prev,
        patientId: found.id || found.patientId,
        firstName:
          found.firstName ||
          found.firstname ||
          found.name?.split(" ")[0] ||
          "",
        lastName:
          found.lastName ||
          found.lastname ||
          found.name?.split(" ")[1] ||
          "",
        age: found.age || "",
        gender: found.gender || "",
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        firstName: "",
        lastName: "",
        age: "",
        gender: "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newRecord = {
      id:
        editingId ||
        `C-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${
          consultations.length + 1
        }`,
      ...formData,
    };

    if (editingId) {
      setConsultations((prev) =>
        prev.map((c) => (c.id === editingId ? newRecord : c))
      );
      setEditingId(null);
    } else {
      setConsultations((prev) => [...prev, newRecord]);
    }

    setFormData({
      patientId: "",
      firstName: "",
      lastName: "",
      age: "",
      gender: "",
      date: "",
      summary: "",
    });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      setConsultations(consultations.filter((c) => c.id !== id));
    }
  };

  const handleEdit = (record) => {
    setFormData(record);
    setEditingId(record.id);
    setShowForm(true);
  };

  const handleView = (record) => {
    setViewRecord(record);
  };

  const filteredConsultations = consultations.filter(
    (c) =>
      `${c.firstName} ${c.lastName}`
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      c.patientId?.toLowerCase().includes(search.toLowerCase()) ||
      c.date?.includes(search)
  );

  const totalConsultations = consultations.length;
  const children = consultations.filter((c) => c.age <= 17).length;
  const adults = consultations.filter((c) => c.age >= 18 && c.age <= 59).length;
  const seniors = consultations.filter((c) => c.age >= 60).length;

  return (
    <div style={{ padding: "20px" }}>
      <h2>📝 Medical Consultations</h2>

      {/* ✅ Quick Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "15px",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            background: "#D1FAE5",
            padding: "15px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          🧾 Total Consultations: {totalConsultations}
        </div>
        <div
          style={{
            background: "#E0F2FE",
            padding: "15px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          👶 Children (0–17): {children}
        </div>
        <div
          style={{
            background: "#FEF3C7",
            padding: "15px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          🧑‍⚕️ Adults (18–59): {adults}
        </div>
        <div
          style={{
            background: "#FEE2E2",
            padding: "15px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          👴 Seniors (60+): {seniors}
        </div>
      </div>

      {/* Search + Add */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "15px",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Search by Patient Name, ID, or Date"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={() => setShowForm(true)}
          style={{
            background: "#10B981",
            color: "#fff",
            padding: "8px 12px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          + Add New Consultation
        </button>
      </div>

      {/* ✅ Table */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #ddd",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "1fr 1fr 1fr 0.6fr 0.8fr 2fr 1.5fr",
            fontWeight: "bold",
            background: "#f0f0f0",
            padding: "10px",
          }}
        >
          <div>Patient ID</div>
          <div>First Name</div>
          <div>Last Name</div>
          <div>Age</div>
          <div>Gender</div>
          <div>Summary / Diagnosis</div>
          <div style={{ textAlign: "center" }}>Actions</div>
        </div>

        {filteredConsultations.length === 0 ? (
          <div style={{ textAlign: "center", padding: "20px" }}>
            No consultations yet.
          </div>
        ) : (
          filteredConsultations.map((c) => (
            <div
              key={c.id}
              style={{
                display: "grid",
                gridTemplateColumns:
                  "1fr 1fr 1fr 0.6fr 0.8fr 2fr 1.5fr",
                padding: "10px",
                borderBottom: "1px solid #ddd",
                alignItems: "center",
              }}
            >
              <div>{c.patientId}</div>
              <div>{c.firstName}</div>
              <div>{c.lastName}</div>
              <div>{c.age}</div>
              <div>{c.gender}</div>
              <div>{c.summary}</div>
              <div
                style={{
                  display: "flex",
                  gap: "5px",
                  justifyContent: "center",
                }}
              >
                <button
                  onClick={() => handleView(c)}
                  style={{
                    background: "#3B82F6",
                    color: "#fff",
                    border: "none",
                    width: "55px",
                    height: "30px",
                    borderRadius: "4px",
                  }}
                >
                  View
                </button>
                <button
                  onClick={() => handleEdit(c)}
                  style={{
                    background: "#F59E0B",
                    color: "#fff",
                    border: "none",
                    width: "55px",
                    height: "30px",
                    borderRadius: "4px",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(c.id)}
                  style={{
                    background: "#EF4444",
                    color: "#fff",
                    border: "none",
                    width: "55px",
                    height: "30px",
                    borderRadius: "4px",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ✅ View Modal */}
      {viewRecord && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <h3>🩺 Consultation Details</h3>
            <p><b>Patient ID:</b> {viewRecord.patientId}</p>
            <p><b>Name:</b> {viewRecord.firstName} {viewRecord.lastName}</p>
            <p><b>Age:</b> {viewRecord.age}</p>
            <p><b>Gender:</b> {viewRecord.gender}</p>
            <p><b>Date:</b> {viewRecord.date}</p>
            <p><b>Summary / Diagnosis:</b> {viewRecord.summary}</p>
            <button
              onClick={() => setViewRecord(null)}
              style={{
                marginTop: "10px",
                background: "#10B981",
                color: "#fff",
                border: "none",
                padding: "8px 12px",
                borderRadius: "5px",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ✅ Add/Edit Form */}
      {showForm && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <h3>{editingId ? "Edit Consultation" : "Add Consultation"}</h3>
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px" }}>
              <input
                type="text"
                placeholder="Search Patient ID"
                value={formData.patientId}
                onChange={(e) => handlePatientSearch(e.target.value)}
                required
              />
              <input type="text" placeholder="First Name" value={formData.firstName} readOnly />
              <input type="text" placeholder="Last Name" value={formData.lastName} readOnly />
              <input type="number" placeholder="Age" value={formData.age} readOnly />
              <input type="text" placeholder="Gender" value={formData.gender} readOnly />
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
              <textarea
                placeholder="Summary / Diagnosis"
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                required
              />
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                <button
                  type="submit"
                  style={{
                    background: "#10B981",
                    color: "#fff",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "5px",
                  }}
                >
                  {editingId ? "Update" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                  }}
                  style={{
                    background: "#ccc",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "5px",
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  width: "600px",
  border: "1px solid #ddd",
};

export default MedicalConsultations;


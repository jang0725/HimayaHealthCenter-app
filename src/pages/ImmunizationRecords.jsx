import { useState, useEffect } from "react";

function ImmunizationRecords() {
  const storedRecords = JSON.parse(localStorage.getItem("immunizationRecords")) || [];
  const storedPatients = JSON.parse(localStorage.getItem("patients")) || [];

  const [records, setRecords] = useState(storedRecords);
  const [formData, setFormData] = useState({
    patientId: "",
    firstname: "",
    lastname: "",
    age: "",
    gender: "",
    date: "",
    vaccine: "",
    dose: "",
    worker: "",
    status: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showView, setShowView] = useState(null); 
  const [search, setSearch] = useState("");

  
  useEffect(() => {
    localStorage.setItem("immunizationRecords", JSON.stringify(records));
  }, [records]);

  
  const handlePatientSearch = (id) => {
    setFormData((prev) => ({ ...prev, patientId: id }));

    const found = storedPatients.find((p) => p.id === id || p.patientId === id);

    if (found) {
      setFormData((prev) => ({
        ...prev,
        patientId: found.id || found.patientId,
        firstname:
          found.firstName || found.firstname || found.name?.split(" ")[0] || "",
        lastname:
          found.lastName || found.lastname || found.name?.split(" ")[1] || "",
        age: found.age || "",
        gender: found.gender || "",
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        firstname: "",
        lastname: "",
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
        `IM-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${records.length + 1}`,
      ...formData,
    };

    if (editingId) {
      setRecords((prev) => prev.map((r) => (r.id === editingId ? newRecord : r)));
      setEditingId(null);
    } else {
      setRecords((prev) => [...prev, newRecord]);
    }

    setFormData({
      patientId: "",
      firstname: "",
      lastname: "",
      age: "",
      gender: "",
      date: "",
      vaccine: "",
      dose: "",
      worker: "",
      status: "",
    });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      setRecords(records.filter((r) => r.id !== id));
    }
  };

  const handleEdit = (record) => {
    setFormData({ ...record });
    setEditingId(record.id);
    setShowForm(true);
  };

  
  const filteredRecords = records.filter(
    (r) =>
      `${r.firstname} ${r.lastname}`.toLowerCase().includes(search.toLowerCase()) ||
      r.patientId?.toLowerCase().includes(search.toLowerCase()) ||
      r.vaccine?.toLowerCase().includes(search.toLowerCase())
  );

  
  const total = records.length;
  const children = records.filter((r) => r.age <= 5).length;
  const reyes = records.filter((r) => r.worker.includes("Reyes")).length;
  const velasco = records.filter((r) => r.worker.includes("Velasco")).length;

  return (
    <div style={{ padding: "20px" }}>
      <h2>💉 Immunization Records</h2>

      {/* ✅ Stats Section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "15px",
          marginBottom: "20px",
        }}
      >
        <div style={{ background: "#E0F2FE", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          💉 Total Immunized: {total}
        </div>
        <div style={{ background: "#FEF3C7", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          👶 Children (0–5 yrs): {children}
        </div>
        <div style={{ background: "#D1FAE5", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          🧑‍⚕️ Vaccines by Staff: Reyes ({reyes}) | Velasco ({velasco})
        </div>
      </div>

      {/* ✅ Search & Add */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Search by Name, ID, or Vaccine"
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
          }}
        >
          ➕ Add Immunization
        </button>
      </div>

      {/* ✅ Table */}
      <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: "8px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "1fr 1fr 1fr 0.5fr 0.8fr 1fr 0.8fr 1fr 1.2fr",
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
          <div>Vaccine</div>
          <div>Dose</div>
          <div>Health Worker</div>
          <div>Status / Actions</div>
        </div>

        {filteredRecords.length === 0 ? (
          <div style={{ textAlign: "center", padding: "20px" }}>No records found.</div>
        ) : (
          filteredRecords.map((r) => (
            <div
              key={r.id}
              style={{
                display: "grid",
                gridTemplateColumns:
                  "1fr 1fr 1fr 0.5fr 0.8fr 1fr 0.8fr 1fr 1.2fr",
                padding: "10px",
                borderBottom: "1px solid #eee",
                alignItems: "center",
              }}
            >
              <div>{r.patientId}</div>
              <div>{r.firstname}</div>
              <div>{r.lastname}</div>
              <div>{r.age}</div>
              <div>{r.gender}</div>
              <div>{r.vaccine}</div>
              <div>{r.dose}</div>
              <div>{r.worker}</div>
              <div style={{ display: "flex", gap: "5px" }}>
                <button
                  onClick={() => setShowView(r)}
                  style={{
                    background: "#3B82F6",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    padding: "4px 8px",
                  }}
                >
                  View
                </button>
                <button
                  onClick={() => handleEdit(r)}
                  style={{
                    background: "#F59E0B",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    padding: "4px 8px",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(r.id)}
                  style={{
                    background: "#EF4444",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    padding: "4px 8px",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ✅ Add/Edit Modal */}
      {showForm && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              width: "600px",
            }}
          >
            <h3 style={{ textAlign: "center" }}>
              {editingId ? "Edit Immunization Record" : "Add Immunization Record"}
            </h3>
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px" }}>
              <input
                type="text"
                placeholder="Patient ID"
                value={formData.patientId}
                onChange={(e) => handlePatientSearch(e.target.value)}
                required
              />
              <input type="text" placeholder="First Name" value={formData.firstname} readOnly />
              <input type="text" placeholder="Last Name" value={formData.lastname} readOnly />
              <input type="number" placeholder="Age" value={formData.age} readOnly />
              <input type="text" placeholder="Gender" value={formData.gender} readOnly />
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Vaccine"
                value={formData.vaccine}
                onChange={(e) => setFormData({ ...formData, vaccine: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Dose"
                value={formData.dose}
                onChange={(e) => setFormData({ ...formData, dose: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Health Worker"
                value={formData.worker}
                onChange={(e) => setFormData({ ...formData, worker: e.target.value })}
                required
              />
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                required
              >
                <option value="">Select Status</option>
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>
              </select>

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
                    background: "#9CA3AF",
                    color: "#fff",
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

      {/* ✅ View Modal */}
      {showView && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              width: "400px",
            }}
          >
            <h3 style={{ textAlign: "center", marginBottom: "15px" }}>📋 Immunization Details</h3>
            {Object.entries(showView).map(([key, value]) => (
              <div key={key} style={{ marginBottom: "5px" }}>
                <strong>{key}:</strong> {value || "—"}
              </div>
            ))}
            <div style={{ textAlign: "center", marginTop: "15px" }}>
              <button
                onClick={() => setShowView(null)}
                style={{
                  background: "#3B82F6",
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
        </div>
      )}
    </div>
  );
}

export default ImmunizationRecords;


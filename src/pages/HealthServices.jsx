import { useState, useEffect } from "react";

function HealthServices() {
  const storedServices = JSON.parse(localStorage.getItem("healthServices")) || [];
  const storedPatients = JSON.parse(localStorage.getItem("patients")) || [];

  const [services, setServices] = useState(storedServices);
  const [patients] = useState(storedPatients);

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    patientId: "",
    firstname: "",
    lastname: "",
    age: "",
    gender: "",
    date: "",
    type: "",
    provider: "",
    status: "Pending",
  });

  useEffect(() => {
    localStorage.setItem("healthServices", JSON.stringify(services));
  }, [services]);

  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setServices(services.map(s => s.id === editingId ? { ...s, ...formData } : s));
      setEditingId(null);
    } else {
      const newService = {
        id: `HS-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${services.length + 1}`,
        ...formData,
      };
      setServices([...services, newService]);
    }

    setFormData({
      patientId: "",
      firstname: "",
      lastname: "",
      age: "",
      gender: "",
      date: "",
      type: "",
      provider: "",
      status: "Pending",
    });
    setShowForm(false);
  };

  // Delete record
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      setServices(services.filter((s) => s.id !== id));
    }
  };

  // Edit record
  const handleEdit = (service) => {
    setFormData({ ...service });
    setEditingId(service.id);
    setShowForm(true);
  };

  // Search patient by ID
  const handlePatientSearch = (id) => {
    setFormData({ ...formData, patientId: id });
    const patient = patients.find((p) => p.id === id);
    if (patient) {
      setFormData({
        ...formData,
        patientId: id,
        firstname: patient.firstname,
        lastname: patient.lastname,
        age: patient.age,
        gender: patient.gender,
      });
    } else {
      setFormData({
        ...formData,
        firstname: "",
        lastname: "",
        age: "",
        gender: "",
      });
    }
  };

  const filtered = services.filter((s) =>
    `${s.firstname} ${s.lastname}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2>💉 Health Services</h2>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <input
            type="text"
            placeholder="Search by Patient Name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: "6px 10px", borderRadius: "5px", border: "1px solid #ccc" }}
          />
          <button
            onClick={() => setShowForm(true)}
            style={{ background: "#10B981", color: "#fff", padding: "8px 12px", border: "none", borderRadius: "5px", cursor: "pointer" }}
          >
            ➕ Add New Service
          </button>
        </div>
      </div>

      {/* Quick Stats (huwag gagalawin) */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "10px",
        marginBottom: "20px"
      }}>
        <div style={{ background: "#f0f9ff", padding: "12px", borderRadius: "8px", textAlign: "center", fontWeight: "bold" }}>
          💉 Total Services Today: {services.length}
        </div>
        <div style={{ background: "#f0f9ff", padding: "12px", borderRadius: "8px", textAlign: "center", fontWeight: "bold" }}>
          👶 Maternal Care Cases: {services.filter((s) => s.status === "Maternal Care Cases").length}
        </div>
        <div style={{ background: "#f0f9ff", padding: "12px", borderRadius: "8px", textAlign: "center", fontWeight: "bold" }}>
          ✅ Completed Services: {services.filter((s) => s.status === "Completed").length}
        </div>
      </div>

      {/* Table */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(9, 1fr)",
        background: "#f3f4f6",
        padding: "10px",
        fontWeight: "bold",
        borderRadius: "5px"
      }}>
        <div>Patient ID</div>
        <div>First Name</div>
        <div>Last Name</div>
        <div>Age</div>
        <div>Gender</div>
        <div>Date</div>
        <div>Service Type</div>
        <div>Status</div>
        <div>Actions</div>
      </div>

      {filtered.map((s) => (
        <div key={s.id} style={{
          display: "grid",
          gridTemplateColumns: "repeat(9, 1fr)",
          padding: "10px",
          borderBottom: "1px solid #ddd",
          alignItems: "center"
        }}>
          <div>{s.patientId}</div>
          <div>{s.firstname}</div>
          <div>{s.lastname}</div>
          <div>{s.age}</div>
          <div>{s.gender}</div>
          <div>{s.date}</div>
          <div>{s.type}</div>
          <div>{s.status}</div>
          <div style={{ display: "flex", gap: "5px" }}>
            <button onClick={() => setSelected(s)} style={{ background: "#3B82F6", color: "#fff", border: "none", padding: "5px 8px", borderRadius: "4px", cursor: "pointer" }}>View</button>
            <button onClick={() => handleEdit(s)} style={{ background: "#F97316", color: "#fff", border: "none", padding: "5px 8px", borderRadius: "4px", cursor: "pointer" }}>Edit</button>
            <button onClick={() => handleDelete(s.id)} style={{ background: "#EF4444", color: "#fff", border: "none", padding: "5px 8px", borderRadius: "4px", cursor: "pointer" }}>Delete</button>
          </div>
        </div>
      ))}

      {/* Add/Edit Modal */}
      {showForm && (
        <>
          <div
            onClick={() => { setShowForm(false); setEditingId(null); }}
            style={{
              position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
              background: "rgba(0,0,0,0.3)", zIndex: 999,
            }}
          ></div>

          <div style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            width: "400px",
            zIndex: 1000,
          }}>
            <h3 style={{ textAlign: "center" }}>
              {editingId ? "Edit Health Service" : "Add New Health Service"}
            </h3>

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px" }}>
              <input
                type="text"
                placeholder="Search Patient ID"
                value={formData.patientId}
                onChange={(e) => handlePatientSearch(e.target.value)}
                required
              />
              <input type="text" placeholder="First Name" value={formData.firstname} readOnly />
              <input type="text" placeholder="Last Name" value={formData.lastname} readOnly />
              <input type="number" placeholder="Age" value={formData.age} readOnly />
              <input type="text" placeholder="Gender" value={formData.gender} readOnly />
              <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
              <input type="text" placeholder="Service Type" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} required />
              <input type="text" placeholder="Provider" value={formData.provider} onChange={(e) => setFormData({ ...formData, provider: e.target.value })} required />
              <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                <option>Pending</option>
                <option>Completed</option>
                <option>Maternal Care Cases</option>
              </select>

              <div style={{ textAlign: "center" }}>
                <button type="submit" style={{ background: "#10B981", color: "#fff", padding: "8px 12px", border: "none", borderRadius: "5px", marginRight: "10px" }}>
                  {editingId ? "Update" : "Save"}
                </button>
                <button type="button" onClick={() => setShowForm(false)} style={{ background: "#6B7280", color: "#fff", padding: "8px 12px", border: "none", borderRadius: "5px" }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* View Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.3)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              minWidth: "400px",
            }}
          >
            <h3>Service Details</h3>
            <p><b>Patient ID:</b> {selected.patientId}</p>
            <p><b>Patient Name:</b> {selected.firstname} {selected.lastname}</p>
            <p><b>Age:</b> {selected.age}</p>
            <p><b>Gender:</b> {selected.gender}</p>
            <p><b>Date:</b> {selected.date}</p>
            <p><b>Type:</b> {selected.type}</p>
            <p><b>Provider:</b> {selected.provider}</p>
            <p><b>Status:</b> {selected.status}</p>
            <button onClick={() => setSelected(null)} style={{ marginTop: "10px", padding: "8px 12px", background: "#6B7280", color: "#fff", border: "none", borderRadius: "5px" }}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default HealthServices;

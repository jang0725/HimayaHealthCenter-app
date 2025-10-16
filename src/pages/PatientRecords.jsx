
import { useState, useEffect } from "react";

function PatientRecords() {
  
  const [patients, setPatients] = useState(() => {
    const saved = localStorage.getItem("patients");
    return saved ? JSON.parse(saved) : [];
  });

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    age: "",
    gender: "M",
    contact: "",
    date: "",
  });

  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [selected, setSelected] = useState(null);
  const [editingId, setEditingId] = useState(null);

  
  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  
  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this patient?");
    if (confirmDelete) {
      const updated = patients.filter((p) => p.id !== id);
      setPatients(updated);
      localStorage.setItem("patients", JSON.stringify(updated)); 
      alert("✅ Patient record deleted successfully.");
    }
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.contact.length !== 11) {
      alert("⚠️ Contact Number must be exactly 11 digits.");
      return;
    }

    if (editingId) {
      const updated = patients.map((p) =>
        p.id === editingId ? { ...p, ...formData } : p
      );
      setPatients(updated);
      alert("✅ Patient record updated successfully.");
      setEditingId(null);
    } else {
      const newPatient = {
        id: `P-${Date.now()}`,
        firstname: formData.firstname,
        lastname: formData.lastname,
        age: parseInt(formData.age) || 0,
        gender: formData.gender,
        contact: formData.contact,
        date: formData.date || new Date().toISOString().split("T")[0],
      };
      setPatients([...patients, newPatient]);
      alert("✅ New patient added successfully.");
    }

    setFormData({
      firstname: "",
      lastname: "",
      age: "",
      gender: "M",
      contact: "",
      date: "",
    });
    setShowForm(false);
  };

  const handleEdit = (p) => {
    setFormData(p);
    setEditingId(p.id);
    setShowForm(true);
  };

  const filteredPatients = patients.filter(
    (p) =>
      (p.firstname.toLowerCase().includes(search.toLowerCase()) ||
        p.lastname.toLowerCase().includes(search.toLowerCase()) ||
        p.id.toLowerCase().includes(search.toLowerCase())) &&
      (genderFilter === "" || p.gender === genderFilter)
  );

  
  const stats = {
    children: patients.filter((p) => p.age <= 17).length,
    adults: patients.filter((p) => p.age >= 18 && p.age <= 59).length,
    seniors: patients.filter((p) => p.age >= 60).length,
    total: patients.length,
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>👤 Patient Records</h2>

      {/* ✅ Quick Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "15px",
          marginBottom: "20px",
        }}
      >
        <div style={{ background: "#E0F2FE", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          👶 Children (0–17 yrs): {stats.children}
        </div>
        <div style={{ background: "#FEF3C7", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          🧑‍⚕️ Adults (18–59 yrs): {stats.adults}
        </div>
        <div style={{ background: "#FEE2E2", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          👴 Seniors (60+ yrs): {stats.seniors}
        </div>
        <div style={{ background: "#D1FAE5", padding: "15px", borderRadius: "8px", textAlign: "center" }}>
          🧾 Total Patients Registered: {stats.total}
        </div>
      </div>

      {/* ✅ Search & Filter */}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", gap: "10px" }}>
        <input
          type="text"
          placeholder="Search by Name or Patient ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <select
          value={genderFilter}
          onChange={(e) => setGenderFilter(e.target.value)}
          style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
        >
          <option value="">All Genders</option>
          <option value="M">Male</option>
          <option value="F">Female</option>
        </select>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingId(null);
            setFormData({
              firstname: "",
              lastname: "",
              age: "",
              gender: "M",
              contact: "",
              date: "",
            });
          }}
          style={{ background: "#10B981", color: "#fff", padding: "8px 12px", border: "none", borderRadius: "5px" }}
        >
          + Add New Patient
        </button>
      </div>

      {/* ✅ Patient Table */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(8, 1fr)",
          fontWeight: "bold",
          background: "#f0f0f0",
          padding: "10px",
          borderRadius: "8px",
        }}
      >
        <div>Patient ID</div>
        <div>First Name</div>
        <div>Last Name</div>
        <div>Age</div>
        <div>Gender</div>
        <div>Contact</div>
        <div>Date</div>
        <div>Actions</div>
      </div>

      <div>
        {filteredPatients.length === 0 ? (
          <div style={{ textAlign: "center", padding: "20px" }}>No patient records yet.</div>
        ) : (
          filteredPatients.map((p) => (
            <div
              key={p.id}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(8, 1fr)",
                padding: "10px",
                borderBottom: "1px solid #ddd",
                alignItems: "center",
                textAlign: "center",
                gap: "5px",
              }}
            >
              <div>{p.id}</div>
              <div>{p.firstname}</div>
              <div>{p.lastname}</div>
              <div>{p.age}</div>
              <div>{p.gender}</div>
              <div>{p.contact}</div>
              <div>{p.date}</div>
              <div style={{ display: "flex", justifyContent: "center", gap: "5px" }}>
                <button
                  style={{ background: "#3B82F6", color: "#fff", border: "none", borderRadius: "4px", height: "30px", minWidth: "50px" }}
                  onClick={() => setSelected(p)}
                >
                  View
                </button>
                <button
                  style={{ background: "#F59E0B", color: "#fff", border: "none", borderRadius: "4px", height: "30px", minWidth: "50px" }}
                  onClick={() => handleEdit(p)}
                >
                  Edit
                </button>
                <button
                  style={{ background: "#EF4444", color: "#fff", border: "none", borderRadius: "4px", height: "30px", minWidth: "50px" }}
                  onClick={() => handleDelete(p.id)}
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
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", width: "400px" }}>
            <h3>{editingId ? "Edit Patient" : "Add New Patient"}</h3>
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px" }}>
              <input
                type="text"
                placeholder="First Name"
                value={formData.firstname}
                onChange={(e) => setFormData({ ...formData, firstname: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Last Name"
                value={formData.lastname}
                onChange={(e) => setFormData({ ...formData, lastname: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Age"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                required
                min="0"
              />
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              >
                <option value="M">Male</option>
                <option value="F">Female</option>
              </select>
              <input
                type="text"
                placeholder="Contact Number (11 digits)"
                value={formData.contact}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "");
                  if (val.length <= 11) setFormData({ ...formData, contact: val });
                }}
                required
              />
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  style={{ background: "#6B7280", color: "#fff", padding: "8px 12px", border: "none", borderRadius: "5px" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ background: "#10B981", color: "#fff", padding: "8px 12px", border: "none", borderRadius: "5px" }}
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ✅ View Modal */}
      {selected && !editingId && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
          onClick={() => setSelected(null)}
        >
          <div
            style={{ background: "#fff", padding: "20px", borderRadius: "10px", width: "400px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Patient Details</h3>
            <p><b>ID:</b> {selected.id}</p>
            <p><b>Name:</b> {selected.firstname} {selected.lastname}</p>
            <p><b>Age:</b> {selected.age}</p>
            <p><b>Gender:</b> {selected.gender}</p>
            <p><b>Contact:</b> {selected.contact}</p>
            <p><b>Date:</b> {selected.date}</p>
            <button
              onClick={() => setSelected(null)}
              style={{ marginTop: "10px", padding: "8px 12px", borderRadius: "5px", border: "none", background: "#6B7280", color: "#fff" }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PatientRecords;


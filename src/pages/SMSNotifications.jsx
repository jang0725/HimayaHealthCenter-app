
import { useState, useEffect } from "react";

function SMSNotifications() {
  const storedMessages = JSON.parse(localStorage.getItem("messages")) || [];
  const storedPatients = JSON.parse(localStorage.getItem("patients")) || [];

  const [messages, setMessages] = useState(storedMessages);
  const [patients] = useState(storedPatients);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    recipientName: "",
    recipientNumber: "",
    message: "",
    schedule: "",
  });

  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  
  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(messages));
    localStorage.setItem("smsNotifications", JSON.stringify(messages)); 
  }, [messages]);

  const handleDelete = (id) => {
    setMessages(messages.filter((m) => m.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.recipientNumber.length !== 11) {
      alert("Contact number must be exactly 11 digits.");
      return;
    }

    const newMsg = {
      id: `M-${Date.now()}`,
      recipientName: formData.recipientName,
      recipientNumber: formData.recipientNumber,
      message: formData.message,
      schedule: formData.schedule || "Now",
      status: "Sent",
      date: new Date().toISOString().split("T")[0],
    };

    setMessages([...messages, newMsg]);
    setFormData({ recipientName: "", recipientNumber: "", message: "", schedule: "" });
    setShowForm(false);
  };

  const handleSendAll = () => {
    if (patients.length === 0) {
      alert("No patients found to send messages.");
      return;
    }
    if (!formData.message) {
      alert("Please type a message before sending to all patients.");
      return;
    }

    const today = new Date().toISOString().split("T")[0];

    const bulkMessages = patients.map((p) => ({
      id: `M-${Date.now()}-${p.id}`,
      recipientName: `${p.firstname} ${p.lastname}`,
      recipientNumber: p.contact,
      message: formData.message,
      schedule: formData.schedule || "Now",
      status: "Sent",
      date: today,
    }));

    setMessages([...messages, ...bulkMessages]);
    setFormData({ recipientName: "", recipientNumber: "", message: "", schedule: "" });
    setShowForm(false);
    alert("Message sent to all patients!");
  };

  const filteredMessages = messages.filter(
    (m) =>
      m?.recipientName?.toLowerCase().includes(search.toLowerCase()) ||
      m?.recipientNumber?.toLowerCase().includes(search.toLowerCase()) ||
      m?.message?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "20px" }}>📨 SMS Notifications</h2>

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
          placeholder="Search by Name, Number, or Message"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            fontSize: "14px",
          }}
        />
        <button
          onClick={() => setShowForm(true)}
          style={{
            background: "#10B981",
            color: "#fff",
            padding: "10px 15px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          + New SMS
        </button>
      </div>

      {/* Table Header */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "100px 1fr 1fr 2fr 1fr 150px",
          fontWeight: "bold",
          background: "#f3f4f6",
          padding: "10px",
          borderRadius: "8px",
          textAlign: "center",
        }}
      >
        <div>ID</div>
        <div>Recipient</div>
        <div>Number</div>
        <div>Message</div>
        <div>Schedule</div>
        <div>Actions</div>
      </div>

      {/* Table Body */}
      <div style={{ background: "#fff", borderRadius: "8px", overflow: "hidden" }}>
        {filteredMessages.length === 0 ? (
          <div style={{ textAlign: "center", padding: "20px" }}>No SMS records found.</div>
        ) : (
          filteredMessages.map((m) => (
            <div
              key={m.id}
              style={{
                display: "grid",
                gridTemplateColumns: "100px 1fr 1fr 2fr 1fr 150px",
                padding: "10px",
                borderBottom: "1px solid #eee",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <div>{m.id}</div>
              <div>{m.recipientName}</div>
              <div>{m.recipientNumber}</div>
              <div
                style={{
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                }}
              >
                {m.message}
              </div>
              <div>{m.schedule}</div>
              <div style={{ display: "flex", justifyContent: "center", gap: "6px" }}>
                <button
                  style={{
                    background: "#3B82F6",
                    color: "#fff",
                    border: "none",
                    borderRadius: "5px",
                    padding: "6px 10px",
                    cursor: "pointer",
                  }}
                  onClick={() => setSelected(m)}
                >
                  View
                </button>
                <button
                  style={{
                    background: "#EF4444",
                    color: "#fff",
                    border: "none",
                    borderRadius: "5px",
                    padding: "6px 10px",
                    cursor: "pointer",
                  }}
                  onClick={() => handleDelete(m.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Form Modal */}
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
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "10px",
              width: "420px",
            }}
          >
            <h3 style={{ marginBottom: "15px" }}>Send New SMS</h3>
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: "12px" }}>
              <select
                value={formData.recipientNumber}
                onChange={(e) => {
                  const patient = patients.find((p) => p.contact === e.target.value);
                  if (patient) {
                    setFormData({
                      ...formData,
                      recipientName: `${patient.firstname} ${patient.lastname}`,
                      recipientNumber: patient.contact,
                    });
                  }
                }}
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
                required
              >
                <option value="">Select Patient</option>
                {patients.map((p) => (
                  <option key={p.id} value={p.contact}>
                    {p.firstname} {p.lastname} ({p.contact})
                  </option>
                ))}
              </select>

              <textarea
                placeholder="Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                  resize: "none",
                  height: "100px",
                }}
                required
              />

              <input
                type="datetime-local"
                value={formData.schedule}
                onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                style={{
                  padding: "10px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  style={{
                    background: "#6B7280",
                    color: "#fff",
                    padding: "8px 14px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSendAll}
                  style={{
                    background: "#F59E0B",
                    color: "#fff",
                    padding: "8px 14px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Send to All
                </button>
                <button
                  type="submit"
                  style={{
                    background: "#10B981",
                    color: "#fff",
                    padding: "8px 14px",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Send
                </button>
              </div>
            </form>
          </div>
        </div>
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
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff",
              padding: "25px",
              borderRadius: "10px",
              width: "420px",
            }}
          >
            <h3 style={{ marginBottom: "10px" }}>SMS Details</h3>
            <p><b>ID:</b> {selected.id}</p>
            <p><b>Recipient:</b> {selected.recipientName}</p>
            <p><b>Number:</b> {selected.recipientNumber}</p>
            <p><b>Message:</b> {selected.message}</p>
            <p><b>Schedule:</b> {selected.schedule}</p>
            <p><b>Status:</b> {selected.status}</p>
            <p><b>Date:</b> {selected.date}</p>
            <button
              onClick={() => setSelected(null)}
              style={{
                marginTop: "15px",
                background: "#6B7280",
                color: "#fff",
                padding: "8px 14px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SMSNotifications;


import { useState, useEffect } from "react";


function generateId(index) {
  const paddedNum = String(index + 1).padStart(3, "0"); 
  const randomPart = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `U-${paddedNum}-${randomPart}`;
}

function UserManagement() {
  const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

  const [users, setUsers] = useState(
    storedUsers.map((u, i) => ({
      ...u,
      id: u.id || generateId(i),
    }))
  );

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setUsers(
        users.map((u) =>
          u.id === editingId ? { ...u, ...formData, id: u.id } : u
        )
      );
      setEditingId(null);
    } else {
      if (users.some((u) => u.username === formData.username)) {
        alert("Username already exists!");
        return;
      }

      const newId = generateId(users.length);
      setUsers([...users, { id: newId, ...formData }]);
    }

    setFormData({ username: "", password: "" });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const handleEdit = (record) => {
    setFormData({
      username: record.username,
      password: record.password,
    });
    setEditingId(record.id);
    setShowForm(true);
  };

  const filteredUsers = users.filter(
    (u) =>
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>👥 User Management</h2>

      <div style={{ display: "flex", marginBottom: "15px", gap: "10px" }}>
        <input
          type="text"
          placeholder="Search by ID or Username"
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
            border: "none",
            padding: "8px 12px",
            borderRadius: "5px",
          }}
        >
          ➕ Add New User
        </button>
      </div>

      <div
        style={{
          background: "#fff",
          border: "1px solid #ddd",
          borderRadius: "8px",
        }}
      >
        {/* Table Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr 1fr",
            fontWeight: "bold",
            background: "#f0f0f0",
            padding: "10px",
          }}
        >
          <div>ID</div>
          <div>Username</div>
          <div>Password</div>
          <div>Actions</div>
        </div>

        {/* Table Rows */}
        {filteredUsers.length === 0 ? (
          <div style={{ textAlign: "center", padding: "20px" }}>
            No users yet.
          </div>
        ) : (
          filteredUsers.map((u) => (
            <div
              key={u.id}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr 1fr",
                padding: "10px",
                borderBottom: "1px solid #ddd",
              }}
            >
              <div>{u.id}</div>
              <div>{u.username}</div>
              <div>
                <input
                  type="password"
                  value={u.password}
                  readOnly
                  style={{
                    border: "none",
                    background: "transparent",
                    fontFamily: "monospace",
                    width: "100%",
                  }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  gap: "5px",
                  justifyContent: "center",
                }}
              >
                <button
                  onClick={() => alert(JSON.stringify(u, null, 2))}
                  style={{
                    background: "#3B82F6",
                    color: "#fff",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "4px",
                  }}
                >
                  View
                </button>
                <button
                  onClick={() => handleEdit(u)}
                  style={{
                    background: "#F59E0B",
                    color: "#fff",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: "4px",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(u.id)}
                  style={{
                    background: "#EF4444",
                    color: "#fff",
                    border: "none",
                    padding: "5px 10px",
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

      {/* Add/Edit Modal */}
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
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              width: "400px",
            }}
          >
            <h3>{editingId ? "Edit User" : "Add User"}</h3>
            <form
              onSubmit={handleSubmit}
              style={{ display: "grid", gap: "10px" }}
            >
              <input
                type="text"
                placeholder="Username"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
                required
              />

              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  required
                  style={{
                    width: "100%",
                    paddingRight: "60px",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    border: "none",
                    background: "none",
                    cursor: "pointer",
                    color: "#007BFF",
                    fontSize: "14px",
                    fontWeight: "bold",
                  }}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                }}
              >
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

export default UserManagement;

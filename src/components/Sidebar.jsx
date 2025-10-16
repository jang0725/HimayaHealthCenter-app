import { NavLink } from "react-router-dom";

function Sidebar() {
  const baseStyle = {
    display: "block",
    padding: "10px 15px",
    textDecoration: "none",
    color: "#333",
    borderRadius: "5px",
    marginBottom: "5px",
  };

  return (
    <div style={{ width: "220px", background: "#f1f5f9", minHeight: "100vh", padding: "15px" }}>
      <h2 style={{ marginBottom: "20px" }}>📋 Dashboard</h2>

      <NavLink
        to="/dashboard"
        style={({ isActive }) => ({
          ...baseStyle,
          background: isActive ? "#2563EB" : "",
          color: isActive ? "#fff" : "#333",
        })}
      >
        🏠 Home
      </NavLink>

      <NavLink
        to="/patients"
        style={({ isActive }) => ({
          ...baseStyle,
          background: isActive ? "#2563EB" : "",
          color: isActive ? "#fff" : "#333",
        })}
      >
        👤 Patient Records
      </NavLink>

      <NavLink
        to="/consultations"
        style={({ isActive }) => ({
          ...baseStyle,
          background: isActive ? "#2563EB" : "",
          color: isActive ? "#fff" : "#333",
        })}
      >
        📝 Consultations
      </NavLink>

      <NavLink
        to="/immunizations"
        style={({ isActive }) => ({
          ...baseStyle,
          background: isActive ? "#2563EB" : "",
          color: isActive ? "#fff" : "#333",
        })}
      >
        💉 Immunization Records
      </NavLink>

      <NavLink
        to="/services"
        style={({ isActive }) => ({
          ...baseStyle,
          background: isActive ? "#2563EB" : "",
          color: isActive ? "#fff" : "#333",
        })}
      >
        🏥 Health Services
      </NavLink>

      <NavLink
        to="/appointments"
        style={({ isActive }) => ({
          ...baseStyle,
          background: isActive ? "#2563EB" : "",
          color: isActive ? "#fff" : "#333",
        })}
      >
        📅 Appointments
      </NavLink>

      <NavLink
        to="/sms"
        style={({ isActive }) => ({
          ...baseStyle,
          background: isActive ? "#2563EB" : "",
          color: isActive ? "#fff" : "#333",
        })}
      >
        📨 SMS Notifications
      </NavLink>

      <NavLink
        to="/reports"
        style={({ isActive }) => ({
          ...baseStyle,
          background: isActive ? "#2563EB" : "",
          color: isActive ? "#fff" : "#333",
        })}
      >
        📊 Reports
      </NavLink>

      <NavLink
        to="/users"
        style={({ isActive }) => ({
          ...baseStyle,
          background: isActive ? "#2563EB" : "",
          color: isActive ? "#fff" : "#333",
        })}
      >
        👥 User Management
      </NavLink>
    </div>
  );
}

export default Sidebar;

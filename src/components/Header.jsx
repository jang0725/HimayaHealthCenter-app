import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    
    

    
    navigate("/");
  };

  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "#fff",
      padding: "10px 20px",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
    }}>
      <h1>Health Record & SMS Update – Barangay Himaya</h1>
      <div>
        <span style={{ marginRight: "15px" }}>admin@gmail.com</span>
        <button
          onClick={handleLogout}
          style={{
            background: "red",
            color: "#fff",
            padding: "5px 10px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;

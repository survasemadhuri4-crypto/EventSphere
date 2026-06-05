import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {

    localStorage.removeItem("user");

    navigate("/login");

  };

  return (

    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#222",
        color: "white"
      }}
    >

      <h2>EventSphere</h2>

      <div>

        <Link style={linkStyle} to="/">Home</Link>

        <Link style={linkStyle} to="/events">Events</Link>

        {/* Show tickets only for user */}

        {user?.role === "user" && (
          <Link style={linkStyle} to="/tickets">
            My Tickets
          </Link>
        )}

        {/* Admin dashboard */}

        {user?.role === "admin" && (
          <Link style={linkStyle} to="/dashboard">
            Dashboard
          </Link>
        )}

        {/* Admin create event */}

        {user?.role === "admin" && (
          <Link style={linkStyle} to="/create-event">
            Create Event
          </Link>
        )}

        {/* Login or Logout */}

        {!user ? (
          <Link style={linkStyle} to="/login">
            Login
          </Link>
        ) : (
          <button onClick={handleLogout} style={logoutStyle}>
            Logout
          </button>
        )}

      </div>

    </nav>

  );
}

const linkStyle = {
  margin: "10px",
  color: "white",
  textDecoration: "none"
};

const logoutStyle = {
  margin: "10px",
  padding: "6px 12px",
  border: "none",
  background: "#ff4c60",
  color: "white",
  borderRadius: "5px",
  cursor: "pointer"
};

export default Navbar;
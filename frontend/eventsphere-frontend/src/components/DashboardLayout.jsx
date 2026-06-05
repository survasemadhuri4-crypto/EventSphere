import { Link, Outlet } from "react-router-dom";

function DashboardLayout() {
  return (
    <div style={{ display: "flex", minHeight: "80vh" }}>

      {/* Sidebar */}
      <div
        style={{
          width: "220px",
          background: "#1f2937",
          color: "white",
          padding: "20px"
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>Dashboard</h2>

        <ul style={{ listStyle: "none", padding: 0 }}>

          <li style={{ marginBottom: "15px" }}>
            <Link to="/dashboard" style={{ color: "white", textDecoration: "none" }}>
              Home
            </Link>
          </li>

          <li style={{ marginBottom: "15px" }}>
            <Link to="/events" style={{ color: "white", textDecoration: "none" }}>
              Events
            </Link>
          </li>

          <li style={{ marginBottom: "15px" }}>
            <Link to="/tickets" style={{ color: "white", textDecoration: "none" }}>
              My Tickets
            </Link>
          </li>

          <li style={{ marginBottom: "15px" }}>
            <Link to="/create-event" style={{ color: "white", textDecoration: "none" }}>
              Create Event
            </Link>
          </li>

        </ul>
      </div>

      {/* Dashboard Content */}
      <div style={{ flex: 1, padding: "30px" }}>
        <Outlet />
      </div>

    </div>
  );
}

export default DashboardLayout;
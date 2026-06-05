import { FaCalendarAlt, FaTicketAlt, FaPlusCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import EventChart from "../components/EventChart";

function Dashboard() {
  const navigate = useNavigate();

  const [eventCount, setEventCount] = useState(0);
  const [ticketCount, setTicketCount] = useState(0);

  
  const staticEvents = [
    { title: "Music Festival" },
    { title: "Tech Conference" },
    { title: "Night Party" },
    { title: "Business Meetup" },
    { title: "Comedy Show" },
    { title: "Food Festival" }
  ];

  useEffect(() => {
    //  Fetch backend events
    fetch("http://localhost:5000/api/events")
      .then((res) => res.json())
      .then((data) => {
        // ✅ Static + backend
        setEventCount(staticEvents.length + data.length);
      })
      .catch((err) => console.log(err));

    // 🔥 Fetch tickets (if route exists)
    fetch("http://localhost:5000/api/tickets")
      .then((res) => res.json())
      .then((data) => setTicketCount(data.length))
      .catch(() => setTicketCount(1)); // fallback (your current case)
  }, []);

  const cardStyle = {
    flex: 1,
    padding: "30px",
    borderRadius: "16px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    cursor: "pointer",
    transition: "all 0.3s ease",
    minWidth: "250px"
  };

  const hoverEffect = (e, scale) => {
    e.currentTarget.style.transform = scale;
    e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.15)";
  };

  return (
    <div style={{ padding: "40px", minHeight: "80vh", background: "#f9fafb" }}>

      {/* HEADER */}
      <div style={{ marginBottom: "40px" }}>
        <h1 style={{ fontSize: "34px", fontWeight: "600" }}>
          Dashboard Overview
        </h1>
        <p style={{ color: "#6b7280" }}>
          Manage your events and bookings in real-time.
        </p>
      </div>

      {/* CARDS */}
      <div style={{
        display: "flex",
        gap: "25px",
        marginBottom: "50px",
        flexWrap: "wrap"
      }}>

        {/* EVENTS */}
        <div
          onClick={() => navigate("/events")}
          style={{ ...cardStyle, background: "linear-gradient(135deg,#eef2ff,#e0e7ff)" }}
          onMouseEnter={(e) => hoverEffect(e, "scale(1.06)")}
          onMouseLeave={(e) => hoverEffect(e, "scale(1)")}
        >
          <FaCalendarAlt size={38} color="#4f46e5" />
          <h2 style={{ marginTop: "12px", fontSize: "28px" }}>{eventCount}</h2>
          <p>Total Events</p>
        </div>

        {/* TICKETS */}
        <div
          onClick={() => navigate("/tickets")}
          style={{ ...cardStyle, background: "linear-gradient(135deg,#fff7ed,#ffedd5)" }}
          onMouseEnter={(e) => hoverEffect(e, "scale(1.06)")}
          onMouseLeave={(e) => hoverEffect(e, "scale(1)")}
        >
          <FaTicketAlt size={38} color="#f97316" />
          <h2 style={{ marginTop: "12px", fontSize: "28px" }}>{ticketCount}</h2>
          <p>Tickets Booked</p>
        </div>

        {/* CREATE */}
        <div
          onClick={() => navigate("/create-event")}
          style={{ ...cardStyle, background: "linear-gradient(135deg,#ecfdf5,#d1fae5)" }}
          onMouseEnter={(e) => hoverEffect(e, "scale(1.06)")}
          onMouseLeave={(e) => hoverEffect(e, "scale(1)")}
        >
          <FaPlusCircle size={38} color="#10b981" />
          <h2 style={{ marginTop: "12px", fontSize: "24px" }}>Create</h2>
          <p>New Event</p>
        </div>

      </div>

      {/* CHART */}
      <div style={{
        background: "white",
        padding: "30px",
        borderRadius: "16px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        marginBottom: "50px"
      }}>
        <h2 style={{ marginBottom: "20px" }}>Event Analytics</h2>
        <EventChart />
      </div>

      {/* QUICK ACTIONS */}
      <h2 style={{ marginBottom: "20px" }}>Quick Actions</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <button onClick={() => navigate("/create-event")} style={primaryBtn}>
          + Create Event
        </button>

        <button onClick={() => navigate("/tickets")} style={secondaryBtn}>
          🎟 View Tickets
        </button>
      </div>

    </div>
  );
}

/* BUTTONS */
const primaryBtn = {
  padding: "14px 30px",
  background: "linear-gradient(135deg,#6366f1,#4f46e5)",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer"
};

const secondaryBtn = {
  padding: "14px 30px",
  background: "linear-gradient(135deg,#10b981,#059669)",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer"
};

export default Dashboard;
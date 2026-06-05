import { useEffect, useState } from "react";

function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [editData, setEditData] = useState(null);

  // Fetch events from backend
  const fetchEvents = () => {
    fetch("http://localhost:5000/api/events")
      .then(res => res.json())
      .then(data => setEvents(data));
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // DELETE event
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/events/${id}`, {
      method: "DELETE"
    });
    fetchEvents();
  };

  // EDIT event
  const handleEdit = (event) => {
    setEditData(event);
  };

  // UPDATE event
  const handleUpdate = async () => {
    await fetch(`http://localhost:5000/api/events/${editData._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(editData)
    });

    setEditData(null);
    fetchEvents();
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Admin Dashboard</h1>

      {/* EDIT FORM */}
      {editData && (
        <div style={formStyle}>
          <h3>Edit Event</h3>

          <input
            placeholder="Title"
            value={editData.title}
            onChange={(e) =>
              setEditData({ ...editData, title: e.target.value })
            }
          />

          <input
            placeholder="Location"
            value={editData.location}
            onChange={(e) =>
              setEditData({ ...editData, location: e.target.value })
            }
          />

          <input
            placeholder="Date"
            value={editData.date}
            onChange={(e) =>
              setEditData({ ...editData, date: e.target.value })
            }
          />

          <button style={updateBtn} onClick={handleUpdate}>
            Update
          </button>
        </div>
      )}

      {/* EVENT LIST */}
      <div style={gridStyle}>
        {events.map((event) => (
          <div key={event._id} style={cardStyle}>
            <h3>{event.title}</h3>
            <p>📍 {event.location}</p>
            <p>📅 {event.date}</p>

            <div>
              <button
                style={editBtn}
                onClick={() => handleEdit(event)}
              >
                Edit
              </button>

              <button
                style={deleteBtn}
                onClick={() => handleDelete(event._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Styles
const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3,1fr)",
  gap: "20px"
};

const cardStyle = {
  padding: "20px",
  background: "#fff",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
};

const formStyle = {
  marginBottom: "30px",
  padding: "20px",
  background: "#f5f5f5",
  borderRadius: "10px"
};

const editBtn = {
  background: "blue",
  color: "white",
  padding: "8px",
  margin: "5px",
  border: "none",
  borderRadius: "5px"
};

const deleteBtn = {
  background: "red",
  color: "white",
  padding: "8px",
  margin: "5px",
  border: "none",
  borderRadius: "5px"
};

const updateBtn = {
  background: "green",
  color: "white",
  padding: "10px",
  marginTop: "10px",
  border: "none",
  borderRadius: "5px"
};

export default AdminDashboard;
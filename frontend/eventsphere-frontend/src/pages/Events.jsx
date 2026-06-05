import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import event1 from "../assets/event1.jpg";
import event2 from "../assets/event2.jpg";
import event3 from "../assets/event3.jpg";
import event4 from "../assets/event4.jpg";
import event5 from "../assets/event5.jpg";
import foodfestival from "../assets/foodfestival.jpg";

function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("");

  // 🔥 NEW STATES (for edit)
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({ title: "", location: "", date: "" });

  // 🔥 Static Events
  const staticEvents = [
    { title: "Music Festival", location: "Pune", date: "25 December", image: event1 },
    { title: "Tech Conference", location: "Mumbai", date: "10 January", image: event2 },
    { title: "Night Party", location: "Goa", date: "5 February", image: event3 },
    { title: "Business Meetup", location: "Bangalore", date: "20 March", image: event4 },
    { title: "Comedy Show", location: "Delhi", date: "12 April", image: event5 },
    { title: "Food Festival", location: "Hyderabad", date: "2 May", image: foodfestival }
  ];

  // 🔥 Fetch backend events
  const fetchEvents = async () => {
    const res = await fetch("http://localhost:5000/api/events");
    const data = await res.json();
    setEvents(data);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // 🔥 DELETE
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/events/${id}`, {
      method: "DELETE",
    });
    fetchEvents();
  };

  // 🔥 OPEN EDIT
  const handleEditClick = (event) => {
    setEditingEvent(event._id);
    setFormData({
      title: event.title,
      location: event.location,
      date: event.date,
    });
  };

  // 🔥 UPDATE
  const handleUpdate = async () => {
    await fetch(`http://localhost:5000/api/events/${editingEvent}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    setEditingEvent(null);
    fetchEvents();
  };

  // 🔥 Merge both
  const allEvents = [...staticEvents, ...events];

  // 🔍 Filter
  const filteredEvents = allEvents.filter((event) => {
    return (
      event.title.toLowerCase().includes(search.toLowerCase()) &&
      (locationFilter === "" || event.location === locationFilter)
    );
  });

  return (
    <div>

      <div style={{ textAlign: "center", padding: "40px" }}>
        <h1 style={{ fontSize: "40px" }}>Explore Events</h1>
        <p>Find and book exciting events happening around you</p>
      </div>

      {/* SEARCH */}
      <div style={filterContainer}>
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={searchInput}
        />

        <select
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          style={dropdown}
        >
          <option value="">All Locations</option>
          <option>Pune</option>
          <option>Mumbai</option>
          <option>Goa</option>
          <option>Delhi</option>
          <option>Bangalore</option>
          <option>Hyderabad</option>
        </select>
      </div>

      <h3 style={{ paddingLeft: "40px" }}>
        Total Events: {filteredEvents.length}
      </h3>

      {/* EVENTS */}
      <div style={gridStyle}>
        {filteredEvents.map((event, index) => (
          <div style={cardStyle} key={event._id || index}>

            <img src={event.image || event1} style={imgStyle} />

            <div style={{ padding: "15px" }}>

              {/* 🔥 EDIT MODE */}
              {editingEvent === event._id ? (
                <>
                  <input
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                  <input
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                  <input
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  />

                  <button style={updateBtn} onClick={handleUpdate}>Save</button>
                  <button style={cancelBtn} onClick={() => setEditingEvent(null)}>Cancel</button>
                </>
              ) : (
                <>
                  <h3>{event.title}</h3>
                  <p>📍 {event.location}</p>
                  <p>📅 {event.date}</p>

                  <Link to="/book-ticket">
                    <button style={btnStyle}>Book Ticket</button>
                  </Link>

                  {/* 🔥 ONLY FOR BACKEND EVENTS */}
                  {event._id && (
                    <>
                      <button style={editBtn} onClick={() => handleEditClick(event)}>Edit</button>
                      <button style={deleteBtn} onClick={() => handleDelete(event._id)}>Delete</button>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* STYLES */

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "25px",
  padding: "40px"
};

const cardStyle = {
  background: "#fff",
  borderRadius: "12px",
  overflow: "hidden",
  boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
};

const imgStyle = {
  width: "100%",
  height: "200px",
  objectFit: "cover"
};

const btnStyle = {
  marginTop: "10px",
  padding: "10px",
  background: "#ff4c60",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer"
};

const editBtn = {
  marginTop: "10px",
  marginRight: "10px",
  padding: "8px",
  background: "#3498db",
  color: "#fff",
  border: "none",
  borderRadius: "5px"
};

const deleteBtn = {
  marginTop: "10px",
  padding: "8px",
  background: "red",
  color: "#fff",
  border: "none",
  borderRadius: "5px"
};

const updateBtn = {
  marginTop: "10px",
  padding: "8px",
  background: "green",
  color: "#fff",
  border: "none",
  borderRadius: "5px"
};

const cancelBtn = {
  marginTop: "10px",
  marginLeft: "10px",
  padding: "8px",
  background: "gray",
  color: "#fff",
  border: "none",
  borderRadius: "5px"
};

const filterContainer = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
  marginBottom: "20px"
};

const searchInput = {
  padding: "10px",
  width: "250px",
  borderRadius: "5px",
  border: "1px solid #ccc"
};

const dropdown = {
  padding: "10px",
  borderRadius: "5px"
};

export default Events;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateEvent() {
  const navigate = useNavigate();

  const [eventData, setEventData] = useState({
    title: "",
    location: "",
    date: "",
    image: ""
  });

  const [loading, setLoading] = useState(false);

  // 🔥 Handle text input
  const handleChange = (e) => {
    setEventData({
      ...eventData,
      [e.target.name]: e.target.value
    });
  };

  // 🔥 Handle image upload (BASE64)
  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onloadend = () => {
      setEventData({
        ...eventData,
        image: reader.result
      });
    };
  };

  // 🔥 Submit event
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(eventData)
      });

      const data = await res.json();
      console.log("Created Event:", data);

      alert("🎉 Event Created Successfully!");

      navigate("/events");
    } catch (error) {
      console.log(error);
      alert("❌ Error creating event");
    }

    setLoading(false);
  };

  return (
    <div style={container}>
      <h1>Create Event</h1>

      <form onSubmit={handleSubmit} style={formStyle}>

        <input
          name="title"
          placeholder="Event Title"
          value={eventData.title}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Location"
          value={eventData.location}
          onChange={handleChange}
          required
        />

        <input
          name="date"
          type="date"
          value={eventData.date}
          onChange={handleChange}
          required
        />

        {/* 🔥 IMAGE UPLOAD */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
        />

        {/* 🔥 IMAGE PREVIEW */}
        {eventData.image && (
          <img
            src={eventData.image}
            alt="preview"
            style={previewImage}
          />
        )}

        <button type="submit" style={btnStyle}>
          {loading ? "Creating..." : "Create Event"}
        </button>

      </form>
    </div>
  );
}

/* 🔥 STYLES */

const container = {
  padding: "40px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center"
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
  width: "300px",
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
};

const previewImage = {
  width: "100%",
  height: "200px",
  objectFit: "cover",
  borderRadius: "10px"
};

const btnStyle = {
  padding: "10px",
  background: "#ff4c60",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer"
};

export default CreateEvent;
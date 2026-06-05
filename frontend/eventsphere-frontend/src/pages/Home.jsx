import { Link } from "react-router-dom";


import heroImage from "../assets/hero.jpg";
import event1 from "../assets/event1.jpg";
import event2 from "../assets/event2.jpg";
import event3 from "../assets/event3.jpg";

function Home() {
  return (
    <div>

     

      {/* HERO SECTION */}

      <div
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          height: "90vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center"
        }}
      >
        <div style={{ backgroundColor: "rgba(0,0,0,0.6)", padding: "40px", borderRadius: "10px" }}>
          <h1 style={{ fontSize: "50px", marginBottom: "10px" }}>
            Welcome to EventSphere
          </h1>

          <p style={{ fontSize: "20px", marginBottom: "20px" }}>
            Discover and book amazing events near you
          </p>

          <Link to="/events">
            <button
              style={{
                padding: "12px 25px",
                fontSize: "16px",
                backgroundColor: "#ff4c60",
                border: "none",
                borderRadius: "5px",
                color: "white",
                cursor: "pointer"
              }}
            >
              Explore Events
            </button>
          </Link>

        </div>
      </div>

      {/* CATEGORIES SECTION */}

      <div style={{ padding: "50px", textAlign: "center" }}>
        <h2>Event Categories</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "30px"
          }}
        >
          <div>
            <h3>🎵 Music</h3>
            <p>Live concerts and music festivals</p>
          </div>

          <div>
            <h3>💻 Tech</h3>
            <p>Tech talks and conferences</p>
          </div>

          <div>
            <h3>🎭 Theatre</h3>
            <p>Drama and stage performances</p>
          </div>

          <div>
            <h3>🎉 Parties</h3>
            <p>Nightlife and party events</p>
          </div>
        </div>
      </div>

      

      <div style={{ padding: "50px", backgroundColor: "#f5f5f5" }}>
        <h2 style={{ textAlign: "center" }}>Popular Events</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "40px"
          }}
        >

         

          <div
            style={{
              width: "300px",
              backgroundColor: "white",
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
            }}
          >
            <img src={event1} alt="event" style={{ width: "100%", height: "200px", objectFit: "cover" }} />

            <div style={{ padding: "15px" }}>
              <h3>Music Festival</h3>
              <p>Pune • 25 Dec</p>

              <button
                style={{
                  marginTop: "10px",
                  padding: "8px 15px",
                  backgroundColor: "#ff4c60",
                  border: "none",
                  color: "white",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Book Now
              </button>
            </div>
          </div>


          {/* EVENT CARD 2 */}

          <div
            style={{
              width: "300px",
              backgroundColor: "white",
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
            }}
          >
            <img src={event2} alt="event" style={{ width: "100%", height: "200px", objectFit: "cover" }} />

            <div style={{ padding: "15px" }}>
              <h3>Tech Conference</h3>
              <p>Mumbai • 10 Jan</p>

              <button
                style={{
                  marginTop: "10px",
                  padding: "8px 15px",
                  backgroundColor: "#ff4c60",
                  border: "none",
                  color: "white",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Book Now
              </button>
            </div>
          </div>


          {/* EVENT CARD 3 */}

          <div
            style={{
              width: "300px",
              backgroundColor: "white",
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
            }}
          >
            <img src={event3} alt="event" style={{ width: "100%", height: "200px", objectFit: "cover" }} />

            <div style={{ padding: "15px" }}>
              <h3>Night Party</h3>
              <p>Goa • 5 Feb</p>

              <button
                style={{
                  marginTop: "10px",
                  padding: "8px 15px",
                  backgroundColor: "#ff4c60",
                  border: "none",
                  color: "white",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Book Now
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* WHY CHOOSE US */}

      <div style={{ padding: "50px", textAlign: "center" }}>
        <h2>Why Choose EventSphere?</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            marginTop: "30px"
          }}
        >
          <div>
            <h3>🎫 Easy Booking</h3>
            <p>Book your favorite events in seconds</p>
          </div>

          <div>
            <h3>📍 Nearby Events</h3>
            <p>Find events happening near you</p>
          </div>

          <div>
            <h3>⭐ Verified Organizers</h3>
            <p>Trusted and secure event platform</p>
          </div>
        </div>
      </div>



    </div>
  );
}

export default Home;
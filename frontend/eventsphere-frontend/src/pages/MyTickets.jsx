
import ticketImage from "../assets/myticket.jpg";
import { QRCodeSVG } from "qrcode.react";

function MyTickets() {

  const ticketCode = "EVENTSPHERE-TICKET-12345";

  return (
    <div>

      

      <div style={{ padding: "50px", minHeight: "70vh" }}>

        <h1 style={{ textAlign: "center", marginBottom: "40px" }}>
          My Tickets
        </h1>

        <div
          style={{
            width: "700px",
            margin: "auto",
            display: "flex",
            backgroundColor: "white",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0px 4px 15px rgba(0,0,0,0.2)"
          }}
        >

          

          <img
            src={ticketImage}
            alt="event"
            style={{
              width: "300px",
              objectFit: "cover"
            }}
          />

         

          <div style={{ padding: "25px", flex: 1 }}>

            <h2>Music Festival</h2>

            <p>📍 Pune</p>

            <p>📅 25 December 2026</p>

            <p style={{ color: "green", fontWeight: "bold" }}>
              Ticket Confirmed
            </p>

            <div style={{ marginTop: "20px" }}>
              <QRCodeSVG value={ticketCode} size={120} />
            </div>

          </div>

        </div>

      </div>

      

    </div>
  );
}

export default MyTickets;

import { QRCodeSVG } from "qrcode.react";

function BookTicket() {

  
  const paymentLink = "upi://pay?pa=madhuri123@oksbi&pn=Madhuri&am=299&cu=INR";

  return (
    <div>

      

      <div
        style={{
          textAlign: "center",
          padding: "60px",
          minHeight: "70vh"
        }}
      >

        <h1 style={{ fontSize: "35px" }}>Book Your Ticket</h1>

        <p style={{ fontSize: "18px", color: "gray" }}>
          Scan the QR code to complete payment
        </p>

        <div
          style={{
            marginTop: "40px",
            display: "flex",
            justifyContent: "center"
          }}
        >
          <QRCodeSVG value={paymentLink} size={220} />
        </div>

        <p style={{ marginTop: "20px" }}>
          After payment your ticket will be confirmed.
        </p>

      </div>

      

    </div>
  );
}

export default BookTicket;
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", tickets: 10 },
  { month: "Feb", tickets: 25 },
  { month: "Mar", tickets: 18 },
  { month: "Apr", tickets: 30 },
  { month: "May", tickets: 40 }
];

function EventChart() {
  return (
    <div style={{ marginTop: "40px" }}>

      <h3>Ticket Bookings Analytics</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="tickets" fill="#6366f1" />
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default EventChart;
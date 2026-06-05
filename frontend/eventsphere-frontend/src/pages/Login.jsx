import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    // Admin login
    if (email === "admin@gmail.com" && password === "admin123") {

      const user = {
        email: email,
        role: "admin"
      };

      localStorage.setItem("user", JSON.stringify(user));

      navigate("/dashboard");

    }

    // Normal user
    else {

      const user = {
        email: email,
        role: "user"
      };

      localStorage.setItem("user", JSON.stringify(user));

      navigate("/");

    }

  };

  return (

    <div style={{ padding: "40px", textAlign: "center" }}>

      <h1>Login</h1>

      <form onSubmit={handleLogin} style={{ marginTop: "30px" }}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          required
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
          style={inputStyle}
        />

        <button style={btnStyle}>Login</button>

      </form>

    </div>
  );
}

const inputStyle = {
  display: "block",
  margin: "10px auto",
  padding: "10px",
  width: "250px"
};

const btnStyle = {
  padding: "10px 20px",
  backgroundColor: "#4f46e5",
  color: "white",
  border: "none",
  borderRadius: "5px"
};

export default Login;
import { useState } from "react";


function Register(){

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleRegister = () => {

    alert("User Registered");

  };

  return(

    <div>

      

      <div style={{padding:"40px"}}>

      <h2>Register</h2>

      <input
      type="text"
      placeholder="Name"
      onChange={(e)=>setName(e.target.value)}
      />

      <br/><br/>

      <input
      type="email"
      placeholder="Email"
      onChange={(e)=>setEmail(e.target.value)}
      />

      <br/><br/>

      <input
      type="password"
      placeholder="Password"
      onChange={(e)=>setPassword(e.target.value)}
      />

      <br/><br/>

      <button onClick={handleRegister}>
      Register
      </button>

      </div>

    </div>

  );

}

export default Register;
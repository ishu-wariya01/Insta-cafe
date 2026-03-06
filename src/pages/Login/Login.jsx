import "./Login.css";
import { useState } from "react";

const Login = ({ setPage }) => {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    alert("Login Successful!");

    setPage("success");
  };

  return (

    <div className="login">

      <button
        className="back-btn"
        onClick={() => setPage("checkout")}
      >
        ← Back
      </button>

      <div className="login-box">

        <h2>Login</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>
  );
};

export default Login;
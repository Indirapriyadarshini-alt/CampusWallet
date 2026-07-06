import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Login.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email,
            password
          })
        }
      );

      const data = await response.json();

      if (data.token) {

        localStorage.setItem("token", data.token);
        localStorage.setItem("userId", data.user.id);
        localStorage.setItem("userName", data.user.name);
        localStorage.setItem("email", data.email);

        alert("Login Successful");
        window.location.href = "/dashboard";
      } else {

        alert(data.message || data.error);

      }

    } catch (error) {

      alert("Login Failed");

    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>💰 CampusWallet</h1>

        <p>Know where your money goes</p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={loginUser}>
          Login
        </button>

        <Link to="/register" className="register-link">
          Don't have an account? Register
        </Link>

      </div>

    </div>
  );
}

export default Login;
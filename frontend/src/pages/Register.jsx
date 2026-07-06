import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Login.css";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            password
          })
        }
      );

      const data = await response.json();

      alert(data.message || data.error);

    } catch (error) {

      alert("Registration Failed");

    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h1>📝 Create Account</h1>

        <p>Join CampusWallet Today</p>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={registerUser}>
          Register
        </button>

        <Link to="/" className="register-link">
          Already have an account? Login
        </Link>

      </div>

    </div>
  );
}

export default Register;
import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import SavingsJar from "../components/SavingsJar";

function Profile() {

  const userId = localStorage.getItem("userId");

  const [profile, setProfile] = useState({
    id: "",
    name: "",
    email: "",
    created_at: "",
    available_balance: 0,
    savings_balance: 0,
    goal_amount: 0
  });

  useEffect(() => {

    const fetchProfile = async () => {

      const response = await fetch(
        `http://localhost:5000/profile/${userId}`
      );

      const data = await response.json();

      setProfile(data);

    };

    fetchProfile();

  }, [userId]);

  const progress =
    profile.goal_amount > 0
      ? (
          (Number(profile.savings_balance) /
            Number(profile.goal_amount)) *
          100
        ).toFixed(1)
      : 0;

  const joinedDate = profile.created_at
    ? new Date(profile.created_at).toLocaleDateString("en-IN")
    : "";

  let level = "Beginner Saver";

  if (Number(profile.savings_balance) >= 500)
    level = "Money Saver";

  if (Number(profile.savings_balance) >= 2000)
    level = "Smart Investor";

  if (Number(profile.savings_balance) >= 5000)
    level = "Finance Master";

  return (
    <>
  <Sidebar />

  <div
    style={{
      marginLeft: "290px",
      padding: "35px",
      background: "#f5f7fb",
      minHeight: "100vh"
    }}
  >

    <h1 style={{ marginBottom: "25px" }}>
      👤 My Profile
    </h1>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "25px"
      }}
    >

      {/* LEFT */}

      <div
        style={{
          background: "#fff",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 8px 20px rgba(0,0,0,.08)"
        }}
      >

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px"
          }}
        >

          <div
            style={{
              width: "90px",
              height: "90px",
              borderRadius: "50%",
              background: "#4CAF50",
              color: "#fff",
              fontSize: "35px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontWeight: "bold"
            }}
          >
            {profile.name?.charAt(0)}
          </div>

          <div>

            <h2>{profile.name}</h2>

            <p style={{ color: "#777" }}>
              {level}
            </p>

          </div>

        </div>

        <hr style={{ margin: "25px 0" }} />

        <p><b>📧 Email</b></p>
        <p style={{ color: "#666" }}>{profile.email}</p>

        <br />

        <p><b>🆔 User ID</b></p>
        <p style={{ color: "#666" }}>
          CW{profile.id}
        </p>

        <br />

        <p><b>📅 Joined</b></p>
        <p style={{ color: "#666" }}>
          {joinedDate}
        </p>

      </div>

      {/* RIGHT */}

      <div
        style={{
          background: "#fff",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 8px 20px rgba(0,0,0,.08)"
        }}
      >

        <h2>💰 Financial Summary</h2>

        <div
          style={{
            marginTop: "25px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px"
          }}
        >

          <div
            style={{
              background: "#f6f8ff",
              padding: "20px",
              borderRadius: "15px"
            }}
          >
            <h4>Available</h4>

            <h2 style={{ color: "#2196F3" }}>
              ₹{profile.available_balance}
            </h2>

          </div>

          <div
            style={{
              background: "#f6fff6",
              padding: "20px",
              borderRadius: "15px"
            }}
          >
            <h4>Savings</h4>

            <h2 style={{ color: "#4CAF50" }}>
              ₹{profile.savings_balance}
            </h2>

          </div>

        </div>

        <div style={{ marginTop: "30px" }}>
        <SavingsJar
           saved={Number(profile.savings_balance)}
           goal={Number(profile.goal_amount)}
            />

        </div>

      </div>

    </div>

    {/* ACHIEVEMENTS */}

    <div
      style={{
        marginTop: "30px",
        background: "#fff",
        borderRadius: "20px",
        padding: "30px",
        boxShadow: "0 8px 20px rgba(0,0,0,.08)"
      }}
    >

      <h2>🏆 Achievements</h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "25px"
        }}
      >

        <div
          style={{
            flex: 1,
            background: "#FFF7E6",
            padding: "20px",
            borderRadius: "15px"
          }}
        >
          🥇 First Saver
        </div>

        <div
          style={{
            flex: 1,
            background: "#E8F5E9",
            padding: "20px",
            borderRadius: "15px"
          }}
        >
          💰 Money Saver
        </div>

        <div
          style={{
            flex: 1,
            background: "#E3F2FD",
            padding: "20px",
            borderRadius: "15px"
          }}
        >
          🚀 Goal Chaser
        </div>

      </div>

      <p
        style={{
          marginTop: "25px",
          color: "#888"
        }}
      >
        CampusWallet v1.0
      </p>

    </div>

  </div>

</>
  );
}

export default Profile;
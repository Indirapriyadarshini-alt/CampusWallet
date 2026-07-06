import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";

function AIInsights() {
  const [tips, setTips] = useState("Loading AI insights...");
const [summary, setSummary] = useState({});

  useEffect(() => {
    const fetchTips = async () => {
      const userId = localStorage.getItem("userId");

      // Dashboard Summary
      const dashboardResponse = await fetch(
        `http://localhost:5000/dashboard/${userId}`
      );
      const summary = await dashboardResponse.json();
      setSummary(summary);

      // Category Report
      const reportResponse = await fetch(
        `http://localhost:5000/reports/${userId}`
      );
      const report = await reportResponse.json();

      // Ask AI
      const aiResponse = await fetch(
        "http://localhost:5000/ai-tips",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            summary,
            categories: report.chart,
          }),
        }
      );

      const data = await aiResponse.json();

      setTips(data.tips);
    };

    fetchTips();
  }, []);

  return (
    <>
      <Sidebar />

      <div
        style={{
          marginLeft: "260px",
          padding: "30px",
        }}
      >
        <h1>🤖 AI Financial Insights</h1>
        <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginTop: "25px",
    marginBottom: "30px"
  }}
>
  <div
    style={{
      background: "#fff",
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 5px 15px rgba(0,0,0,.08)"
    }}
  >
    <h3>💰 Budget</h3>
<h2>₹ {summary.budget || 0}</h2>
  </div>

  <div
    style={{
      background: "#fff",
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 5px 15px rgba(0,0,0,.08)"
    }}
  >
   <h3>💸 Total Spent</h3>
<h2>₹ {summary.totalExpenses || 0}</h2>
  </div>

  <div
    style={{
      background: "#fff",
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 5px 15px rgba(0,0,0,.08)"
    }}
  >
<h3>💵 Remaining</h3>
<h2>₹ {summary.remaining || 0}</h2>
  </div>
</div>

<div
  style={{
    background: "#fff",
    padding: "25px",
    borderRadius: "18px",
    boxShadow: "0 10px 25px rgba(0,0,0,.08)",
    marginTop: "25px",
    borderLeft: "6px solid #2196F3"
  }}
>
  <h2
    style={{
      marginBottom: "20px",
      color: "#2196F3"
    }}
  >
    💡 Smart AI Recommendations
  </h2>

<div
  style={{
    display: "grid",
    gap: "15px"
  }}
>
  {tips.split("\n").filter(line => line.trim() !== "").map((tip, index) => (
    <div
      key={index}
      style={{
        background: "#f8fbff",
        padding: "15px",
        borderRadius: "12px",
        borderLeft: "5px solid #2196F3",
        boxShadow: "0 2px 8px rgba(0,0,0,.05)"
      }}
    >
      <span
        style={{
          fontWeight: "bold",
          color: "#2196F3"
        }}
      >
        💡 Insight {index + 1}
      </span>

      <div
        style={{
          marginTop: "8px",
          color: "#444",
          lineHeight: "1.8"
        }}
      >
        {tip}
      </div>
    </div>
  ))}
</div>
</div>
      </div>
    </>
  );
}

export default AIInsights;
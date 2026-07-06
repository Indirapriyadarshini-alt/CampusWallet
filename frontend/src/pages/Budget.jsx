import { useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/Budget.css";
function Budget() {

  const [amount, setAmount] = useState("");

  const [month, setMonth] = useState(
    new Date().toLocaleString("default", {
      month: "long"
    })
  );

  const [year, setYear] = useState(
    new Date().getFullYear()
  );

  const saveBudget = async () => {

    const userId = localStorage.getItem("userId");

    if (!amount) {
      alert("Please enter your budget.");
      return;
    }

    try {

      const response = await fetch(
        "http://localhost:5000/budget",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            user_id: userId,
            amount,
            month,
            year
          })
        }
      );

      const data = await response.json();

      alert(data.message);

      setAmount("");

    } catch (error) {

      alert("Failed to save budget.");

    }

  };

  return (
    <>
      <Sidebar />

      <div className="dashboard">
      <div className="budget-card">

        <h1>🎯 Monthly Budget</h1>

        <input
          type="number"
          placeholder="Enter Budget Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          value={month}
          readOnly
        />

        <br /><br />

        <input
          type="number"
          value={year}
          readOnly
        />

        <br /><br />

        <button onClick={saveBudget}>
          Save Budget
        </button>
       </div>
      </div>

    </>
  );
}

export default Budget;
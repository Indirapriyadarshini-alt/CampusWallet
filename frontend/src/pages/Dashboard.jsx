import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import "../styles/Dashboard.css";

function Dashboard() {
  const userName = localStorage.getItem("userName") || "Student";

  const [dashboard, setDashboard] = useState({
    totalExpenses: 0,
    budget: 0,
    remaining: 0,
    budgetUsed: 0
  });

  const [expenses, setExpenses] = useState([]);

  const [wallet, setWallet] = useState({
    available_balance: 0,
    savings_balance: 0
  });

  const [showPopup, setShowPopup] = useState(false);
  const [saveAmount, setSaveAmount] = useState("");
  const [topCategory, setTopCategory] = useState(null);

  const [goal, setGoal] = useState({
    goal_amount: 0
  });

  useEffect(() => {
    const fetchDashboard = async () => {
      const userId = localStorage.getItem("userId");

      try {
        const response = await fetch(
          `http://localhost:5000/dashboard/${userId}`
        );

        const data = await response.json();
        setDashboard(data);

        const expenseResponse = await fetch(
          `http://localhost:5000/expenses/${userId}`
        );

        const expenseData = await expenseResponse.json();
        setExpenses(expenseData.slice(0, 5));

        const walletResponse = await fetch(
          `http://localhost:5000/wallet/${userId}`
        );

        const walletData = await walletResponse.json();
        setWallet(walletData);

        const reportResponse = await fetch(
          `http://localhost:5000/reports/${userId}`
        );

        const reportData = await reportResponse.json();

        if (reportData.chart.length > 0) {
          setTopCategory(reportData.chart[0]);
        }

        // Fetch Savings Goal
        const goalResponse = await fetch(
          `http://localhost:5000/goal/${userId}`
        );

        const goalData = await goalResponse.json();
        setGoal(goalData);

      } catch (error) {
        console.log(error);
      }
    };

    fetchDashboard();
  }, []);

  const transferToSavings = async () => {

    if (!saveAmount || Number(saveAmount) <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    const userId = localStorage.getItem("userId");

    const response = await fetch(
      "http://localhost:5000/wallet/save",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userId,
          amount: Number(saveAmount)
        })
      }
    );

    const data = await response.json();

    if (data.success) {

      const walletResponse = await fetch(
        `http://localhost:5000/wallet/${userId}`
      );

      const walletData = await walletResponse.json();

      setWallet(walletData);
      setSaveAmount("");
      setShowPopup(false);

    } else {

      alert(data.message);

    }

  };

  // Savings Progress
  const progress =
    Number(goal.goal_amount) > 0
      ? (Number(wallet.savings_balance) / Number(goal.goal_amount)) * 100
      : 0;

  return (
    <>
      <Sidebar />

      <div className="dashboard">

        {/* HEADER */}
        <div className="dashboard-header">
          <div>
            <h1 style={{ marginBottom: "5px" }}>
              👋 Welcome back, {userName}
            </h1>

            <p style={{ color: "#666", fontSize: "17px" }}>
              Here's your financial overview today.
            </p>
          </div>

          <div className="user-box">
            👤 {userName}
          </div>
        </div>

        {/* TOP CARDS */}
        <div className="cards">

          <div className="card">
            <h3>💳 Available Balance</h3>
            <h2>₹{wallet.available_balance}</h2>
          </div>

          <div className="card">
            <h3>🏦 Savings Vault</h3>

            <h2>₹{wallet.savings_balance}</h2>

            <button
              onClick={() => setShowPopup(true)}
              style={{
                marginTop: "15px",
                background: "#4CAF50",
                color: "#fff",
                border: "none",
                padding: "10px",
                borderRadius: "8px",
                cursor: "pointer",
                width: "100%"
              }}
            >
              💰 Add to Savings
            </button>
          </div>

          <div className="card">
            <h3>💰 Remaining</h3>
            <h2>₹{dashboard.remaining}</h2>
          </div>

          <div className="card">
            <h3>📊 Budget Used</h3>
            <h2>{dashboard.budgetUsed}%</h2>
          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="dashboard-bottom">

          {/* LEFT */}
          <div className="panel">

            <h2>📈 Monthly Budget Progress</h2>

            <p style={{ color: "#666", marginBottom: "15px" }}>
              ₹{dashboard.totalExpenses} spent of ₹{dashboard.budget}
            </p>

            <div
              style={{
                width: "100%",
                height: "14px",
                background: "#ececec",
                borderRadius: "20px",
                overflow: "hidden"
              }}
            >
              <div
                style={{
                                 width: `${dashboard.budgetUsed}%`,
                height: "100%",
                background:
                  dashboard.budgetUsed > 80
                    ? "#ff5252"
                    : dashboard.budgetUsed > 60
                    ? "#ff9800"
                    : "#4CAF50",
                transition: "0.8s"
              }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "12px",
              color: "#666"
            }}
          >
            <span>Budget Used: {dashboard.budgetUsed}%</span>
            <span>Remaining ₹{dashboard.remaining}</span>
          </div>

        </div>

        {/* RIGHT */}
        <div className="panel">

          <h2>🔥 Top Spending Category</h2>

          {topCategory ? (
            <>
              <h3 style={{ marginTop: "20px" }}>
                {topCategory.category}
              </h3>

              <h1
                style={{
                  color: "#2196F3",
                  marginTop: "10px"
                }}
              >
                ₹{topCategory.total}
              </h1>

              <p
                style={{
                  color: "#777",
                  marginTop: "15px"
                }}
              >
                Your highest spending category this month.
              </p>
            </>
          ) : (
            <p>No expense data available.</p>
          )}

        </div>

      </div>

      {/* SECOND ROW */}

      <div className="dashboard-bottom">

        {/* Savings Goal */}

        <div className="panel">

          <h2>🎯 Savings Goal</h2>

          <h3 style={{ marginTop: "20px" }}>
            Goal
          </h3>

          <h1 style={{ color: "#4CAF50" }}>
            ₹{goal.goal_amount}
          </h1>

          <h3 style={{ marginTop: "20px" }}>
            Saved
          </h3>

          <h1 style={{ color: "#2196F3" }}>
            ₹{wallet.savings_balance}
          </h1>

          <p
            style={{
              marginTop: "20px",
              fontWeight: "600"
            }}
          >
            Progress
          </p>

          <div
            style={{
              width: "100%",
              height: "18px",
              background: "#ececec",
              borderRadius: "20px",
              overflow: "hidden",
              marginTop: "10px"
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: "#4CAF50",
                transition: "0.8s"
              }}
            />
          </div>

          <p
            style={{
              marginTop: "10px",
              color: "#666"
            }}
          >
            {progress.toFixed(1)}% Completed
          </p>

          <p
            style={{
              marginTop: "20px",
              color: "#666"
            }}
          >
            Keep saving to achieve your goal!
          </p>

        </div>

        {/* Recent Transactions */}

        <div className="panel">

          <h2>🕒 Recent Transactions</h2>

          {expenses.length === 0 ? (
            <p>No transactions found.</p>
          ) : (
            expenses.map((expense) => (
              <div
                key={expense.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 0",
                  borderBottom: "1px solid #eee"
                }}
              >
                <div>
                  <div style={{ fontWeight: "600" }}>
                    {expense.title}
                  </div>

                  <div
                    style={{
                      fontSize: "13px",
                      color: "#777"
                    }}
                  >
                    {expense.category}
                  </div>
                </div>

                <div
                  style={{
                    color: "#2196F3",
                    fontWeight: "bold"
                  }}
                >
                  ₹{expense.amount}
                </div>

              </div>
            ))
          )}

        </div>

      </div>

    </div>

    {showPopup && (
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,.4)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 9999
        }}
      >
        <div
          style={{
            width: "350px",
            background: "#fff",
            borderRadius: "15px",
            padding: "25px",
            boxShadow: "0 10px 30px rgba(0,0,0,.2)"
          }}
        >
          <h2>💰 Add to Savings</h2>

          <p
            style={{
              color: "#666",
              marginBottom: "15px"
            }}
          >
            Enter the amount you want to save.
          </p>

          <input
            type="number"
            placeholder="Enter Amount"
            value={saveAmount}
            onChange={(e) => setSaveAmount(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              marginBottom: "20px"
            }}
          />

          <div
            style={{
              display: "flex",
              gap: "10px"
            }}
          >
            <button
              onClick={() => setShowPopup(false)}
              style={{
                flex: 1,
                padding: "10px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Cancel
            </button>

            <button
              onClick={transferToSavings}
              style={{
                flex: 1,
                background: "#4CAF50",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Transfer
            </button>
          </div>

        </div>
      </div>
    )}

    </>
  );
}

export default Dashboard;
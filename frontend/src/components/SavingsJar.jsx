import "../styles/SavingsJar.css";
function SavingsJar({ saved, goal }) {
  const progress = goal > 0 ? Math.min((saved / goal) * 100, 100) : 0;

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "20px"
      }}
    >
   <div
  className="piggy"
>
  <div className="piggy-ear"></div>
  <div className="piggy-eye"></div>
  <div className="piggy-leg left"></div>
  <div className="piggy-leg right"></div>
  <div className="piggy-tail"></div>

  <div
    className="piggy-fill"
    style={{
      height: `${progress}%`
    }}
  >
    {Array.from({ length: 45 }).map((_, i) => (
      <div className="coin" key={i}></div>
    ))}
  </div>
</div>

      <h2
        style={{
          color: "#4CAF50",
          marginTop: "15px"
        }}
      >
        ₹{saved}
      </h2>

      <p style={{ color: "#666" }}>
        Goal ₹{goal}
      </p>

      <p
        style={{
          fontWeight: "bold",
          color: "#2196F3"
        }}
      >
        {progress.toFixed(1)}% Saved
      </p>
    </div>
  );
}

export default SavingsJar;
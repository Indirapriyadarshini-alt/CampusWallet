import { useState, useEffect } from "react";
import AddExpenseModal from "../components/AddExpenseModal";
import Sidebar from "../components/Sidebar";
import "../styles/Expenses.css";

function Expenses() {

  const [showModal, setShowModal] = useState(false);
  const [expenses, setExpenses] = useState([]);
  const [selectedExpense, setSelectedExpense] = useState(null);

  const fetchExpenses = async () => {

    const userId = localStorage.getItem("userId");

    try {

      const response = await fetch(
        `http://localhost:5000/expenses/${userId}`
      );

      const data = await response.json();

      setExpenses(data);

    } catch (error) {

      console.log(error);

    }

  };

    const deleteExpense = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this expense?"
  );

  if (!confirmDelete) return;

  try {

    const response = await fetch(
      `http://localhost:5000/expenses/${id}`,
      {
        method: "DELETE"
      }
    );

    const data = await response.json();

    alert(data.message);

    fetchExpenses();

  } catch (error) {

    alert("Failed to delete expense.");

  }

};

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <>
      <Sidebar />

      <div className="expenses-page">

        <div className="expense-header">

          <h1>💸 Expenses</h1>

          <button
            className="add-btn"
            onClick={() => {
              setSelectedExpense(null);
              setShowModal(true);
            }}
          >
            + Add Expense
          </button>

        </div>

        <div className="filters">

          <input
            type="text"
            placeholder="🔍 Search Expense..."
          />

          <select>
            <option>All Categories</option>
            <option>Food</option>
            <option>Transport</option>
            <option>Books</option>
            <option>Entertainment</option>
            <option>Shopping</option>
          </select>

          <select>
            <option>Payment Method</option>
            <option>Cash</option>
            <option>PhonePe</option>
            <option>Google Pay</option>
            <option>Paytm</option>
            <option>Debit Card</option>
          </select>

        </div>

        <table>

          <thead>

            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Payment</th>
              <th>Date</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {expenses.map((expense) => (

              <tr key={expense.id}>

                <td>{expense.title}</td>

                <td>₹{expense.amount}</td>

                <td>{expense.category}</td>

                <td>{expense.payment_method}</td>

                <td>{expense.expense_date}</td>

                <td>

                  <button
                    onClick={() => {
                      setSelectedExpense(expense);
                      setShowModal(true);
                    }}
                  >
                    ✏️
                  </button>

                  <button
                  onClick={() => deleteExpense(expense.id)}
                   >
                  🗑️
                    </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {showModal && (

        <AddExpenseModal
          onClose={() => {
            setShowModal(false);
            setSelectedExpense(null);
          }}
          refreshExpenses={fetchExpenses}
          selectedExpense={selectedExpense}
        />

      )}

    </>
  );
}

export default Expenses;
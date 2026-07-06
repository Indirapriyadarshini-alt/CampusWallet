import { useState, useEffect } from "react";
import "../styles/AddExpenseModal.css";

function AddExpenseModal({
  onClose,
  refreshExpenses,
  selectedExpense
}) {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("");
    const [expenseDate, setExpenseDate] = useState("");
    const [notes, setNotes] = useState("");
     useEffect(() => {

  if (selectedExpense) {

    setTitle(selectedExpense.title);
    setAmount(selectedExpense.amount);
    setCategory(selectedExpense.category);
    setPaymentMethod(selectedExpense.payment_method);
    setExpenseDate(
      selectedExpense.expense_date
        ? selectedExpense.expense_date.slice(0, 10)
        : ""
    );
    setNotes(selectedExpense.notes || "");

  }

}, [selectedExpense]);
    const saveExpense = async () => {

  const userId = localStorage.getItem("userId");

  if (!title || !amount || !category || !paymentMethod || !expenseDate) {
    alert("Please fill all required fields.");
    return;
  }

  try {

   const isEdit = selectedExpense !== null;

const response = await fetch(

  isEdit
    ? `http://localhost:5000/expenses/${selectedExpense.id}`
    : "http://localhost:5000/expenses",

  {
    method: isEdit ? "PUT" : "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      user_id: userId,
      title,
      amount,
      category,
      payment_method: paymentMethod,
      expense_date: expenseDate,
      notes
    })

  }

);

    const data = await response.json();

    alert(data.message);

    refreshExpenses();

    onClose();

  } catch (error) {

    alert("Failed to save expense.");

  }

};
  return (
    <div className="modal-overlay">

      <div className="modal">

        <h2>
  {selectedExpense ? "✏️ Edit Expense" : "💸 Add New Expense"}
</h2>

        <input
        type="text"
        placeholder="Expense Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        />

        <input
        type="number"
        placeholder="Amount (₹)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        />

        <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        >
        <option value="">Select Category</option>
        <option>🍔 Food & Drinks</option>
        <option>🚌 Transport</option>
        <option>📚 Education</option>
        <option>🎬 Entertainment</option>
        <option>🛍 Shopping</option>
        <option>🏠 Hostel / Rent</option>
        <option>💡 Bills & Recharge</option>
        <option>🏥 Medical</option>
        <option>✈ Travel</option>
        <option>📦 Others</option>
        </select>

        <select
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
        >
  <option value="">Select Payment Method</option>
  <option>💵 Cash</option>
  <option>📱 PhonePe</option>
  <option>🟢 Google Pay</option>
  <option>🔵 Paytm</option>
  <option>💳 Debit Card</option>
  <option>💳 Credit Card</option>
  <option>🏦 Bank Transfer</option>
</select>

        <input
        type="date"
        value={expenseDate}
        onChange={(e) => setExpenseDate(e.target.value)}
        />

        <textarea
        rows="3"
        placeholder="Notes (Optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        ></textarea>

        <div className="modal-buttons">

          <button onClick={onClose}>
            Cancel
          </button>

       <button onClick={saveExpense}>
  {selectedExpense ? "Update Expense" : "Save Expense"}
</button>
        </div>

      </div>

    </div>
  );
}

export default AddExpenseModal;
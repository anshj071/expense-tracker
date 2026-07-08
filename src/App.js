import React, { useState } from 'react';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [total, setTotal] = useState(0);

  function handleSubmit(e) {
    e.preventDefault();

    if (name === '' || amount === '') {
      alert('Please fill in name and amount');
      return;
    }

    const newExpense = { name, amount: Number(amount), category };
    setExpenses([...expenses, newExpense]);
    setTotal(total + Number(amount));
    setName('');
    setAmount('');
  }

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="card">
        <h2>Add Expense</h2>
        <form onSubmit={handleSubmit}>
          <label>Expense Name</label>
          <input
            type="text"
            placeholder="e.g. Lunch"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Amount (₹)</label>
          <input
            type="number"
            placeholder="e.g. 250"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Food</option>
            <option>Travel</option>
            <option>Bills</option>
            <option>Other</option>
          </select>

          <button type="submit">Add Expense</button>
        </form>
      </div>

      <div className="total">Total: ₹{total}</div>

      <ul className="expense-list">
        {expenses.map((expense, index) => (
          <li key={index}>
            {expense.name} — ₹{expense.amount} ({expense.category})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
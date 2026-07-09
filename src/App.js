import React, { useState, useEffect } from 'react';
import { auth, googleProvider } from './firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import './App.css';

const API = 'https://expense-tracker-backend-ekxi.onrender.com';

function App() {
  const [user, setUser] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (user) {
      fetch(`${API}/expenses?uid=${user.uid}`)
        .then(res => res.json())
        .then(data => {
          setExpenses(data);
          const sum = data.reduce((acc, e) => acc + e.amount, 0);
          setTotal(sum);
        });
    } else {
      setExpenses([]);
      setTotal(0);
    }
  }, [user]);

  function handleLogin() {
    signInWithPopup(auth, googleProvider);
  }

  function handleLogout() {
    signOut(auth);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (name === '' || amount === '') {
      alert('Please fill in name and amount');
      return;
    }

    const newExpense = { name, amount: Number(amount), category, uid: user.uid };

    fetch(`${API}/expenses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newExpense)
    })
      .then(res => res.json())
      .then(data => {
        setExpenses([...expenses, data]);
        setTotal(total + Number(amount));
        setName('');
        setAmount('');
      });
  }

  function handleDelete(id, amount) {
    fetch(`${API}/expenses/${id}`, { method: 'DELETE' })
      .then(() => {
        setExpenses(expenses.filter(e => e.id !== id));
        setTotal(total - amount);
      });
  }

  if (loading) return <div className="container"><p>Loading...</p></div>;

  if (!user) {
    return (
      <div className="container">
        <h1>Expense Tracker</h1>
        <div className="card">
          <h2>Sign in to continue</h2>
          <button onClick={handleLogin}>Sign in with Google</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Expense Tracker</h1>
        <div className="user-info">
          <span>{user.displayName}</span>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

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
        {expenses.map((expense) => (
          <li key={expense.id}>
            <span>{expense.name} — ₹{expense.amount} ({expense.category})</span>
            <button className="delete-btn" onClick={() => handleDelete(expense.id, expense.amount)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
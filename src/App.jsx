import { useState } from 'react';
import './App.css';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('Income');

  const income = transactions
    .filter(item => item.type === 'Income')
    .reduce((total, item) => total + item.amount, 0);

  const expense = transactions
    .filter(item => item.type === 'Expense')
    .reduce((total, item) => total + item.amount, 0);

  const balance = income - expense;

  const addTransaction = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert('Please enter valid details');
      return;
    }

    setTransactions([
      ...transactions,
      {
        id: Date.now(),
        title,
        amount: Number(amount),
        type
      }
    ]);

    setTitle('');
    setAmount('');
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(item => item.id !== id));
  };

  return (
    <div className="app">
      <header>
        <h1>💰 Income & Expense Tracker</h1>
        <p>Manage Your Money Smartly!</p>
      </header>

      <div className="dashboard">
        <div className="card balance">
          <h3>Total Balance</h3>
          <h2>₹{balance.toFixed(2)}</h2>
        </div>

        <div className="card income">
          <h3>Total Income</h3>
          <h2>₹{income.toFixed(2)}</h2>
        </div>

        <div className="card expense">
          <h3>Total Expense</h3>
          <h2>₹{expense.toFixed(2)}</h2>
        </div>
      </div>

      <div className="content">
        <div className="form-box">
          <h2>Add Transaction</h2>

          <form onSubmit={addTransaction}>
            <input
              type="text"
              placeholder="Enter Description"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="number"
              placeholder="Enter Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>

            <button type="submit">Add Transaction</button>
          </form>
        </div>

        <div className="history">
          <h2>Transaction History</h2>

          {transactions.length === 0 ? (
            <p className="empty">No Transactions Yet!</p>
          ) : (
            transactions.map(item => (
              <div className="transaction" key={item.id}>
                <div>
                  <h4>{item.title}</h4>
                  <small>{item.type}</small>
                </div>

                <strong className={item.type.toLowerCase()}>
                  {item.type === 'Income' ? '+' : '-'}₹{item.amount}
                </strong>

                <button
                  className="delete"
                  onClick={() => deleteTransaction(item.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;


import { useState, useEffect } from 'react';

function ExpenseTracker() {
  const [transactions, setTransactions] = useState(
    JSON.parse(localStorage.getItem('transactions')) || []
  );
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);


  const addTransaction = () => {
    if (!text || !amount) return;
    setTransactions([...transactions, { text, amount: +amount }]);
    setText('');
    setAmount('');
  };

  const income = transactions
    .filter(t => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income + expense;

  return (
  <div className="container mt-5 p-4 shadow rounded bg-white">
    <h2 className="mb-3">Expense Tracker</h2>

    <h4>Balance: ₹{balance}</h4>
    <p className="text-success mb-1">Income: ₹{income}</p>
    <p className="text-danger mb-3">Expense: ₹{Math.abs(expense)}</p>

    <input
      className="form-control mb-2"
      placeholder="Description"
      value={text}
      onChange={(e) => setText(e.target.value)}
    />

    <input
      className="form-control mb-3"
      placeholder="Amount (+income / -expense)"
      type="number"
      value={amount}
      onChange={(e) => setAmount(e.target.value)}
    />

    <button className="btn btn-primary w-100 mb-3" onClick={addTransaction}>
      Add Transaction
    </button>

    <ul className="list-group">
      {transactions.map((t, i) => (
        <li
          key={i}
          className="list-group-item d-flex justify-content-between align-items-center"
        >
          <span>
            {t.text} — ₹{t.amount}
          </span>

          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() =>
              setTransactions(transactions.filter((_, idx) => idx !== i))
            }
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  </div>
);


}

export default ExpenseTracker;

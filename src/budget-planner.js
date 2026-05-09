import React, { useState } from "react";

function BudgetPlanner() {
  const [income, setIncome] = useState(5000);
  const [expenses, setExpenses] = useState([]);
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  const addExpense = () => {
    if (category && amount > 0) {
      const newExpense = { category, amount: parseFloat(amount) };
      setExpenses([...expenses, newExpense]);
      setCategory("");
      setAmount("");
    }
  };

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const balance = income - totalExpenses;

  const generateInsights = () => {
    return expenses.map((exp, index) => {
      if (exp.amount > income * 0.3) {
        return (
          <li key={index}>
            High spending on {exp.category}! ({exp.amount})
          </li>
        );
      }
      return null;
    });
  };

  return (
    <div className="planner">
      <div className="input-section">
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={addExpense}>Add Expense</button>
      </div>

      <div className="summary">
        <h2>Summary</h2>
        <p>Total Income: ₹{income}</p>
        <p>Total Expenses: ₹{totalExpenses}</p>
        <p>Balance: ₹{balance}</p>
      </div>

      <div className="insights">
        <h2>Spending Insights</h2>
        <ul>{generateInsights()}</ul>
      </div>

      <div className="history">
        <h2>Expense History</h2>
        <ul>
          {expenses.map((exp, index) => (
            <li key={index}>
              {exp.category}: ₹{exp.amount}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default BudgetPlanner;

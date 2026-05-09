let income = 5000; // Example fixed income
let expenses = [];
let totalExpenses = 0;

function addExpense() {
  const category = document.getElementById("category").value;
  const amount = parseFloat(document.getElementById("amount").value);

  if (category && amount > 0) {
    expenses.push({ category, amount });
    totalExpenses += amount;
    updateSummary();
    updateHistory();
    generateInsights();
  }
}

function updateSummary() {
  document.getElementById("income").textContent = income;
  document.getElementById("expenses").textContent = totalExpenses;
  document.getElementById("balance").textContent = income - totalExpenses;
}

function updateHistory() {
  const list = document.getElementById("expenseList");
  list.innerHTML = "";
  expenses.forEach(exp => {
    const li = document.createElement("li");
    li.textContent = `${exp.category}: ₹${exp.amount}`;
    list.appendChild(li);
  });
}

function generateInsights() {
  const list = document.getElementById("insightList");
  list.innerHTML = "";

  expenses.forEach(exp => {
    if (exp.amount > income * 0.3) {
      const li = document.createElement("li");
      li.textContent = `High spending on ${exp.category}!`;
      list.appendChild(li);
    }
  });
}

const form = document.getElementById('expense-form');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const dateInput = document.getElementById('date');
const expenseList = document.getElementById('expense-list');
const totalDisplay = document.getElementById('total');

let expenses = [];

function updateTotal() {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  totalDisplay.textContent = total.toFixed(2);
}

function renderExpenses() {
  expenseList.innerHTML = '';
  expenses.forEach((exp, index) => {
    const li = document.createElement('li');
    li.innerHTML = `${exp.date} - ${exp.description}: $${exp.amount.toFixed(2)}
      <button onclick="deleteExpense(${index})">Delete</button>`;
    expenseList.appendChild(li);
  });
  updateTotal();
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  renderExpenses();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const expense = {
    description: descriptionInput.value,
    amount: parseFloat(amountInput.value),
    date: dateInput.value
  };
  expenses.push(expense);
  renderExpenses();
  form.reset();
});

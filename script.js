javascript
let totalBudget = 0;
let totalSpent = 0;
let expenses = [];

// Handle setting the budget
document.getElementById('budgetForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const input = document.getElementById('budgetInput');
    totalBudget = Number(input.value);
    input.value = '';
    updateDashboard();
});

// Handle adding a new expense
document.getElementById('expenseForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const nameInput = document.getElementById('expenseName');
    const amountInput = document.getElementById('expenseAmount');

    const name = nameInput.value;
    const amount = Number(amountInput.value);

    // Save expense to array and update total spent
    expenses.push({ name: name, amount: amount });
    totalSpent += amount;

    // Clear inputs and refresh screen
    nameInput.value = '';
    amountInput.value = '';
    updateDashboard();
});

// Update numbers and expense list on the page
function updateDashboard() {
    const remaining = totalBudget - totalSpent;

    document.getElementById('budgetDisplay').textContent = `KES ${totalBudget.toLocaleString()}`;
    document.getElementById('spentDisplay').textContent = `KES ${totalSpent.toLocaleString()}`;
    
    const balanceEl = document.getElementById('balanceDisplay');
    balanceEl.textContent = `KES ${remaining.toLocaleString()}`;

    // Turn remaining balance red if over budget
    if (remaining < 0) {
        balanceEl.style.color = '#e11d48';
    } else {
        balanceEl.style.color = '#16a34a';
    }

    // Render expense history list
    const list = document.getElementById('expenseList');
    list.innerHTML = '';

    if (expenses.length === 0) {
        list.innerHTML = '<li class="empty-msg">No expenses recorded yet.</li>';
    } else {
        expenses.forEach(function(item) {
            const li = document.createElement('li');
            li.innerHTML = `<span>${item.name}</span><span class="expense-cost">- KES ${item.amount.toLocaleString()}</span>`;
            list.appendChild(li);
        });
    }
}

// Reset everything back to zero
function resetAll() {
    totalBudget = 0;
    totalSpent = 0;
    expenses = [];
    updateDashboard();
}
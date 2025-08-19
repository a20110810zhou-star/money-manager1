let balance = 0;
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const balanceEl = document.getElementById("balance");
const listEl = document.getElementById("transactions");
const form = document.getElementById("transaction-form");

// Render transactions
function renderTransactions() {
  listEl.innerHTML = "";
  balance = 0;

  transactions.forEach((t, index) => {
    const li = document.createElement("li");
    li.classList.add(t.type);
    li.textContent = `${t.desc}: ${t.type === "income" ? "+" : "-"}$${t.amount}`;

    // delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.style.marginLeft = "10px";
    delBtn.onclick = () => {
      transactions.splice(index, 1);
      saveData();
    };

    li.appendChild(delBtn);
    listEl.appendChild(li);

    balance += t.type === "income" ? t.amount : -t.amount;
  });

  balanceEl.textContent = balance.toFixed(2);
}

// Save to localStorage
function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
  renderTransactions();
}

// Handle form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const desc = document.getElementById("desc").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const type = document.getElementById("type").value;

  transactions.push({ desc, amount, type });
  saveData();
  form.reset();
});

// Initial render
renderTransactions();

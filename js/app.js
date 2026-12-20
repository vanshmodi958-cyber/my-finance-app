// =====================================================
// app.js - Home page ka POORA JavaScript (ek hi file me)
// Isme hai: fake data, save/load, tabs, categories,
// expenses, aur app start karne wala code.
// Owner: me (home page)
// =====================================================


// =====================================================
// FAKE DATA (SIRF TESTING KE LIYE)
// Jab Vansh ka login ready ho jayega, FAKE_USER real
// user se replace hoga. FAKE_EXPENSES sirf pehli baar
// dikhte hain, jab tak tum apna koi expense save nahi karte.
// =====================================================
const FAKE_USER = {
  name: "Test User",
  email: "test@example.com"
};

const FAKE_EXPENSES = [
  { id: 1, amount: 250,  category: "Food",  note: "Lunch",       date: "2026-12-19" },
  { id: 2, amount: 1200, category: "Bills", note: "Electricity", date: "2026-12-18" }
];
// =====================================================
// FAKE DATA KHATAM
// =====================================================


// ---------- SETTINGS ----------
// Pehli baar app khulne pe ye categories milti hain
const DEFAULT_CATEGORIES = ["Food", "Travel", "Shopping", "Bills", "Other"];

// Browser storage me data in naamon se save hota hai
const CATEGORIES_KEY = "finance_app_categories";
const EXPENSES_KEY = "finance_app_expenses";


// ---------- SAVE / LOAD (browser me) ----------

// Browser se saved list nikalo. Kuch saved nahi hai to fallback do.
function loadList(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Load nahi hua (" + key + "):", error);
  }
  return [...fallback];
}

// List ko browser me save karo
function saveList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (error) {
    console.error("Save nahi hua (" + key + "):", error);
  }
}


// ---------- DATA (yahan rehta hai) ----------

// Categories: sirf text wale naam rakho
let categories = loadList(CATEGORIES_KEY, DEFAULT_CATEGORIES).filter(function (c) {
  return typeof c === "string" && c.trim() !== "";
});
if (categories.length === 0) {
  categories = [...DEFAULT_CATEGORIES];
}

// Expenses: sirf sahi wale rakho (amount number hona chahiye)
let expenses = loadList(EXPENSES_KEY, FAKE_EXPENSES).filter(function (e) {
  return e && typeof e.amount === "number" && typeof e.date === "string";
});
if (expenses.length === 0) {
  expenses = [...FAKE_EXPENSES];
}


// ---------- HELPERS ----------

// Aaj ki date "YYYY-MM-DD" format me
function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

// Number ko achhe format me: 1200 -> "1,200"
function formatMoney(number) {
  return Number(number).toLocaleString("en-IN");
}

// Check karo ki home.html me saari zaroori cheezein hain.
// Agar kuch missing hai (matlab home.html purani hai), to batao.
function checkPage() {
  const requiredIds = [
    "tab-home", "tab-add", "tab-categories",
    "welcome-message", "total-spent", "expense-list", "empty-msg",
    "expense-form", "expense-amount", "expense-category",
    "expense-note", "expense-date",
    "new-category", "add-category-btn", "category-msg", "category-list"
  ];

  const missing = requiredIds.filter(function (id) {
    return !document.getElementById(id);
  });

  if (missing.length > 0) {
    console.error("home.html me ye cheezein missing hain:", missing);
    alert("home.html purani hai. Naya home.html paste karo.\nMissing: " + missing.join(", "));
    return false;
  }
  return true;
}


// ---------- TABS ----------

// Ek tab dikhao aur baaki chhupa do
function showTab(tabId) {
  document.querySelectorAll(".tab-panel").forEach(function (panel) {
    panel.classList.remove("active");
  });
  document.getElementById(tabId).classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });
}

// Tab bar ke buttons pe click lagao
function setupTabs() {
  document.querySelectorAll(".nav-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      showTab(btn.dataset.tab);
    });
  });
}


// ---------- WELCOME MESSAGE ----------

function showWelcome() {
  document.getElementById("welcome-message").textContent = "Hi, " + FAKE_USER.name + "!";
}


// =====================================================
// CATEGORIES
// =====================================================

// Add Expense ke dropdown me saari categories bharo
function renderCategoryOptions() {
  const select = document.getElementById("expense-category");
  select.innerHTML = "";

  categories.forEach(function (name) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    select.appendChild(option);
  });
}

// Categories tab me judi hui categories ki list dikhao
function renderCategoryList() {
  const list = document.getElementById("category-list");
  list.innerHTML = "";

  categories.forEach(function (name) {
    const item = document.createElement("li");
    item.className = "category-item";

    const nameEl = document.createElement("span");
    nameEl.className = "category-name";
    nameEl.textContent = name;

    // Delete button (✕)
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "✕";
    deleteBtn.setAttribute("aria-label", "Delete " + name);
    deleteBtn.addEventListener("click", function () {
      handleDeleteCategory(name);
    });

    item.appendChild(nameEl);
    item.appendChild(deleteBtn);
    list.appendChild(item);
  });
}

// Category ke neeche chhota message dikhao (type: "ok" ya "error")
function showCategoryMessage(text, type) {
  const msg = document.getElementById("category-msg");
  msg.textContent = text;
  msg.className = "category-msg " + (type === "ok" ? "msg-ok" : "msg-error");
  msg.hidden = false;
}

// Nayi category jodo
function handleAddCategory() {
  const input = document.getElementById("new-category");
  let name = input.value.trim();

  if (name === "") {
    showCategoryMessage("Category ka naam likho.", "error");
    return;
  }

  // Pehla letter bada kar do: "gym" -> "Gym"
  name = name.charAt(0).toUpperCase() + name.slice(1);

  // Pehle se hai? (chhota/bada letter ignore karke check)
  const existing = categories.find(function (c) {
    return c.toLowerCase() === name.toLowerCase();
  });

  if (existing) {
    showCategoryMessage('"' + existing + '" pehle se hai.', "error");
    return;
  }

  categories.push(name);
  saveList(CATEGORIES_KEY, categories);
  renderCategoryList();
  renderCategoryOptions();
  input.value = "";
  showCategoryMessage('"' + name + '" jud gayi.', "ok");
}

// Category delete karo
function handleDeleteCategory(name) {
  if (categories.length <= 1) {
    showCategoryMessage("Kam se kam ek category rehni chahiye.", "error");
    return;
  }

  const sure = confirm('"' + name + '" delete karein? Purane expenses me ye naam dikhta rahega.');
  if (!sure) return;

  categories = categories.filter(function (c) {
    return c !== name;
  });
  saveList(CATEGORIES_KEY, categories);
  renderCategoryList();
  renderCategoryOptions();
  showCategoryMessage('"' + name + '" delete ho gayi.', "ok");
}

function setupCategories() {
  renderCategoryOptions();
  renderCategoryList();

  document.getElementById("add-category-btn").addEventListener("click", handleAddCategory);

  // Enter dabane pe bhi category judni chahiye
  document.getElementById("new-category").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAddCategory();
    }
  });
}


// =====================================================
// EXPENSES
// =====================================================

// Home tab me expenses ki list aur total dikhao
function renderExpenses() {
  const list = document.getElementById("expense-list");
  const emptyMsg = document.getElementById("empty-msg");
  const totalEl = document.getElementById("total-spent");

  list.innerHTML = "";

  // Naye expenses sabse upar (date ke hisaab se, phir id se)
  const sorted = [...expenses].sort(function (a, b) {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return b.id - a.id;
  });

  // Sirf latest 10 dikhao
  sorted.slice(0, 10).forEach(function (expense) {
    const item = document.createElement("li");
    item.className = "expense-item";

    const info = document.createElement("div");
    info.className = "expense-info";

    const category = document.createElement("p");
    category.className = "expense-category";
    category.textContent = expense.category;

    const note = document.createElement("p");
    note.className = "expense-note";
    note.textContent = (expense.note ? expense.note + " • " : "") + expense.date;

    info.appendChild(category);
    info.appendChild(note);

    const amount = document.createElement("p");
    amount.className = "expense-amount";
    amount.textContent = "₹" + formatMoney(expense.amount);

    item.appendChild(info);
    item.appendChild(amount);
    list.appendChild(item);
  });

  emptyMsg.hidden = expenses.length > 0;

  // Total nikalo
  let total = 0;
  expenses.forEach(function (expense) {
    total += expense.amount;
  });
  totalEl.textContent = formatMoney(total);
}

// Add Expense form submit hone pe ye chalega
function handleAddExpense(event) {
  event.preventDefault(); // page reload hone se roko

  const amount = parseFloat(document.getElementById("expense-amount").value);
  const category = document.getElementById("expense-category").value;
  const note = document.getElementById("expense-note").value.trim();
  const date = document.getElementById("expense-date").value;

  if (!amount || amount <= 0) {
    alert("Sahi amount daalo.");
    return;
  }

  if (!category) {
    alert("Pehle ek category chuno.");
    return;
  }

  expenses.push({
    id: Date.now(), // unique id
    amount: amount,
    category: category,
    note: note,
    date: date
  });
  saveList(EXPENSES_KEY, expenses);

  // Form saaf karo, date dobara aaj ki karo
  document.getElementById("expense-form").reset();
  document.getElementById("expense-date").value = getTodayDate();

  // List update karo aur Home tab pe jao
  renderExpenses();
  showTab("tab-home");
}

function setupExpenseForm() {
  document.getElementById("expense-date").value = getTodayDate();
  document.getElementById("expense-form").addEventListener("submit", handleAddExpense);
}


// =====================================================
// START
// Page poora load hone ke baad sab kuch shuru karo
// =====================================================
function startApp() {
  if (!checkPage()) return; // home.html sahi nahi hai to ruk jao

  setupTabs();
  setupCategories();
  setupExpenseForm();
  showWelcome();
  renderExpenses();
}

document.addEventListener("DOMContentLoaded", startApp);
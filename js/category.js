// =====================================================
// categories.js - Categories ka poora code
// Isme hai: categories ki list, browser me save/load,
// nayi category jodna, category delete karna.
// Ye file app.js ke baad load hoti hai.
// Owner: me (home page)
// =====================================================


// ---------- DEFAULT CATEGORIES ----------
// Pehli baar app khulne pe ye categories milti hain.
const DEFAULT_CATEGORIES = ["Food", "Travel", "Shopping", "Bills", "Other"];

// Browser storage me categories is naam se save hoti hain
const CATEGORIES_STORAGE_KEY = "finance_app_categories";


// ---------- SAVE / LOAD (browser me) ----------

// Browser se saved categories nikalo. Kuch saved nahi hai to default do.
function loadCategories() {
  try {
    const saved = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Check karo ki sahi list hai aur sab naam text hain
      if (Array.isArray(parsed) && parsed.length > 0 &&
          parsed.every(function (item) { return typeof item === "string"; })) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Categories load nahi hui:", error);
  }
  return [...DEFAULT_CATEGORIES];
}

// Categories ko browser me save karo
function saveCategories() {
  try {
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
  } catch (error) {
    console.error("Categories save nahi hui:", error);
  }
}

// Categories ki list yahan rehti hai
let categories = loadCategories();


// ---------- SCREEN PE DIKHANA ----------

// Add Expense ke dropdown me saari categories bharo.
// selectedName wali category select hogi.
function renderCategoryOptions(selectedName) {
  const select = document.getElementById("expense-category");
  select.innerHTML = ""; // purane options hatao

  categories.forEach(function (name) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    select.appendChild(option);
  });

  if (selectedName) {
    select.value = selectedName;
  }
}

// Categories tab me judi hui categories ki list dikhao
function renderCategoryList() {
  const list = document.getElementById("category-list");
  list.innerHTML = ""; // purani list saaf karo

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


// ---------- NAYI CATEGORY JODNA ----------

function handleAddCategory() {
  const input = document.getElementById("new-category");
  let name = input.value.trim();

  // Khali naam nahi chalega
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

  // Nayi category jodo, SAVE karo, aur dono jagah screen update karo
  categories.push(name);
  saveCategories();
  renderCategoryList();
  renderCategoryOptions();
  input.value = "";
  showCategoryMessage('"' + name + '" jud gayi.', "ok");
}


// ---------- CATEGORY DELETE KARNA ----------

function handleDeleteCategory(name) {
  // Kam se kam ek category honi chahiye
  if (categories.length <= 1) {
    showCategoryMessage("Kam se kam ek category rehni chahiye.", "error");
    return;
  }

  // Pooch lo ki pakka delete karna hai
  const sure = confirm('"' + name + '" delete karein? Purane expenses me ye naam dikhta rahega.');
  if (!sure) return;

  categories = categories.filter(function (c) {
    return c !== name;
  });
  saveCategories();
  renderCategoryList();
  renderCategoryOptions();
  showCategoryMessage('"' + name + '" delete ho gayi.', "ok");
}


// ---------- START ----------
// app.js ka startApp() isse chalata hai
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
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My Finance App</title>

  <link rel="stylesheet" href="../css/style.css" />

  <!-- Ab sirf EK JavaScript file hai -->
  <script src="../js/app.js" defer></script>
</head>
<body>

  <!-- NAVBAR: upar wali bar -->
  <header class="navbar">
    <h1 class="logo">My Finance App</h1>

    <!-- Settings button (abhi kuch nahi karta, baad me Logout isme aayega) -->
    <button id="settings-btn" class="icon-btn" aria-label="Settings">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="2"
           stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
      </svg>
    </button>
  </header>

  <!-- MAIN: yahan tabs ka content aata hai. Ek time pe sirf ek tab dikhta hai. -->
  <main class="container">

    <!-- ========== TAB 1: HOME ========== -->
    <section id="tab-home" class="tab-panel active">

      <div class="card welcome-card">
        <p class="greeting">Welcome back</p>
        <h2 id="welcome-message">Welcome!</h2>
        <p class="subtext">Apna paisa track karo, simple aur clear.</p>
      </div>

      <div class="card summary-card">
        <p class="subtext">Total spent</p>
        <p class="total-amount">&#8377;<span id="total-spent">0</span></p>
      </div>

      <h3 class="section-title">Recent expenses</h3>
      <ul id="expense-list" class="expense-list"></ul>
      <p id="empty-msg" class="subtext" hidden>Abhi koi expense nahi hai.</p>

    </section>

    <!-- ========== TAB 2: ADD EXPENSE ========== -->
    <section id="tab-add" class="tab-panel">
      <div class="card">
        <h2 class="form-title">Add Expense</h2>

        <form id="expense-form">

          <label for="expense-amount">Amount (&#8377;)</label>
          <input type="number" id="expense-amount" placeholder="e.g. 250"
                 min="1" step="0.01" required />

          <label for="expense-category">Category</label>
          <!-- Options JavaScript se bharte hain -->
          <select id="expense-category" required></select>
          <p class="hint">Nayi category chahiye? Neeche <strong>Categories</strong> tab me jodo.</p>

          <label for="expense-note">Note
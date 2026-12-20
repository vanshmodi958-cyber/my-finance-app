// Helpers the home page can use
async function getCurrentUser() {
  const { data } = await supabaseClient.auth.getUser();
  return data.user || null;
}

async function requireLogin() {
  const user = await getCurrentUser();
  if (!user) window.location.href = "login.html";
  return user;
}

async function logout() {
  await supabaseClient.auth.signOut();
  window.location.href = "login.html";
}

// Login page logic (only runs if the form exists)
const form = document.getElementById("auth-form");

if (form) {
  const titleEl = document.getElementById("form-title");
  const subtitleEl = document.getElementById("form-subtitle");
  const submitBtn = document.getElementById("submit-btn");
  const messageEl = document.getElementById("message");
  const switchText = document.getElementById("switch-text");
  const switchLink = document.getElementById("switch-link");

  let isSignup = false;

  function showMessage(text, type) {
    messageEl.textContent = text;
    messageEl.className = "message " + type;
  }

  switchLink.addEventListener("click", (e) => {
    e.preventDefault();
    isSignup = !isSignup;
    titleEl.textContent = isSignup ? "Create account" : "Welcome back";
    subtitleEl.textContent = isSignup ? "Sign up to get started" : "Log in to continue";
    submitBtn.textContent = isSignup ? "Sign up" : "Log in";
    switchText.textContent = isSignup ? "Already have an account?" : "New here?";
    switchLink.textContent = isSignup ? "Log in" : "Create an account";
    showMessage("", "");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    submitBtn.disabled = true;
    showMessage("Please wait...", "");

    if (isSignup) {
      const { data, error } = await supabaseClient.auth.signUp({ email, password });
      if (error) {
        showMessage(error.message, "error");
      } else if (data.session) {
        window.location.href = "home.html";
      } else {
        showMessage("Account created! Check your email to confirm, then log in.", "success");
      }
    } else {
      const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) {
        showMessage(error.message, "error");
      } else {
        window.location.href = "home.html";
      }
    }

    submitBtn.disabled = false;
  });

  getCurrentUser().then((user) => {
    if (user) window.location.href = "home.html";
  });
}
// Settings page logic. Uses supabaseClient (supabase.js) and
// requireLogin() / logout() (auth.js).

const emailInput = document.getElementById("email");
const nameInput = document.getElementById("display-name");
const currencySelect = document.getElementById("currency");
const profileForm = document.getElementById("profile-form");
const passwordForm = document.getElementById("password-form");
const logoutBtn = document.getElementById("logout-btn");

// Shows a message under a form. type is "error" or "success".
function setNote(id, text, type) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = "note " + (type || "");
}

// 1. When the page opens: make sure someone is logged in, then fill the form.
async function loadSettings() {
  const user = await requireLogin();
  if (!user) return;

  emailInput.value = user.email;
  nameInput.value = (user.user_metadata && user.user_metadata.display_name) || "";
  currencySelect.value = (user.user_metadata && user.user_metadata.currency) || "INR";
}

// 2. Save name + currency (stored on the user's account in Supabase).
profileForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  setNote("profile-note", "Saving...", "");

  const { error } = await supabaseClient.auth.updateUser({
    data: {
      display_name: nameInput.value.trim(),
      currency: currencySelect.value,
    },
  });

  if (error) setNote("profile-note", error.message, "error");
  else setNote("profile-note", "Profile saved!", "success");
});

// 3. Change password.
passwordForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const newPass = document.getElementById("new-password").value;
  const confirmPass = document.getElementById("confirm-password").value;

  if (newPass !== confirmPass) {
    setNote("password-note", "Passwords do not match.", "error");
    return;
  }

  setNote("password-note", "Updating...", "");
  const { error } = await supabaseClient.auth.updateUser({ password: newPass });

  if (error) {
    setNote("password-note", error.message, "error");
  } else {
    setNote("password-note", "Password updated!", "success");
    passwordForm.reset();
  }
});

// 4. Log out.
logoutBtn.addEventListener("click", logout);
// 5. Theme picker
const themeSelect = document.getElementById("theme");
themeSelect.value = getSavedTheme();
themeSelect.addEventListener("change", () => saveTheme(themeSelect.value));
loadSettings();
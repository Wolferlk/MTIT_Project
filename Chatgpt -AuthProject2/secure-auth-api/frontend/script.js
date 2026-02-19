const API_URL = "http://localhost:5000/api/v1/auth";

const message = document.getElementById("message");

function showMessage(text, type) {
  message.textContent = text;
  message.className = "message " + type;

  // Auto hide after 3 seconds
  setTimeout(() => {
    message.textContent = "";
    message.className = "message";
  }, 3000);
}

async function register() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  try {
    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (res.ok) {
      showMessage("Registration successful ✅", "success");

      // Clear fields
      document.getElementById("regName").value = "";
      document.getElementById("regEmail").value = "";
      document.getElementById("regPassword").value = "";
    } else {
      showMessage(data.message || "Registration failed ❌", "error");
    }

  } catch (err) {
    showMessage("Server error ❌", "error");
  }
}

async function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      showMessage("Login successful 🎉", "success");

      // Optional: save token
      localStorage.setItem("token", data.token);

      // Clear fields
      document.getElementById("loginEmail").value = "";
      document.getElementById("loginPassword").value = "";
    } else {
      showMessage(data.message || "Login failed ❌", "error");
    }

  } catch (err) {
    showMessage("Server error ❌", "error");
  }
}

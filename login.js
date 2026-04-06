const form = document.getElementById("loginForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  try {
    const res = await fetch("http://localhost:7000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const json = await res.json();

    if (res.ok && json.token) {
      localStorage.setItem("token", json.token);
      msg.textContent = "Login successful ✅ Redirecting...";
      setTimeout(() => window.location.href = "dashboard.html", 1000);
    } else {
      msg.textContent = json.message || "Invalid credentials";
    }
  } catch (err) {
    console.error(err);
    msg.textContent = "Network error";
  }
});

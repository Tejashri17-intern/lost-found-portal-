// Tabs and Forms
// const API = "http://localhost:7000/api/auth";
// const msg = document.getElementById("msg");

// const signupForm = document.getElementById("signupForm");
// const loginForm = document.getElementById("loginForm");

// const showLogin = document.getElementById("showLogin");
// const showSignup = document.getElementById("showSignup");

// // Toggle forms
// showLogin.addEventListener("click", () => {
//   signupForm.classList.add("hidden");
//   loginForm.classList.remove("hidden");
//   msg.textContent = "";
// });

// showSignup.addEventListener("click", () => {
//   loginForm.classList.add("hidden");
//   signupForm.classList.remove("hidden");
//   msg.textContent = "";
// });

// // -------------------
// // Signup Form Submit
// // -------------------
// signupForm.addEventListener("submit", async (e) => {
//   e.preventDefault();
//   const fd = new FormData(signupForm);
//   const body = Object.fromEntries(fd.entries());

//   try {
//     const res = await fetch(`${API}/register`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(body)
//     });
//     const json = await res.json();

//     if (res.ok) {
//       msg.classList.remove("text-red-500");
//       msg.classList.add("text-green-600");
//       msg.textContent = "Signup successful! Please login.";
//       signupForm.reset();
//       signupForm.classList.add("hidden");
//       loginForm.classList.remove("hidden");
//     } else {
//       msg.classList.remove("text-green-600");
//       msg.classList.add("text-red-500");
//       msg.textContent = json.error || "Signup failed";
//     }
//   } catch(err) {
//     msg.textContent = "Network error";
//     console.error(err);
//   }
// });

// // -------------------
// // Login Form Submit
// // -------------------
// loginForm.addEventListener("submit", async (e) => {
//   e.preventDefault();
//   const fd = new FormData(loginForm);
//   const body = Object.fromEntries(fd.entries());

//   try {
//     const res = await fetch(`${API}/login`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(body)
//     });
//     const json = await res.json();

//     if (res.ok) {
//       localStorage.setItem("token", json.token); // store JWT token
//       msg.classList.remove("text-red-500");
//       msg.classList.add("text-green-600");
//       msg.textContent = "Login successful! Redirecting...";
//       setTimeout(() => window.location.href = "index.html", 1000);
//     } else {
//       msg.classList.remove("text-green-600");
//       msg.classList.add("text-red-500");
//       msg.textContent = json.error || "Login failed";
//     }
//   } catch(err) {
//     msg.textContent = "Network error";
//     console.error(err);
//   }
// });
const API = "http://localhost:7000/api/auth";
const msg = document.getElementById("msg");

const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");

// -------------------
// Signup Form Submit
// -------------------
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(signupForm);
    const body = Object.fromEntries(fd.entries());

    try {
      const res = await fetch(`${API}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const json = await res.json();

      if (res.ok) {
        msg.classList.remove("text-red-500");
        msg.classList.add("text-green-600");
        msg.textContent = "Signup successful! Please login.";
        signupForm.reset();
      } else {
        msg.classList.remove("text-green-600");
        msg.classList.add("text-red-500");
        msg.textContent = json.error || "Signup failed";
      }
    } catch(err) {
      msg.textContent = "Network error";
      console.error(err);
    }
  });
}

// -------------------
// Login Form Submit
// -------------------
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(loginForm);
    const body = Object.fromEntries(fd.entries());

    try {
      const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const json = await res.json();

      if (res.ok) {
        localStorage.setItem("token", json.token);
        msg.classList.remove("text-red-500");
        msg.classList.add("text-green-600");
        msg.textContent = "Login successful! Redirecting...";
        setTimeout(() => window.location.href = "add-item.html", 1000);
      } else {
        msg.classList.remove("text-green-600");
        msg.classList.add("text-red-500");
        msg.textContent = json.error || "Login failed";
      }
    } catch(err) {
      msg.textContent = "Network error";
      console.error(err);
    }
  });
}

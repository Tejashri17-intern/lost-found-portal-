// const form = document.getElementById("signupForm");
// const msg = document.getElementById("msg");

// form.addEventListener("submit", async (e) => {
//   e.preventDefault();
//   const fd = new FormData(form);
//   const body = Object.fromEntries(fd.entries());

//   try {
//     const res = await fetch("http://localhost:7000/api/signup", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(body)
//     });
//     const data = await res.json();
//     if (res.ok) {
//       localStorage.setItem("token", data.token);
//       window.location.href = "dashboard.html"; // redirect after signup
//     } else {
//       msg.textContent = data.error || "Signup failed";
//     }
//   } catch (err) {
//     console.error(err);
//     msg.textContent = "Network error";
//   }
// });


// const signupForm = document.getElementById("signupForm");
// const msg = document.getElementById("msg");

// signupForm.addEventListener("submit", async (e) => {
//   e.preventDefault();
//   const fd = new FormData(signupForm);
//   const body = Object.fromEntries(fd.entries());

//   try {
//     const res = await fetch("http://localhost:7000/api/auth/signup", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(body)
//     });
//     const data = await res.json();
//     if (res.ok) {
//       alert("Signup successful! Please login.");
//       window.location.href = "index.html";
//     } else {
//       msg.textContent = data.error || "Signup failed";
//     }
//   } catch (err) {
//     console.error(err);
//     msg.textContent = "Network error";
//   }
// });
const form = document.getElementById("signupForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  try {
    const res = await fetch("http://localhost:7000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const json = await res.json();

    if (res.ok) {
      msg.textContent = "Signup successful ✅ Redirecting to login...";
      setTimeout(() => window.location.href = "login.html", 1500);
    } else {
      msg.textContent = json.message || "Error signing up";
    }
  } catch (err) {
    console.error(err);
    msg.textContent = "Network error";
  }
});


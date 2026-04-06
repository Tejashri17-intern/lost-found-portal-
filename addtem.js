const addItemForm = document.getElementById("addItemForm");
const msg = document.getElementById("msg");
const token = localStorage.getItem("token");

if (!token) {
  alert("Please login first!");
  window.location.href = "index.html";
}

addItemForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(addItemForm);
  const body = Object.fromEntries(fd.entries());

  try {
    const res = await fetch("http://localhost:7000/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(body)
    });

    const json = await res.json();
    if (res.ok) {
      alert("Item added successfully!");
      addItemForm.reset();
    } else {
      msg.textContent = json.error || "Failed to add item";
    }
  } catch(err) {
    console.error(err);
    msg.textContent = "Network error";
  }
});

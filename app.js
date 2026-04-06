const API = "http://localhost:7000/api/items";
const token = localStorage.getItem("token");

const form = document.getElementById("itemForm");
const itemsEl = document.getElementById("items");
const msg = document.getElementById("msg");
const logoutBtn = document.getElementById("logoutBtn");

// Redirect to auth if not logged in
if (!token) {
  window.location.href = "auth.html";
}

// Logout
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "auth.html";
});

// Escape HTML
function escapeHtml(s) {
  return s ? s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]) : '';
}

// Load items
async function loadItems() {
  try {
    const res = await fetch(API, {
      headers: { "Authorization": `Bearer ${token}` }
    });
    const data = await res.json();
    itemsEl.innerHTML = data.length ? data.map(it => `
      <li class="bg-white p-4 rounded shadow flex flex-col md:flex-row md:justify-between items-start md:items-center">
        <div>
          <strong class="text-lg">${escapeHtml(it.name)}</strong> — ${escapeHtml(it.description||'')} 
          <div class="text-sm text-gray-500">(${escapeHtml(it.status||'lost')}) | ${new Date(it.createdAt).toLocaleString()}</div>
        </div>
        <div class="mt-2 md:mt-0 flex gap-2">
          <button class="bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-500"
            onclick="editItem('${it._id}', '${escapeHtml(it.name)}', '${escapeHtml(it.description||'')}')">✏️ Edit</button>
          <button class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            onclick="deleteItem('${it._id}')">❌ Delete</button>
          <button class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
            onclick="toggleStatus('${it._id}', '${it.status}')">${it.status==='lost'?'Found':'Lost'}</button>
        </div>
      </li>
    `).join('') : '<li class="text-center text-gray-500">No items</li>';
  } catch(err) {
    console.error(err);
    itemsEl.innerHTML = '<li class="text-red-500">Error loading items</li>';
  }
}

// Add / Update Item
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const body = Object.fromEntries(fd.entries());
  const method = body._id ? "PUT" : "POST";
  const url = body._id ? `${API}/${body._id}` : API;

  try {
    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(body)
    });
    const json = await res.json();
    if (res.ok) {
      msg.textContent = body._id ? "Item updated ✅" : "Item added ✅";
      form.reset();
      delete body._id;
      loadItems();
    } else {
      msg.textContent = json.error || "Error";
    }
  } catch(err) {
    console.error(err);
    msg.textContent = "Network error";
  }
});

// Delete
async function deleteItem(id) {
  if (!confirm("Are you sure?")) return;
  try {
    const res = await fetch(`${API}/${id}`, {
      method: "DELETE",
      headers: { "Authorization": `Bearer ${token}` }
    });
    const json = await res.json();
    msg.textContent = json.message || "Deleted";
    loadItems();
  } catch(err) {
    console.error(err);
    msg.textContent = "Error deleting item";
  }
}

// Edit
function editItem(id, name, description) {
  form.name.value = name;
  form.description.value = description;
  form._id = id; // store id for update
}

// Toggle Status
async function toggleStatus(id, currentStatus) {
  const newStatus = currentStatus === 'lost' ? 'found' : 'lost';
  try {
    const res = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ status: newStatus })
    });
    const json = await res.json();
    msg.textContent = `Status updated to ${json.status}`;
    loadItems();
  } catch(err) {
    console.error(err);
    msg.textContent = "Error updating status";
  }
}

// Initial load
loadItems();


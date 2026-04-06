// Check if user is logged in
// const token = localStorage.getItem("token");
// if (!token) {
//   alert("Please login first");
//   window.location.href = "login.html";
// }

// // Logout
// const logoutBtn = document.getElementById("logoutBtn");
// logoutBtn.addEventListener("click", () => {
//   localStorage.removeItem("token");
//   window.location.href = "login.html";
// });

// const container = document.getElementById("itemsContainer");
// const addItemForm = document.getElementById("addItemForm");
// const searchInput = document.getElementById("searchInput");
// const filterStatus = document.getElementById("filterStatus");
// const sortOrder = document.getElementById("sortOrder");
// const paginationContainer = document.getElementById("pagination");

// let allItems = [];
// let currentPage = 1;
// const itemsPerPage = 6;

// // --------------------
// // Load Items
// // --------------------
// const loadItems = async () => {
//   container.innerHTML = "";
//   try {
//     const res = await fetch("http://localhost:7000/api/items", {
//       headers: { "Authorization": `Bearer ${token}` }
//     });
//     allItems = await res.json();
//     displayItems();
//   } catch (err) {
//     console.error(err);
//     container.innerHTML = '<p class="text-center text-red-500">Error loading items.</p>';
//   }
// };

// // --------------------
// // Display Items
// // --------------------
// const displayItems = () => {
//   container.innerHTML = "";
//   let filteredItems = [...allItems];

//   // Search
//   const searchTerm = searchInput.value.toLowerCase();
//   if (searchTerm) filteredItems = filteredItems.filter(item => item.name.toLowerCase().includes(searchTerm));

//   // Filter
//   const status = filterStatus.value;
//   if (status) filteredItems = filteredItems.filter(item => item.status === status);

//   // Sort
//   filteredItems.sort((a, b) =>
//     sortOrder.value === "newest"
//       ? new Date(b.createdAt) - new Date(a.createdAt)
//       : new Date(a.createdAt) - new Date(b.createdAt)
//   );

//   // Pagination
//   const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
//   if (currentPage > totalPages) currentPage = totalPages || 1;
//   const start = (currentPage - 1) * itemsPerPage;
//   const paginatedItems = filteredItems.slice(start, start + itemsPerPage);

//   if (paginatedItems.length === 0) {
//     container.innerHTML = '<p class="text-center text-gray-500">No items found.</p>';
//     paginationContainer.innerHTML = "";
//     return;
//   }

//   paginatedItems.forEach(item => {
//     const card = document.createElement("div");
//     card.className = "bg-white p-4 rounded shadow flex flex-col justify-between";

//     const info = document.createElement("div");
//     info.innerHTML = `
//       <h2 class="text-xl font-semibold">${item.name}</h2>
//       ${item.image ? `<img src="http://localhost:7000${item.image}" alt="${item.name}" class="mt-2 max-h-40 object-cover rounded">` : ""}
//       <p class="text-gray-600">Status: <span class="font-medium">${item.status}</span></p>
//       <p class="text-gray-600">Location: <span class="font-medium">${item.location || "No location provided"}</span></p>
//       <p class="text-gray-500 text-sm mt-1">${new Date(item.createdAt).toLocaleString()}</p>
//     `;
//     card.appendChild(info);

//     const btnContainer = document.createElement("div");
//     btnContainer.className = "mt-4 flex gap-2";

//     // Toggle Status Button
//     const updateBtn = document.createElement("button");
//     updateBtn.textContent = "Toggle Status";
//     updateBtn.className = "bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600";
//     updateBtn.addEventListener("click", async () => {
//       const newStatus = item.status === "lost" ? "found" : "lost";
//       await fetch(`http://localhost:7000/api/items/${item._id}`, {
//         method: "PUT",
//         headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" },
//         body: JSON.stringify({ status: newStatus })
//       });
//       loadItems();
//     });

//     // Delete Button
//     const deleteBtn = document.createElement("button");
//     deleteBtn.textContent = "Delete";
//     deleteBtn.className = "bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600";
//     deleteBtn.addEventListener("click", async () => {
//       if (confirm("Are you sure you want to delete this item?")) {
//         await fetch(`http://localhost:7000/api/items/${item._id}`, {
//           method: "DELETE",
//           headers: { "Authorization": `Bearer ${token}` }
//         });
//         loadItems();
//       }
//     });

//     btnContainer.appendChild(updateBtn);
//     btnContainer.appendChild(deleteBtn);
//     card.appendChild(btnContainer);
//     container.appendChild(card);
//   });

//   // Pagination buttons
//   paginationContainer.innerHTML = "";
//   for (let i = 1; i <= totalPages; i++) {
//     const btn = document.createElement("button");
//     btn.textContent = i;
//     btn.className = `px-3 py-1 rounded ${i === currentPage ? "bg-blue-500 text-white" : "bg-gray-200"}`;
//     btn.addEventListener("click", () => {
//       currentPage = i;
//       displayItems();
//     });
//     paginationContainer.appendChild(btn);
//   }
// };

// // --------------------
// // Event Listeners
// // --------------------
// searchInput.addEventListener("input", () => { currentPage = 1; displayItems(); });
// filterStatus.addEventListener("change", () => { currentPage = 1; displayItems(); });
// sortOrder.addEventListener("change", () => { currentPage = 1; displayItems(); });

// // --------------------
// // Add New Item with Image
// // --------------------
// addItemForm.addEventListener("submit", async (e) => {
//   e.preventDefault();
//   const fd = new FormData(addItemForm);

//   try {
//     const res = await fetch("http://localhost:7000/api/items", {
//       method: "POST",
//       headers: { "Authorization": `Bearer ${token}` }, // Important: do NOT set Content-Type for FormData
//       body: fd
//     });
//     if (!res.ok) throw new Error("Failed to add item");
//     addItemForm.reset();
//     currentPage = 1;
//     loadItems();
//   } catch (err) {
//     console.error(err);
//     alert("Error adding item");
//   }
// });

// // Initial load
// loadItems();
// const token = localStorage.getItem("token");
// if (!token) window.location.href = "index.html";

// const logoutBtn = document.getElementById("logoutBtn");
// logoutBtn.addEventListener("click", () => {
//   localStorage.removeItem("token");
//   window.location.href = "index.html";
// });

// const addItemForm = document.getElementById("addItemForm");
// const itemsEl = document.getElementById("items");
// const msg = document.getElementById("msg");

// const API = "http://localhost:7000/api/items";

// // Escape HTML to prevent XSS
// function escapeHtml(s) {
//   return s ? s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]) : '';
// }

// // Load items
// async function loadItems() {
//   try {
//     const res = await fetch(API, { headers: { "Authorization": `Bearer ${token}` } });
//     const data = await res.json();
//     itemsEl.innerHTML = data.length ? data.map(it => `
//       <li class="bg-white p-4 rounded shadow flex flex-col md:flex-row md:justify-between items-start md:items-center">
//         <div>
//           <strong class="text-lg">${escapeHtml(it.name)}</strong> — ${escapeHtml(it.description||'')}
//           <div class="text-sm text-gray-500">(${escapeHtml(it.status||'lost')}) | ${new Date(it.createdAt).toLocaleString()}</div>
//           ${it.image ? `<img src="http://localhost:7000${it.image}" class="mt-2 max-h-40 object-cover rounded">` : ""}
//         </div>
//         <div class="mt-2 md:mt-0 flex gap-2">
//           <button class="bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-500"
//             onclick="editItem('${it._id}', '${escapeHtml(it.name)}', '${escapeHtml(it.description||'')}')">✏️ Edit</button>
//           <button class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
//             onclick="deleteItem('${it._id}')">❌ Delete</button>
//           <button class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
//             onclick="toggleStatus('${it._id}', '${it.status}')">${it.status==='lost'?'Found':'Lost'}</button>
//         </div>
//       </li>
//     `).join('') : '<li class="text-center text-gray-500">No items</li>';
//   } catch (err) {
//     console.error(err);
//     itemsEl.innerHTML = '<li class="text-red-500">Error loading items</li>';
//   }
// }

// // Add / Update
// addItemForm.addEventListener("submit", async (e) => {
//   e.preventDefault();
//   const fd = new FormData(addItemForm);

//   try {
//     const res = await fetch(API, { method: "POST", headers: { "Authorization": `Bearer ${token}` }, body: fd });
//     if (!res.ok) throw new Error("Failed");
//     addItemForm.reset();
//     loadItems();
//   } catch (err) {
//     console.error(err);
//     alert("Error adding item");
//   }
// });

// // Delete
// async function deleteItem(id) {
//   if (!confirm("Are you sure?")) return;
//   try {
//     await fetch(`${API}/${id}`, { method: "DELETE", headers: { "Authorization": `Bearer ${token}` } });
//     loadItems();
//   } catch (err) { console.error(err); alert("Error deleting"); }
// }

// // Edit
// function editItem(id, name, description) {
//   addItemForm.name.value = name;
//   addItemForm.description.value = description;
//   addItemForm._id = id; // store id for update
// }

// // Toggle Status
// async function toggleStatus(id, status) {
//   const newStatus = status === 'lost' ? 'found' : 'lost';
//   try {
//     await fetch(`${API}/${id}`, { method: "PUT", headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify({ status: newStatus }) });
//     loadItems();
//   } catch (err) { console.error(err); alert("Error updating"); }
// }

// // Initial load
// loadItems();
const token = localStorage.getItem("token");
if (!token) window.location.href = "login.html";

const logoutBtn = document.getElementById("logoutBtn");
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "login.html";
});

const container = document.getElementById("itemsContainer");
const addItemForm = document.getElementById("addItemForm");
const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");
const sortOrder = document.getElementById("sortOrder");
const paginationContainer = document.getElementById("pagination");

let allItems = [];
let currentPage = 1;
const itemsPerPage = 6;

const loadItems = async () => {
  container.innerHTML = "";
  try {
    const res = await fetch("http://localhost:7000/api/items", {
      headers: { "Authorization": `Bearer ${token}` }
    });
    allItems = await res.json();
    displayItems();
  } catch (err) {
    console.error(err);
    container.innerHTML = '<p class="text-center text-red-500">Error loading items.</p>';
  }
};

const displayItems = () => {
  container.innerHTML = "";
  let filteredItems = [...allItems];

  const searchTerm = searchInput.value.toLowerCase();
  if (searchTerm) filteredItems = filteredItems.filter(i => i.name.toLowerCase().includes(searchTerm));

  const status = filterStatus.value;
  if (status) filteredItems = filteredItems.filter(i => i.status === status);

  filteredItems.sort((a,b) =>
    sortOrder.value === "newest" ? new Date(b.createdAt)-new Date(a.createdAt)
                                 : new Date(a.createdAt)-new Date(b.createdAt)
  );

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  if (currentPage > totalPages) currentPage = totalPages || 1;
  const start = (currentPage-1)*itemsPerPage;
  const paginatedItems = filteredItems.slice(start, start + itemsPerPage);

  if (!paginatedItems.length) {
    container.innerHTML = '<p class="text-center text-gray-500">No items found.</p>';
    paginationContainer.innerHTML = "";
    return;
  }

  paginatedItems.forEach(item => {
    const card = document.createElement("div");
    card.className = "bg-white p-4 rounded shadow flex flex-col justify-between";

    const info = document.createElement("div");
    info.innerHTML = `
      <h2 class="text-xl font-semibold">${item.name}</h2>
      ${item.image ? `<img src="http://localhost:7000${item.image}" alt="${item.name}" class="mt-2 max-h-40 object-cover rounded">` : ""}
      <p class="text-gray-600">Status: <span class="font-medium">${item.status}</span></p>
      <p class="text-gray-600">Location: <span class="font-medium">${item.location || "No location"}</span></p>
      <p class="text-gray-500 text-sm mt-1">${new Date(item.createdAt).toLocaleString()}</p>
    `;
    card.appendChild(info);

    const btnContainer = document.createElement("div");
    btnContainer.className = "mt-4 flex gap-2";

    const updateBtn = document.createElement("button");
    updateBtn.textContent = "Toggle Status";
    updateBtn.className = "bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600";
    updateBtn.addEventListener("click", async () => {
      const newStatus = item.status==="lost"?"found":"lost";
      await fetch(`http://localhost:7000/api/items/${item._id}`, {
        method:"PUT",
        headers:{ "Authorization": `Bearer ${token}`, "Content-Type":"application/json" },
        body: JSON.stringify({status:newStatus})
      });
      loadItems();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600";
    deleteBtn.addEventListener("click", async () => {
      if (confirm("Are you sure?")) {
        await fetch(`http://localhost:7000/api/items/${item._id}`, {
          method:"DELETE",
          headers:{ "Authorization": `Bearer ${token}` }
        });
        loadItems();
      }
    });

    btnContainer.appendChild(updateBtn);
    btnContainer.appendChild(deleteBtn);
    card.appendChild(btnContainer);
    container.appendChild(card);
  });

  paginationContainer.innerHTML = "";
  for (let i=1;i<=totalPages;i++){
    const btn = document.createElement("button");
    btn.textContent = i;
    btn.className = `px-3 py-1 rounded ${i===currentPage?"bg-blue-500 text-white":"bg-gray-200"}`;
    btn.addEventListener("click",()=>{currentPage=i;displayItems();});
    paginationContainer.appendChild(btn);
  }
};

searchInput.addEventListener("input",()=>{currentPage=1;displayItems();});
filterStatus.addEventListener("change",()=>{currentPage=1;displayItems();});
sortOrder.addEventListener("change",()=>{currentPage=1;displayItems();});

addItemForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(addItemForm);
  try {
    const res = await fetch("http://localhost:7000/api/items", {
      method:"POST",
      headers:{ "Authorization": `Bearer ${token}` },
      body: fd
    });
    if (!res.ok) throw new Error("Failed to add item");
    addItemForm.reset();
    currentPage=1;
    loadItems();
  } catch(err){console.error(err);alert("Error adding item");}
});

loadItems();

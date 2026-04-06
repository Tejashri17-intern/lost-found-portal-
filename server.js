// // ==============================
// // Backend Server - server.js
// // ==============================

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const path = require("path");
// const { exec } = require("child_process");
// require("dotenv").config({ path: __dirname + "/.env" }); // Load env

// const app = express();

// // -----------------------------
// // Middleware
// // -----------------------------
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Serve frontend static files
// app.use(express.static(path.join(__dirname, "../frontend")));

// // -----------------------------
// // Test Route
// // -----------------------------
// app.get("/", (req, res) => {
//   res.send("Backend is running!");
// });

// // -----------------------------
// // Routes
// // -----------------------------
// const itemsRoutes = require("./routes/items"); // CRUD for lost/found items
// app.use("/api/items", itemsRoutes);

// const authRoutes = require("./routes/auth"); // Login / Signup
// app.use("/api/auth", authRoutes);

// // -----------------------------
// // MongoDB Connection
// // -----------------------------
// console.log("Connecting to MongoDB...");
// mongoose
//   .connect(process.env.MONGO_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// // -----------------------------
// // Start Server with Port Check
// // -----------------------------
// const PORT = process.env.PORT || 7000;

// // Function to start server
// const startServer = () => {
//   app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
// };

// // Kill port if already in use (Windows)
// exec(`netstat -ano | findstr :${PORT}`, (err, stdout, stderr) => {
//   if (stdout) {
//     const pid = stdout.trim().split(/\s+/).pop();
//     console.log(`⚠️ Port ${PORT} is in use by PID ${pid}, killing it...`);
//     exec(`taskkill /PID ${pid} /F`, (err2) => {
//       if (err2) console.error("❌ Failed to kill process:", err2);
//       else console.log("✅ Previous process killed, starting server...");
//       startServer();
//     });
//   } else {
//     startServer();
//   }
// });

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const exec = require("child_process").exec;

// Load .env
require("dotenv").config({ path: __dirname + "/.env" });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, "../frontend")));

// Test route
app.get("/api/test", (req, res) => {
  res.send("Backend API is running!");
});

// Routes
const itemsRoutes = require("./routes/items");
app.use("/api/items", itemsRoutes);

const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// Server port
const PORT = process.env.PORT || 7000;

// Start server
const startServer = () => {
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
};

// Optional: Kill port if already in use (Windows)
exec(`netstat -ano | findstr :${PORT}`, (err, stdout, stderr) => {
  if (stdout) {
    const pid = stdout.trim().split(/\s+/).pop();
    console.log(`⚠️  Port ${PORT} is in use by PID ${pid}, killing it...`);
    exec(`taskkill /PID ${pid} /F`, () => {
      console.log("✅ Previous process killed, starting server...");
      startServer();
    });
  } else {
    startServer();
  }
});

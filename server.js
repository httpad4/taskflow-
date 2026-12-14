const express = require("express");
const path = require("path");

const app = express();
const PORT = 4000;

// Serve static frontend files
app.use(express.static(path.join(__dirname, "public")));

// Hello API
app.get("/api/hello", (req, res) => {
  res.json({
    message: "Hello from the server!",
    time: new Date().toISOString(),
  });
});

// About API
app.get("/api/about", (req, res) => {
  res.json({
    message: "rj",
    time: new Date().toISOString(),
  });
});

// Server health check
app.get("/api/status", (req, res) => {
  res.json({
    status: "Server is running",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
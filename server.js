// server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Absolute path to the Vite build output
const distPath = path.join(__dirname, "dist");

// Serve static files from Vite build
app.use(express.static(distPath));

// Simple health check (Render can use this if desired)
app.get("/healthz", (_req, res) => {
  res.status(200).send("OK");
});

// SPA fallback: always send index.html for other routes
app.get("*", (_req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
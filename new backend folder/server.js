const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Simple test route
app.get("/", (req, res) => {
  res.send("Server is working ✅");
});

// Reports route
app.get("/api/reports", (req, res) => {
  res.json([]);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
// Backend for Neha Dhaiya Cafe - Express server
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const MESSAGES_FILE = path.join(__dirname, "messages.json");

app.use(express.json());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

// Serve the frontend
app.use(express.static(path.join(__dirname, "..", "frontend")));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", project: "Neha Dhaiya Cafe" });
});

// Menu data
app.get("/api/menu", (req, res) => {
  res.json([
    { name: "Espresso", category: "Coffee", price: 3.0, description: "Rich and bold espresso shot." },
    { name: "Cappuccino", category: "Coffee", price: 4.5, description: "Foamy and creamy delight." },
    { name: "Green Tea", category: "Tea", price: 2.5, description: "Soothing antioxidant tea." },
    { name: "Chocolate Cake", category: "Desserts", price: 5.0, description: "Decadent and moist chocolate cake." }
  ]);
});

// Contact form: saves messages to messages.json
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "name, email and message are required" });
  }
  let messages = [];
  if (fs.existsSync(MESSAGES_FILE)) {
    messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, "utf8"));
  }
  messages.push({ name, email, message, date: new Date().toISOString() });
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));
  res.json({ success: true, message: "Thank you! We received your message." });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

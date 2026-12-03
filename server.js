const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

const products = [
  { id: 1, name: "NPK Fertilizer", price: 650 },
  { id: 2, name: "Urea Fertilizer", price: 300 },
  { id: 3, name: "DAP Fertilizer", price: 1350 },
  { id: 4, name: "Potash", price: 850 },
  { id: 5, name: "Organic Compost", price: 250 },
  { id: 6, name: "Micronutrient Mix", price: 420 }
];

function readOrders() {
  if (!fs.existsSync(ORDERS_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(ORDERS_FILE, "utf8"));
  } catch {
    return [];
  }
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "KisanKart API" });
});

app.get("/api/products", (req, res) => {
  res.json({ products });
});

app.post("/api/orders", (req, res) => {
  const { name, phone, village = "", message = "", items = [], total = 0 } = req.body || {};

  if (typeof name !== "string" || name.trim().length < 2) {
    return res.status(400).json({ error: "Please enter a valid name." });
  }
  if (typeof phone !== "string" || !/^[0-9+\-\s]{10,15}$/.test(phone.trim())) {
    return res.status(400).json({ error: "Please enter a valid mobile number." });
  }
  if (!Array.isArray(items) || items.length > 30) {
    return res.status(400).json({ error: "Invalid product list." });
  }

  const safeItems = [];
  for (const item of items) {
    const product = products.find(p => p.id === Number(item.productId));
    const quantity = Number(item.quantity);
    if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 1000) {
      return res.status(400).json({ error: "One or more cart items are invalid." });
    }
    safeItems.push({
      productId: product.id,
      name: product.name,
      quantity,
      unitPrice: product.price,
      lineTotal: product.price * quantity
    });
  }

  const calculatedTotal = safeItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const order = {
    orderId: crypto.randomUUID(),
    name: name.trim().slice(0, 80),
    phone: phone.trim().slice(0, 20),
    village: String(village).trim().slice(0, 100),
    message: String(message).trim().slice(0, 1000),
    items: safeItems,
    total: calculatedTotal,
    createdAt: new Date().toISOString()
  };

  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const orders = readOrders();
    orders.push(order);
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));
    return res.status(201).json({ message: "Order request saved.", orderId: order.orderId });
  } catch (error) {
    console.error("Could not save order:", error);
    return res.status(500).json({ error: "The server could not save your request." });
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`KisanKart is running at http://localhost:${PORT}`);
});

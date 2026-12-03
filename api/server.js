/* eslint-env node */

import express from "express";
import cors from "cors";
import { PRODUCTS } from "./data/products.js";

const app = express();
const PORT = process.env.PORT || 5174;

app.use(cors());
app.use(express.json());

// GET /api/products – list all products
app.get("/api/products", (req, res) => {
  res.json(PRODUCTS);
});

// GET /api/products/:id – single product by ID
app.get("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

let nextOrderId = 1;

// POST /api/orders – create an order
app.post("/api/orders", (req, res) => {
  const { items, customer } = req.body || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res
      .status(400)
      .json({ message: "Order must include at least one item." });
  }

  const order = {
    id: nextOrderId++,
    items,
    customer: customer || null,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };

  res.status(201).json(order);
});

app.listen(PORT, () => {
  console.log(`Mock API server listening on http://localhost:${PORT}`);
});

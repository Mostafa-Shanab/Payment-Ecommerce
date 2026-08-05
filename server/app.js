const express = require("express");
const cors = require("cors");

require("dotenv").config();

const productRoutes = require("./src/routes/productRoutes");
const orderRoutes = require("./src/routes/orderRoutes");
const paymentRoutes = require("./src/routes/paymentRoutes");
const webhookRoutes = require("./src/routes/webhookRoutes");

const app = express();

app.use(cors());

// Stripe webhook must receive the original raw request body for signature verification.
app.use("/api/webhook", webhookRoutes);
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payment", paymentRoutes);

module.exports = app;

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const mongoURL = process.env.MONGODB_URL || "mongodb://mongo:27017/app";

mongoose.connect(mongoURL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const OrderSchema = new mongoose.Schema({});
const Order = mongoose.model("Order", OrderSchema);

// Get all orders
app.get("/orders", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

// Add order
app.post("/orders", async (req, res) => {
  const order = new Order();
  await order.save();
  res.json(order);
});

// Delete order
app.delete("/orders/:id", async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(3000, () => console.log("Server running on port 3000"));

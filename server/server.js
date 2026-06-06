const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URL)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log(err);
});

// Routes
app.use("/api/orders", require("./routes/orderRoutes"));

// Server
app.listen(5000, () => {
  console.log("Server Running on Port 5000");
}); 
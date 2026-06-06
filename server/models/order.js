const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  name: String,

  phone: String,

  service: String,

  address: String,

  cart: Array,

  totalPrice: Number,

});

module.exports = mongoose.model(
  "Order",
  orderSchema
);
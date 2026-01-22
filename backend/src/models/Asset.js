const mongoose = require("mongoose");

const assetSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  coinName: String,
  symbol: String,
  quantity: Number,
  buyPrice: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Asset", assetSchema);

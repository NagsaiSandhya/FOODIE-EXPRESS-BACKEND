const mongoose = require("mongoose");
const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  cuisine: { type: String, required: true },
  image: { type: String, default: "" },
  rating: { type: Number, default: 4.0, min: 0, max: 5 },
  deliveryTime: { type: String, default: "30-45 min" },
  address: { type: String, required: true },
  isOpen: { type: Boolean, default: true },
  minOrder: { type: Number, default: 99 },
}, { timestamps: true });
module.exports = mongoose.model("Restaurant", restaurantSchema);

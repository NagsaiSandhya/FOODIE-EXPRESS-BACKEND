const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },

    description: { type: String, required: true },

    price: { type: Number, required: true },

    category: {
      type: String,
      required: true,
      enum: [
        "Starters",
        "Main Course",
        "Desserts",
        "Beverages",
        "Snacks",
        "Biryani",
        "Pizza",
        "Burgers",
      ],
    },

    image: { type: String, default: "" },

    available: { type: Boolean, default: true },

    rating: { type: Number, default: 4.0, min: 0, max: 5 },

    // ✅ FIXED: restaurant → client
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Food", foodSchema);
const Food = require("../models/Food");

// GET ALL
const getAllFood = async (req, res) => {
  try {
    const { category, search } = req.query;

    let query = { available: true };

    // ✅ ONLY filter if user exists AND is client
    if (req.user?.role === "client") {
      query.client = req.user._id;
    }

    if (category && category !== "All") query.category = category;
    if (search) query.name = { $regex: search, $options: "i" };

    const foods = await Food.find(query).sort({ createdAt: -1 });

    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET BY ID
const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: "Food item not found" });

    res.json(food);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ CREATE FOOD
const createFood = async (req, res) => {
  try {
    const foodData = {
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      available: req.body.available ?? true,

      // ✅ FIXED: restaurant → client
      client: req.user._id,

      image: req.file
        ? `/uploads/${req.file.filename}`
        : req.body.image || "",
    };

    const food = await Food.create(foodData);

    res.status(201).json(food);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
const updateFood = async (req, res) => {
  try {
    const updates = { ...req.body };

    if (req.file) {
      updates.image = `/uploads/${req.file.filename}`;
    }

    const food = await Food.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });

    if (!food)
      return res.status(404).json({ message: "Food item not found" });

    res.json(food);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// DELETE
const deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);

    if (!food)
      return res.status(404).json({ message: "Food item not found" });

    res.json({ message: "Food item deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllFood,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
};
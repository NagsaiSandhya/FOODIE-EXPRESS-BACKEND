const Restaurant = require("../models/Restaurant");
const Food = require("../models/Food");

// GET /api/restaurants
exports.getAllRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find().sort({ rating: -1 });
    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/restaurants/:id
exports.getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });
    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/restaurants/:id/menu
exports.getRestaurantMenu = async (req, res) => {
  try {
    const foods = await Food.find({ restaurant: req.params.id, available: true });
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/restaurants (admin)
exports.createRestaurant = async (req, res) => {
  try {
    const { name, description, cuisine, image, rating, deliveryTime, address, minOrder, isOpen } = req.body;
    const restaurant = await Restaurant.create({ name, description, cuisine, image, rating, deliveryTime, address, minOrder, isOpen });
    res.status(201).json(restaurant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/restaurants/:id (admin)
exports.updateRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });
    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/restaurants/:id (admin)
exports.deleteRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findByIdAndDelete(req.params.id);
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });
    await Food.deleteMany({ restaurant: req.params.id });
    res.json({ message: "Restaurant and its menu deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

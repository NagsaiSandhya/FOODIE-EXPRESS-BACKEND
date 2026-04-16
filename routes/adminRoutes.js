const express = require("express");
const router = express.Router();

const { protect, adminOnly } = require("../middleware/authMiddleware");

const {
  getUsers,
  updateUserRole,
  deleteUser,
  getFoods,
  updateFood,
  deleteFood,
} = require("../controllers/adminController");

// 👤 USERS
router.get("/users", protect, adminOnly, getUsers);
router.put("/user/:id", protect, adminOnly, updateUserRole);
router.delete("/user/:id", protect, adminOnly, deleteUser);

// 🍽️ FOODS
router.get("/foods", protect, adminOnly, getFoods);
router.put("/food/:id", protect, adminOnly, updateFood);
router.delete("/food/:id", protect, adminOnly, deleteFood);

module.exports = router;
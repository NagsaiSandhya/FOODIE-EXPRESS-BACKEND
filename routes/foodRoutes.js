const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const optionalProtect = require("../middleware/optionalProtect");

const { protect } = require("../middleware/authMiddleware");

// ✅ FIXED: use clientMiddleware
const clientOnly = require("../middleware/clientMiddleware");

const {
  getAllFood,
  getFoodById,
  createFood,
  updateFood,
  deleteFood,
} = require("../controllers/foodController");

// multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

// routes
router.get("/", optionalProtect, getAllFood);
router.get("/:id", getFoodById);
// ✅ FIXED: restaurantOnly → clientOnly
router.post("/", protect, clientOnly, upload.single("image"), createFood);

router.put("/:id", protect, clientOnly, upload.single("image"), updateFood);

router.delete("/:id", protect, clientOnly, deleteFood);

module.exports = router;
const express = require("express");
const router = express.Router();

// Cart is managed client-side (localStorage) for this basic version.
// This route can be used for future server-side cart persistence.
router.get("/", (req, res) => res.json({ message: "Cart is managed client-side" }));

module.exports = router;

const jwt = require("jsonwebtoken");
const User = require("../models/User");

const optionalProtect = async (req, res, next) => {
  let token = req.headers.authorization?.split(" ")[1];

  if (!token) return next(); // no login → continue

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
  } catch (err) {
    console.log("Invalid token");
  }

  next();
};

module.exports = optionalProtect;
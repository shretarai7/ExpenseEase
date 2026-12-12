const jwt = require("jsonwebtoken");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

/**
 * AUTHENTICATION middleware ("who are you?")
 * Reads the "Authorization: Bearer <token>" header, verifies the JWT,
 * loads the user from the database and stores it in req.user.
 */
const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    throw new AppError("Not authorized. Please log in.", 401);
  }

  const token = header.split(" ")[1];

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    throw new AppError("Session expired or invalid. Please log in again.", 401);
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    throw new AppError("This account no longer exists.", 401);
  }

  req.user = user;
  next();
});

module.exports = { protect };

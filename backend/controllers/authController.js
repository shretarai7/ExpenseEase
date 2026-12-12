const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
const generateToken = require("../utils/generateToken");
const { validateRegister, validateLogin } = require("../utils/validators");

// POST /api/auth/register
const register = asyncHandler(async (req, res) => {
  const errors = validateRegister(req.body);
  if (errors.length) {
    throw new AppError(errors[0].message, 400, errors);
  }

  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();

  const existing = await User.findOne({ email });
  if (existing) {
    throw new AppError("An account with this email already exists.", 409);
  }

  // The password is hashed automatically by the pre-save hook in models/User.js
  const user = await User.create({ name, email, password: req.body.password });

  res.status(201).json({
    success: true,
    message: "Account created successfully.",
    token: generateToken(user._id),
    user,
  });
});

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const errors = validateLogin(req.body);
  if (errors.length) {
    throw new AppError(errors[0].message, 400, errors);
  }

  const email = req.body.email.trim().toLowerCase();

  // password is hidden by default, so we ask for it explicitly
  const user = await User.findOne({ email }).select("+password");

  // Same message for "no such user" and "wrong password" so attackers learn nothing.
  if (!user || !(await user.comparePassword(req.body.password))) {
    throw new AppError("Invalid email or password.", 401);
  }

  res.json({
    success: true,
    message: "Logged in successfully.",
    token: generateToken(user._id),
    user, // password is removed by toJSON in the model
  });
});

// GET /api/auth/me  (protected)
const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user });
});

module.exports = { register, login, getMe };

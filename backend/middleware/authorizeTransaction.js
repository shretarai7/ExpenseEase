const mongoose = require("mongoose");
const Transaction = require("../models/Transaction");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

/**
 * AUTHORIZATION middleware ("are you allowed to touch this record?")
 * Finds the transaction by id AND by the logged-in user's id.
 * If the transaction belongs to someone else, we answer "not found",
 * so other users' record ids are never revealed.
 * On success the transaction is available as req.transaction.
 */
const authorizeTransactionOwner = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Transaction not found.", 404);
  }

  const transaction = await Transaction.findOne({ _id: id, userId: req.user._id });
  if (!transaction) {
    throw new AppError("Transaction not found.", 404);
  }

  req.transaction = transaction;
  next();
});

module.exports = { authorizeTransactionOwner };

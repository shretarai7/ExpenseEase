const mongoose = require("mongoose");
const { TRANSACTION_TYPES, ALL_CATEGORIES, categoriesForType } = require("../utils/constants");

const transactionSchema = new mongoose.Schema(
  {
    // Reference to the owner. Every query filters on this field.
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [2, "Title must be at least 2 characters"],
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0.01, "Amount must be greater than 0"],
    },
    type: {
      type: String,
      required: [true, "Type is required"],
      enum: { values: TRANSACTION_TYPES, message: "Type must be income or expense" },
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: { values: ALL_CATEGORIES, message: "Invalid category" },
    },
    description: {
      type: String,
      trim: true,
      maxlength: [300, "Description cannot exceed 300 characters"],
      default: "",
    },
    date: {
      type: Date,
      required: [true, "Date is required"],
      default: Date.now,
    },
  },
  { timestamps: true }
);

// The category must belong to the chosen type (e.g. "Salary" cannot be an expense).
transactionSchema.pre("validate", function (next) {
  if (this.type && this.category && !categoriesForType(this.type).includes(this.category)) {
    this.invalidate("category", `"${this.category}" is not a valid ${this.type} category`);
  }
  next();
});

// Indexes make the most common queries fast.
transactionSchema.index({ userId: 1, date: -1 });
transactionSchema.index({ userId: 1, type: 1, category: 1 });

module.exports = mongoose.model("Transaction", transactionSchema);

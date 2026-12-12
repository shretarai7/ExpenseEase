const { TRANSACTION_TYPES, categoriesForType } = require("./constants");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Every validator returns an array of { field, message }.
// An empty array means the data is valid.

const validateRegister = ({ name, email, password } = {}) => {
  const errors = [];

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    errors.push({ field: "name", message: "Name must be at least 2 characters." });
  } else if (name.trim().length > 50) {
    errors.push({ field: "name", message: "Name cannot exceed 50 characters." });
  }

  if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    errors.push({ field: "email", message: "Please enter a valid email address." });
  }

  if (!password || typeof password !== "string" || password.length < 6) {
    errors.push({ field: "password", message: "Password must be at least 6 characters." });
  } else if (password.length > 72) {
    // bcrypt only uses the first 72 bytes of a password
    errors.push({ field: "password", message: "Password cannot exceed 72 characters." });
  }

  return errors;
};

const validateLogin = ({ email, password } = {}) => {
  const errors = [];

  if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    errors.push({ field: "email", message: "Please enter a valid email address." });
  }
  if (!password || typeof password !== "string") {
    errors.push({ field: "password", message: "Password is required." });
  }

  return errors;
};

/**
 * Validates a transaction body.
 * Always send the complete object (title, amount, type, category, date).
 */
const validateTransaction = (body = {}) => {
  const errors = [];
  const { title, amount, type, category, description, date } = body;

  if (!title || typeof title !== "string" || title.trim().length < 2) {
    errors.push({ field: "title", message: "Title must be at least 2 characters." });
  } else if (title.trim().length > 100) {
    errors.push({ field: "title", message: "Title cannot exceed 100 characters." });
  }

  const numericAmount = Number(amount);
  if (amount === undefined || amount === null || amount === "" || Number.isNaN(numericAmount)) {
    errors.push({ field: "amount", message: "Amount must be a number." });
  } else if (numericAmount <= 0) {
    errors.push({ field: "amount", message: "Amount must be greater than 0." });
  } else if (numericAmount > 1000000000) {
    errors.push({ field: "amount", message: "Amount is too large." });
  }

  if (!TRANSACTION_TYPES.includes(type)) {
    errors.push({ field: "type", message: "Type must be either income or expense." });
  } else if (!categoriesForType(type).includes(category)) {
    errors.push({
      field: "category",
      message: `Category "${category}" is not valid for ${type}.`,
    });
  }

  if (description !== undefined && description !== null) {
    if (typeof description !== "string" || description.length > 300) {
      errors.push({ field: "description", message: "Description cannot exceed 300 characters." });
    }
  }

  if (!date || Number.isNaN(new Date(date).getTime())) {
    errors.push({ field: "date", message: "Please provide a valid date." });
  }

  return errors;
};

module.exports = { validateRegister, validateLogin, validateTransaction };

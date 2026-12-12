// Single source of truth for transaction types and categories.
// The frontend uses the same lists (frontend/src/utils/constants.js).

const TRANSACTION_TYPES = ["income", "expense"];

const INCOME_CATEGORIES = ["Salary", "Business", "Freelancing", "Scholarship", "Other"];

const EXPENSE_CATEGORIES = [
  "Food",
  "Travel",
  "Education",
  "Shopping",
  "Entertainment",
  "Bills",
  "Healthcare",
  "Other",
];

const ALL_CATEGORIES = [...new Set([...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES])];

const categoriesForType = (type) =>
  type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

module.exports = {
  TRANSACTION_TYPES,
  INCOME_CATEGORIES,
  EXPENSE_CATEGORIES,
  ALL_CATEGORIES,
  categoriesForType,
};

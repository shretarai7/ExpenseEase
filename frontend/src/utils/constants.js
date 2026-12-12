// Must match backend/utils/constants.js

export const INCOME_CATEGORIES = ["Salary", "Business", "Freelancing", "Scholarship", "Other"];

export const EXPENSE_CATEGORIES = [
  "Food",
  "Travel",
  "Education",
  "Shopping",
  "Entertainment",
  "Bills",
  "Healthcare",
  "Other",
];

export const ALL_CATEGORIES = [...new Set([...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES])];

export const categoriesForType = (type) =>
  type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

// Colours used by the charts
export const COLORS = {
  income: "#16a34a",
  expense: "#ef4444",
  primary: "#2563eb",
};

export const CATEGORY_COLORS = [
  "#2563eb",
  "#0ea5e9",
  "#14b8a6",
  "#8b5cf6",
  "#f59e0b",
  "#ef4444",
  "#ec4899",
  "#64748b",
];

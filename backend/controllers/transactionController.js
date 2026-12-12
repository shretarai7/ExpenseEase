const Transaction = require("../models/Transaction");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
const { validateTransaction } = require("../utils/validators");
const { TRANSACTION_TYPES, ALL_CATEGORIES } = require("../utils/constants");

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Only these fields may be set by the client (the owner is always the logged-in user).
const pickTransactionFields = (body) => ({
  title: body.title.trim(),
  amount: Number(body.amount),
  type: body.type,
  category: body.category,
  description: (body.description || "").trim(),
  date: new Date(body.date),
});

// -----------------------------------------------------------------------------
// POST /api/transactions
// -----------------------------------------------------------------------------
const createTransaction = asyncHandler(async (req, res) => {
  const errors = validateTransaction(req.body);
  if (errors.length) throw new AppError(errors[0].message, 400, errors);

  const transaction = await Transaction.create({
    ...pickTransactionFields(req.body),
    userId: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: "Transaction added successfully.",
    transaction,
  });
});

// -----------------------------------------------------------------------------
// GET /api/transactions?search=&type=&category=&startDate=&endDate=
// -----------------------------------------------------------------------------
const getTransactions = asyncHandler(async (req, res) => {
  const { search, type, category, startDate, endDate } = req.query;

  // The userId filter is what keeps every user's data private.
  const filter = { userId: req.user._id };

  if (type) {
    if (!TRANSACTION_TYPES.includes(type)) throw new AppError("Invalid type filter.", 400);
    filter.type = type;
  }

  if (category) {
    if (!ALL_CATEGORIES.includes(category)) throw new AppError("Invalid category filter.", 400);
    filter.category = category;
  }

  if (startDate || endDate) {
    filter.date = {};
    if (startDate) {
      const start = new Date(startDate);
      if (Number.isNaN(start.getTime())) throw new AppError("Invalid start date.", 400);
      filter.date.$gte = start;
    }
    if (endDate) {
      const end = new Date(endDate);
      if (Number.isNaN(end.getTime())) throw new AppError("Invalid end date.", 400);
      end.setUTCHours(23, 59, 59, 999); // include the whole end day
      filter.date.$lte = end;
    }
  }

  if (search && search.trim()) {
    const pattern = new RegExp(escapeRegex(search.trim()), "i");
    filter.$or = [{ title: pattern }, { description: pattern }, { category: pattern }];
  }

  const transactions = await Transaction.find(filter).sort({ date: -1, createdAt: -1 });

  res.json({ success: true, count: transactions.length, transactions });
});

// -----------------------------------------------------------------------------
// GET /api/transactions/:id   (ownership already checked by middleware)
// -----------------------------------------------------------------------------
const getTransaction = asyncHandler(async (req, res) => {
  res.json({ success: true, transaction: req.transaction });
});

// -----------------------------------------------------------------------------
// PUT /api/transactions/:id
// -----------------------------------------------------------------------------
const updateTransaction = asyncHandler(async (req, res) => {
  const errors = validateTransaction(req.body);
  if (errors.length) throw new AppError(errors[0].message, 400, errors);

  const transaction = req.transaction;
  Object.assign(transaction, pickTransactionFields(req.body));
  await transaction.save(); // runs schema validation again

  res.json({
    success: true,
    message: "Transaction updated successfully.",
    transaction,
  });
});

// -----------------------------------------------------------------------------
// DELETE /api/transactions/:id
// -----------------------------------------------------------------------------
const deleteTransaction = asyncHandler(async (req, res) => {
  await req.transaction.deleteOne();
  res.json({ success: true, message: "Transaction deleted successfully." });
});

// -----------------------------------------------------------------------------
// GET /api/transactions/summary
// Totals, counts, recent transactions and the last 6 months of expenses.
// -----------------------------------------------------------------------------
const getSummary = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const totalsByType = await Transaction.aggregate([
    { $match: { userId } },
    { $group: { _id: "$type", total: { $sum: "$amount" }, count: { $sum: 1 } } },
  ]);

  let totalIncome = 0;
  let totalExpense = 0;
  let totalTransactions = 0;
  totalsByType.forEach((row) => {
    totalTransactions += row.count;
    if (row._id === "income") totalIncome = row.total;
    if (row._id === "expense") totalExpense = row.total;
  });

  const recentTransactions = await Transaction.find({ userId })
    .sort({ date: -1, createdAt: -1 })
    .limit(5);

  // Expenses for the last 6 months (including the current month)
  const now = new Date();
  const startOfWindow = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5, 1));

  const monthlyRows = await Transaction.aggregate([
    { $match: { userId, type: "expense", date: { $gte: startOfWindow } } },
    {
      $group: {
        _id: { year: { $year: "$date" }, month: { $month: "$date" } },
        total: { $sum: "$amount" },
      },
    },
  ]);

  const lookup = {};
  monthlyRows.forEach((row) => {
    lookup[`${row._id.year}-${row._id.month}`] = row.total;
  });

  const monthlyExpenses = [];
  for (let i = 0; i < 6; i += 1) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5 + i, 1));
    const key = `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}`;
    monthlyExpenses.push({
      month: `${MONTH_NAMES[d.getUTCMonth()]} ${String(d.getUTCFullYear()).slice(2)}`,
      expense: round2(lookup[key]),
    });
  }

  res.json({
    success: true,
    summary: {
      totalIncome: round2(totalIncome),
      totalExpense: round2(totalExpense),
      balance: round2(totalIncome - totalExpense),
      totalTransactions,
      recentTransactions,
      monthlyExpenses,
    },
  });
});

// -----------------------------------------------------------------------------
// GET /api/transactions/reports?year=2026
// Month-by-month income/expense and category breakdowns for one year.
// -----------------------------------------------------------------------------
const getReports = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const currentYear = new Date().getUTCFullYear();

  const year = req.query.year ? Number(req.query.year) : currentYear;
  if (!Number.isInteger(year) || year < 2000 || year > 2100) {
    throw new AppError("Invalid year.", 400);
  }

  const start = new Date(Date.UTC(year, 0, 1));
  const end = new Date(Date.UTC(year + 1, 0, 1));
  const dateMatch = { userId, date: { $gte: start, $lt: end } };

  const [monthRows, categoryRows, yearRows] = await Promise.all([
    Transaction.aggregate([
      { $match: dateMatch },
      {
        $group: {
          _id: { month: { $month: "$date" }, type: "$type" },
          total: { $sum: "$amount" },
        },
      },
    ]),
    Transaction.aggregate([
      { $match: dateMatch },
      {
        $group: {
          _id: { type: "$type", category: "$category" },
          total: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
      { $sort: { total: -1 } },
    ]),
    Transaction.aggregate([
      { $match: { userId } },
      { $group: { _id: { $year: "$date" } } },
      { $sort: { _id: -1 } },
    ]),
  ]);

  // 12 months, always present (zero if no data)
  const monthly = MONTH_NAMES.map((name) => ({ month: name, income: 0, expense: 0, savings: 0 }));
  monthRows.forEach((row) => {
    monthly[row._id.month - 1][row._id.type] = round2(row.total);
  });
  monthly.forEach((m) => {
    m.savings = round2(m.income - m.expense);
  });

  const totalIncome = round2(monthly.reduce((sum, m) => sum + m.income, 0));
  const totalExpense = round2(monthly.reduce((sum, m) => sum + m.expense, 0));

  const buildCategoryList = (type, grandTotal) =>
    categoryRows
      .filter((row) => row._id.type === type)
      .map((row) => ({
        category: row._id.category,
        total: round2(row.total),
        count: row.count,
        percentage: grandTotal > 0 ? round2((row.total / grandTotal) * 100) : 0,
      }));

  const expenseByCategory = buildCategoryList("expense", totalExpense);
  const incomeByCategory = buildCategoryList("income", totalIncome);

  const availableYears = yearRows.map((row) => row._id);
  if (!availableYears.includes(currentYear)) availableYears.unshift(currentYear);

  res.json({
    success: true,
    reports: {
      year,
      availableYears,
      totals: {
        income: totalIncome,
        expense: totalExpense,
        balance: round2(totalIncome - totalExpense),
      },
      monthly,
      expenseByCategory,
      incomeByCategory,
      topExpenseCategory: expenseByCategory[0] || null,
    },
  });
});

module.exports = {
  createTransaction,
  getTransactions,
  getTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary,
  getReports,
};

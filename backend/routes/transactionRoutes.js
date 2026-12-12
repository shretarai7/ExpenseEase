const express = require("express");
const {
  createTransaction,
  getTransactions,
  getTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary,
  getReports,
} = require("../controllers/transactionController");
const { protect } = require("../middleware/authMiddleware");
const { authorizeTransactionOwner } = require("../middleware/authorizeTransaction");

const router = express.Router();

// Every transaction route requires a valid login token.
router.use(protect);

// IMPORTANT: fixed paths (/summary, /reports) must come BEFORE "/:id",
// otherwise Express would treat the word "summary" as an id.
router.get("/summary", getSummary);
router.get("/reports", getReports);

router.route("/").post(createTransaction).get(getTransactions);

router
  .route("/:id")
  .get(authorizeTransactionOwner, getTransaction)
  .put(authorizeTransactionOwner, updateTransaction)
  .delete(authorizeTransactionOwner, deleteTransaction);

module.exports = router;

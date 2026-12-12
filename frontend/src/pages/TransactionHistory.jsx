import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, PlusCircle, Receipt, Search, Trash2, X } from "lucide-react";
import { deleteTransaction, getTransactions } from "../services/transactionService";
import { useToast } from "../context/ToastContext";
import useDebounce from "../hooks/useDebounce";
import { ALL_CATEGORIES, categoriesForType } from "../utils/constants";
import { formatCurrency, formatDate, getErrorMessage } from "../utils/format";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import ConfirmModal from "../components/ConfirmModal";

const INITIAL_FILTERS = { search: "", type: "", category: "", startDate: "", endDate: "" };

export default function TransactionHistory() {
  const toast = useToast();

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Wait until the user stops typing before calling the API.
  const debouncedSearch = useDebounce(filters.search, 400);

  const { type, category, startDate, endDate } = filters;

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError("");

    getTransactions({ search: debouncedSearch, type, category, startDate, endDate })
      .then((data) => {
        if (!ignore) setTransactions(data.transactions);
      })
      .catch((err) => {
        if (!ignore) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    // If filters change again before this request ends, its result is ignored.
    return () => {
      ignore = true;
    };
  }, [debouncedSearch, type, category, startDate, endDate, reloadKey]);

  const setFilter = (name, value) => setFilters((prev) => ({ ...prev, [name]: value }));

  const changeType = (value) => {
    setFilters((prev) => ({
      ...prev,
      type: value,
      // drop the category filter if it does not belong to the new type
      category:
        value && prev.category && !categoriesForType(value).includes(prev.category)
          ? ""
          : prev.category,
    }));
  };

  const categoryOptions = type ? categoriesForType(type) : ALL_CATEGORIES;
  const hasFilters = Object.values(filters).some(Boolean);
  const invalidRange = startDate && endDate && startDate > endDate;

  const totals = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach((tx) => {
      if (tx.type === "income") income += tx.amount;
      else expense += tx.amount;
    });
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const confirmDelete = async () => {
    if (!toDelete) return;
    setDeleting(true);
    try {
      await deleteTransaction(toDelete._id);
      toast.success("Transaction deleted successfully.");
      setTransactions((current) => current.filter((tx) => tx._id !== toDelete._id));
      setToDelete(null);
    } catch (err) {
      toast.error(getErrorMessage(err, "Could not delete the transaction."));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Transaction History</h1>
          <p>Search, filter, edit or delete your transactions.</p>
        </div>
        <Link to="/add-transaction" className="btn btn-primary">
          <PlusCircle size={18} /> Add Transaction
        </Link>
      </div>

      <section className="card filters-card">
        <div className="filters-grid">
          <div className="form-group filter-search">
            <label className="form-label" htmlFor="search">Search</label>
            <div className="input-icon-wrap">
              <Search size={18} className="input-icon" />
              <input
                id="search"
                type="text"
                className="form-input with-icon"
                placeholder="Search by title, note or category"
                value={filters.search}
                onChange={(e) => setFilter("search", e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="filter-type">Type</label>
            <select
              id="filter-type"
              className="form-input"
              value={type}
              onChange={(e) => changeType(e.target.value)}
            >
              <option value="">All types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="filter-category">Category</label>
            <select
              id="filter-category"
              className="form-input"
              value={category}
              onChange={(e) => setFilter("category", e.target.value)}
            >
              <option value="">All categories</option>
              {categoryOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="start-date">From</label>
            <input
              id="start-date"
              type="date"
              className="form-input"
              value={startDate}
              onChange={(e) => setFilter("startDate", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="end-date">To</label>
            <input
              id="end-date"
              type="date"
              className="form-input"
              value={endDate}
              onChange={(e) => setFilter("endDate", e.target.value)}
            />
          </div>
        </div>

        {invalidRange && (
          <div className="alert alert-error">The "From" date must be before the "To" date.</div>
        )}

        {hasFilters && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setFilters(INITIAL_FILTERS)}>
            <X size={16} /> Clear all filters
          </button>
        )}
      </section>

      {error && <div className="alert alert-error">{error}</div>}

      <section className="card">
        {loading ? (
          <Loader text="Loading transactions..." />
        ) : transactions.length === 0 ? (
          hasFilters ? (
            <EmptyState
              icon={Search}
              title="No matching transactions"
              message="Try changing or clearing your filters."
              action={
                <button type="button" className="btn btn-outline" onClick={() => setFilters(INITIAL_FILTERS)}>
                  Clear filters
                </button>
              }
            />
          ) : (
            <EmptyState
              icon={Receipt}
              title="No transactions yet"
              message="Add your first income or expense to get started."
              action={
                <Link to="/add-transaction" className="btn btn-primary">
                  <PlusCircle size={18} /> Add Transaction
                </Link>
              }
            />
          )
        ) : (
          <>
            <div className="results-summary">
              <span>
                <strong>{transactions.length}</strong> transaction{transactions.length === 1 ? "" : "s"}
              </span>
              <span className="text-income">Income: {formatCurrency(totals.income)}</span>
              <span className="text-expense">Expenses: {formatCurrency(totals.expense)}</span>
              <span>
                Net: <strong>{formatCurrency(totals.balance)}</strong>
              </span>
            </div>

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th className="num">Amount</th>
                    <th className="actions-col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx) => (
                    <tr key={tx._id}>
                      <td data-label="Date">{formatDate(tx.date)}</td>
                      <td data-label="Title">
                        <strong>{tx.title}</strong>
                        {tx.description && <small className="tx-note">{tx.description}</small>}
                      </td>
                      <td data-label="Category">
                        <span className="badge badge-category">{tx.category}</span>
                      </td>
                      <td data-label="Type">
                        <span className={tx.type === "income" ? "badge badge-income" : "badge badge-expense"}>
                          {tx.type === "income" ? "Income" : "Expense"}
                        </span>
                      </td>
                      <td data-label="Amount" className={tx.type === "income" ? "num text-income" : "num text-expense"}>
                        {tx.type === "income" ? "+" : "-"}
                        {formatCurrency(tx.amount)}
                      </td>
                      <td data-label="Actions" className="actions-col">
                        <div className="row-actions">
                          <Link
                            to={`/transactions/${tx._id}/edit`}
                            className="icon-btn"
                            aria-label={`Edit ${tx.title}`}
                            title="Edit"
                          >
                            <Pencil size={18} />
                          </Link>
                          <button
                            type="button"
                            className="icon-btn danger"
                            aria-label={`Delete ${tx.title}`}
                            title="Delete"
                            onClick={() => setToDelete(tx)}
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      <ConfirmModal
        open={Boolean(toDelete)}
        title="Delete this transaction?"
        message={
          toDelete
            ? `"${toDelete.title}" (${formatCurrency(toDelete.amount)}) will be removed permanently.`
            : ""
        }
        confirmLabel="Delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </>
  );
}

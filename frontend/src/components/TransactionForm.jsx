import { useState } from "react";
import { Loader2 } from "lucide-react";
import { categoriesForType } from "../utils/constants";
import { todayInputDate } from "../utils/format";

const emptyForm = () => ({
  title: "",
  amount: "",
  type: "expense",
  category: "Food",
  description: "",
  date: todayInputDate(),
});

/**
 * One form used for both "Add" and "Edit".
 *  - initialValues: starting values (used by Edit)
 *  - onSubmit(data): called with clean, validated data
 */
export default function TransactionForm({
  initialValues,
  onSubmit,
  submitLabel = "Save Transaction",
  submitting = false,
}) {
  const [form, setForm] = useState(() => ({ ...emptyForm(), ...initialValues }));
  const [errors, setErrors] = useState({});

  const setField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  // Switching between Income and Expense also fixes the category list.
  const changeType = (type) => {
    setForm((prev) => ({
      ...prev,
      type,
      category: categoriesForType(type).includes(prev.category)
        ? prev.category
        : categoriesForType(type)[0],
    }));
    setErrors((prev) => ({ ...prev, type: undefined, category: undefined }));
  };

  const validate = () => {
    const found = {};
    const title = form.title.trim();
    const amount = Number(form.amount);

    if (title.length < 2) found.title = "Title must be at least 2 characters.";
    else if (title.length > 100) found.title = "Title cannot exceed 100 characters.";

    if (form.amount === "" || Number.isNaN(amount)) found.amount = "Enter a valid amount.";
    else if (amount <= 0) found.amount = "Amount must be greater than 0.";

    if (!categoriesForType(form.type).includes(form.category)) {
      found.category = "Please choose a category.";
    }

    if (!form.date || Number.isNaN(new Date(form.date).getTime())) {
      found.date = "Please choose a valid date.";
    }

    if (form.description.length > 300) {
      found.description = "Description cannot exceed 300 characters.";
    }

    return found;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSubmit({
      title: form.title.trim(),
      amount: Number(form.amount),
      type: form.type,
      category: form.category,
      description: form.description.trim(),
      date: form.date,
    });
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <div className="type-toggle" role="group" aria-label="Transaction type">
        <button
          type="button"
          className={form.type === "expense" ? "type-btn active expense" : "type-btn"}
          onClick={() => changeType("expense")}
        >
          Expense
        </button>
        <button
          type="button"
          className={form.type === "income" ? "type-btn active income" : "type-btn"}
          onClick={() => changeType("income")}
        >
          Income
        </button>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="title">Title</label>
        <input
          id="title"
          className={errors.title ? "form-input invalid" : "form-input"}
          type="text"
          placeholder={form.type === "income" ? "e.g. Monthly scholarship" : "e.g. Lunch at canteen"}
          value={form.title}
          onChange={(e) => setField("title", e.target.value)}
          maxLength={100}
        />
        {errors.title && <span className="form-error">{errors.title}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="amount">Amount (₹)</label>
          <input
            id="amount"
            className={errors.amount ? "form-input invalid" : "form-input"}
            type="number"
            inputMode="decimal"
            step="0.01"
            min="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) => setField("amount", e.target.value)}
          />
          {errors.amount && <span className="form-error">{errors.amount}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="date">Date</label>
          <input
            id="date"
            className={errors.date ? "form-input invalid" : "form-input"}
            type="date"
            value={form.date}
            onChange={(e) => setField("date", e.target.value)}
          />
          {errors.date && <span className="form-error">{errors.date}</span>}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="category">Category</label>
        <select
          id="category"
          className={errors.category ? "form-input invalid" : "form-input"}
          value={form.category}
          onChange={(e) => setField("category", e.target.value)}
        >
          {categoriesForType(form.type).map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        {errors.category && <span className="form-error">{errors.category}</span>}
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="description">
          Description <span className="optional">(optional)</span>
        </label>
        <textarea
          id="description"
          className={errors.description ? "form-input invalid" : "form-input"}
          rows={3}
          placeholder="Add a short note..."
          value={form.description}
          onChange={(e) => setField("description", e.target.value)}
          maxLength={300}
        />
        <span className="char-count">{form.description.length}/300</span>
        {errors.description && <span className="form-error">{errors.description}</span>}
      </div>

      <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
        {submitting && <Loader2 size={18} className="spin" />}
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTransaction } from "../services/transactionService";
import { useToast } from "../context/ToastContext";
import { getErrorMessage } from "../utils/format";
import TransactionForm from "../components/TransactionForm";

export default function AddTransaction() {
  const navigate = useNavigate();
  const toast = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleSubmit = async (data) => {
    setSubmitting(true);
    setServerError("");
    try {
      await createTransaction(data);
      toast.success("Transaction added successfully.");
      // The dashboard loads fresh data from the database when it opens.
      navigate("/dashboard");
    } catch (error) {
      const message = getErrorMessage(error, "Could not add the transaction.");
      setServerError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Add Transaction</h1>
          <p>Record a new income or expense.</p>
        </div>
      </div>

      <div className="form-wrap">
        {serverError && <div className="alert alert-error">{serverError}</div>}
        <TransactionForm onSubmit={handleSubmit} submitting={submitting} submitLabel="Add Transaction" />
      </div>
    </>
  );
}

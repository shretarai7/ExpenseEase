import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { SearchX } from "lucide-react";
import { getTransaction, updateTransaction } from "../services/transactionService";
import { useToast } from "../context/ToastContext";
import { getErrorMessage, toInputDate } from "../utils/format";
import TransactionForm from "../components/TransactionForm";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

export default function EditTransaction() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    let ignore = false;

    getTransaction(id)
      .then((data) => {
        if (!ignore) setTransaction(data.transaction);
      })
      .catch(() => {
        if (!ignore) setNotFound(true);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    setServerError("");
    try {
      await updateTransaction(id, data);
      toast.success("Transaction updated successfully.");
      navigate("/transactions");
    } catch (error) {
      const message = getErrorMessage(error, "Could not update the transaction.");
      setServerError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader text="Loading transaction..." />;

  if (notFound) {
    return (
      <EmptyState
        icon={SearchX}
        title="Transaction not found"
        message="It may have been deleted, or it does not belong to your account."
        action={
          <Link to="/transactions" className="btn btn-primary">
            Back to history
          </Link>
        }
      />
    );
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Edit Transaction</h1>
          <p>Update the details and save your changes.</p>
        </div>
      </div>

      <div className="form-wrap">
        {serverError && <div className="alert alert-error">{serverError}</div>}
        <TransactionForm
          initialValues={{
            title: transaction.title,
            amount: String(transaction.amount),
            type: transaction.type,
            category: transaction.category,
            description: transaction.description || "",
            date: toInputDate(transaction.date),
          }}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel="Save Changes"
        />
      </div>
    </>
  );
}
